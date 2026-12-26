<?php
/**
 * Usage: php scripts/set-env.php KEY VALUE
 *
 * Sets KEY=VALUE in the Laravel .env (replaces the line if present, appends
 * otherwise). Empty VALUE is a no-op so a missing GitHub secret never wipes
 * a value already configured on the server.
 */
if ($argc < 3) {
    fwrite(STDERR, "usage: set-env.php KEY VALUE\n");
    exit(1);
}

$key = $argv[1];
$value = $argv[2];

if (!preg_match('/^[A-Z0-9_]+$/', $key)) {
    fwrite(STDERR, "invalid key: {$key}\n");
    exit(1);
}

// Missing secret (empty string) -> leave the current value untouched.
if ($value === '') {
    exit(0);
}

// Keep the file safe for the dotenv parser: no newlines, no surrounding quotes.
$value = str_replace(["\\", "\r", "\n"], ["\\\\", '', ''], $value);
if (preg_match('/\s|#/', $value)) {
    $value = '"' . str_replace('"', '\\"', $value) . '"';
}

$path = __DIR__ . '/../.env';
$lines = @file($path);
if ($lines === false) {
    fwrite(STDERR, "cannot read {$path}\n");
    exit(1);
}

$found = false;
foreach ($lines as $i => $line) {
    if (preg_match('/^' . preg_quote($key, '/') . '=/', $line)) {
        $lines[$i] = $key . '=' . $value . "\n";
        $found = true;
    }
}

if (!$found) {
    $last = count($lines) > 0 ? $lines[count($lines) - 1] : '';
    if ($last !== '' && substr($last, -1) !== "\n") {
        $lines[count($lines) - 1] = $last . "\n";
    }
    $lines[] = $key . '=' . $value . "\n";
}

if (file_put_contents($path, implode('', $lines)) === false) {
    fwrite(STDERR, "cannot write {$path}\n");
    exit(1);
}

echo "set {$key}\n";
