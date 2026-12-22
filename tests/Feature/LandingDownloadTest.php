<?php

namespace Tests\Feature;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;
use Tests\TestCase;

/**
 * /dl/{platform} must hand out the real unsigned installer from the latest GitHub release,
 * never a placeholder file (the server used to serve a 98-byte text file named .dmg/.exe).
 */
class LandingDownloadTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();
        Cache::forget('ocr_receipt_latest_release');
    }

    private function fakeRelease(): void
    {
        Http::fake([
            'api.github.com/*' => Http::response([
                'tag_name' => 'v1.0.1',
                'assets' => [
                    ['name' => 'OCR-Receipt-1.0.1-setup.exe', 'browser_download_url' => 'https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-1.0.1-setup.exe'],
                    ['name' => 'OCR-Receipt-v1.0.1-macOS.dmg', 'browser_download_url' => 'https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-v1.0.1-macOS.dmg'],
                    ['name' => 'OCR-Receipt-1.0.1-x86_64.AppImage', 'browser_download_url' => 'https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-1.0.1-x86_64.AppImage'],
                    ['name' => 'checksums.txt', 'browser_download_url' => 'https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/checksums.txt'],
                ],
            ], 200),
        ]);
    }

    public function test_each_platform_redirects_to_the_real_github_asset(): void
    {
        $this->fakeRelease();

        $this->get('/dl/macos')->assertRedirect('https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-v1.0.1-macOS.dmg');
        $this->get('/dl/windows')->assertRedirect('https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-1.0.1-setup.exe');
        $this->get('/dl/linux')->assertRedirect('https://github.com/martinfou/ocr-receipt/releases/download/v1.0.1/OCR-Receipt-1.0.1-x86_64.AppImage');
    }

    public function test_unknown_platform_is_404(): void
    {
        $this->get('/dl/beos')->assertStatus(404);
    }

    public function test_github_unavailable_returns_404_without_placeholder(): void
    {
        Http::fake(['api.github.com/*' => Http::response(null, 503)]);

        $response = $this->get('/dl/macos');

        $response->assertStatus(404);
        $this->assertStringNotContainsString('Placeholder', (string) $response->getContent());
    }
}
