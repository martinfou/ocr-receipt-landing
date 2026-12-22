<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class LandingController extends Controller
{
    public function index()
    {
        return view('landing');
    }

    public function hubdoc()
    {
        return view('hubdoc');
    }

    public function sitemap()
    {
        // La declaration XML est emise ici, pas dans le blade.
        // Un "<?xml" litteral dans un template Blade est vu par PHP comme une
        // balise ouvrante courte selon short_open_tag, et le serveur de
        // production n'arrivait pas a compiler la vue : le fichier compile
        // gardait le "<?xml" brut et /sitemap.xml renvoyait un 500 a tous les
        // crawlers. La declaration vit donc dans un fichier .php, ou elle est
        // une chaine comme une autre, independamment de Blade et de php.ini.
        $xml = '<?xml version="1.0" encoding="UTF-8"?>'.PHP_EOL.view('sitemap')->render();

        return response($xml, 200)->header('Content-Type', 'text/xml');
    }

    public function french()
    {
        return view('fr');
    }

    public function download($platform)
    {
        $assets = [
            'windows' => '.exe',
            'macos' => '.dmg',
            'linux' => '.appimage',
        ];
        if (! isset($assets[$platform])) {
            abort(404);
        }

        $url = $this->latestReleaseAsset($assets[$platform]);
        if (! $url) {
            abort(404);
        }

        // Log download (best effort, same format as before).
        try {
            $log = storage_path('app/downloads.json');
            $logs = file_exists($log) ? (json_decode((string) file_get_contents($log), true) ?? []) : [];
            $logs[] = [
                'platform' => $platform,
                'ip' => request()->ip(),
                'referer' => request()->header('referer'),
                'user_agent' => request()->header('user-agent'),
                'timestamp' => now()->toIso8601String(),
            ];
            if (count($logs) > 10000) {
                $logs = array_slice($logs, -10000);
            }
            file_put_contents($log, json_encode($logs, JSON_PRETTY_PRINT));
        } catch (\Throwable) {
            // A full or read-only disk must never block a download.
        }

        return redirect()->away($url);
    }

    /**
     * Browser download URL of the asset matching $suffix in the latest GitHub release.
     * The installers live on GitHub Releases (unsigned builds), not on this server.
     */
    private function latestReleaseAsset(string $suffix): ?string
    {
        $release = Cache::remember('ocr_receipt_latest_release', now()->addMinutes(10), function (): ?array {
            try {
                $response = Http::timeout(5)
                    ->withHeaders([
                        'Accept' => 'application/vnd.github+json',
                        'User-Agent' => 'ocrreceipt-landing',
                    ])
                    ->get('https://api.github.com/repos/martinfou/ocr-receipt-landing/releases/latest');

                return $response->ok() ? $response->json() : null;
            } catch (\Throwable) {
                return null;
            }
        });

        foreach ($release['assets'] ?? [] as $asset) {
            $name = strtolower((string) ($asset['name'] ?? ''));
            if ($name !== '' && str_ends_with($name, $suffix) && ! empty($asset['browser_download_url'])) {
                return (string) $asset['browser_download_url'];
            }
        }

        return null;
    }

    public function stats()
    {
        $log = storage_path('app/downloads.json');
        if (!file_exists($log)) {
            return response()->json([
                'total_downloads' => 0,
                'by_platform' => ['windows' => 0, 'macos' => 0, 'linux' => 0],
                'by_day' => [],
            ]);
        }

        $logs = json_decode(file_get_contents($log), true) ?? [];

        $total = count($logs);
        $byPlatform = ['windows' => 0, 'macos' => 0, 'linux' => 0];
        $byDay = [];

        foreach ($logs as $entry) {
            $p = $entry['platform'] ?? 'unknown';
            $byPlatform[$p] = ($byPlatform[$p] ?? 0) + 1;

            $day = substr($entry['timestamp'] ?? '', 0, 10);
            if ($day) {
                $byDay[$day] = ($byDay[$day] ?? 0) + 1;
            }
        }

        krsort($byDay);

        return response()->json([
            'total_downloads' => $total,
            'by_platform' => $byPlatform,
            'last_7_days' => array_slice($byDay, 0, 7, true),
        ]);
    }

    public function vsDext()
    {
        return view('vs-dext');
    }

    public function vsNeat()
    {
        return view('vs-neat');
    }

    public function subscribe(Request $request)
    {
        $request->validate([
            'firstname' => 'required|string|max:255',
            'email'     => 'required|email|max:255',
            'profession'=> 'nullable|string|max:255',
        ]);

        $firstname = $request->input('firstname');
        $email     = $request->input('email');
        $profession = $request->input('profession', '');
        $ip        = $request->ip();
        $date      = now()->format('Y-m-d H:i:s');

        $line = implode(',', [
            $date,
            $firstname,
            $email,
            $profession,
            $ip,
        ]);

        $csvPath = storage_path('app/leads.csv');
        file_put_contents($csvPath, $line . PHP_EOL, FILE_APPEND | LOCK_EX);

        if ($request->expectsJson()) {
            return response()->json([
                'success' => true,
                'message' => 'Merci ! Vous êtes inscrit à l\'accès anticipé 🎉'
            ]);
        }

        return redirect('/#beta')->with('success', 'Merci ! Vous êtes inscrit à l\'accès anticipé 🎉');
    }
}
