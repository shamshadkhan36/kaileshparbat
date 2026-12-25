<?php
header('Content-Type: application/json; charset=utf-8');
header('Cache-Control: no-store, no-cache, must-revalidate, max-age=0');

$dataFile = __DIR__ . '/visitor_data.json';

function getClientIp() {
    if (!empty($_SERVER['HTTP_CF_CONNECTING_IP'])) {
        return trim($_SERVER['HTTP_CF_CONNECTING_IP']);
    }
    if (!empty($_SERVER['HTTP_X_FORWARDED_FOR'])) {
        $parts = explode(',', $_SERVER['HTTP_X_FORWARDED_FOR']);
        return trim($parts[0]);
    }
    return $_SERVER['REMOTE_ADDR'] ?? 'unknown';
}

$ip = getClientIp();
$ipHash = hash('sha256', $ip . '_kp_1952');

$fp = fopen($dataFile, 'c+');
if (!$fp) {
    echo json_encode(['count' => 0]);
    exit;
}

flock($fp, LOCK_EX);
$size = filesize($dataFile);
$raw = $size > 0 ? fread($fp, $size) : '';
$data = json_decode($raw, true);

if (!is_array($data)) {
    $data = ['count' => 0, 'ips' => []];
}

if (!isset($data['ips'][$ipHash])) {
    $data['ips'][$ipHash] = time();
    $data['count'] = (int)$data['count'] + 1;

    ftruncate($fp, 0);
    rewind($fp);
    fwrite($fp, json_encode($data));
    fflush($fp);
}

flock($fp, LOCK_UN);
fclose($fp);

echo json_encode(['count' => (int)$data['count']]);
