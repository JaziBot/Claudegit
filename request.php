<?php
// Requests to see a private project. Nothing is stored; each one is emailed to Yasmine, who decides.
header('Content-Type: application/json'); header('Cache-Control: no-store');
function done($code, $ok) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, false);
$from = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if ($from && !in_array($from, ['yasminehass.com', 'www.yasminehass.com', 'localhost'], true)) done(403, false);
$line = fn($k, $n) => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)($_POST[$k] ?? ''))), 0, $n);
if ($line('website', 50) !== '') done(200, true); // filled in only by bots
$name = $line('name', 80); $email = $line('email', 160); $project = $line('project', 90);
$note = mb_substr(trim(preg_replace('/[^\P{C}\n]+/u', '', str_replace("\r", '', (string)($_POST['note'] ?? '')))), 0, 1000);
if ($name === '' || $project === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(422, false);
// At most 5 requests an hour from one visitor and 60 a day in all
$dir = sys_get_temp_dir(); $ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Ymd'));
foreach ([["$dir/yh-req-$ip", 5, 3600], ["$dir/yh-req-all", 60, 86400]] as [$f, $max, $per]) {
  $t = array_filter(explode("\n", @file_get_contents($f) ?: ''), fn($x) => (int)$x > time() - $per);
  if (count($t) >= $max) done(429, false);
  $t[] = time(); @file_put_contents($f, implode("\n", $t), LOCK_EX);
}
$body = "$name asked to see a private project on YasmineHass.com.\n\nProject: $project\nName: $name\nEmail: $email\n\n" . ($note !== '' ? "Their note:\n$note\n\n" : '') . "To share it, reply to this email. Your reply goes to $email.\nNothing was shared with them automatically.\n";
$head = ['From' => 'YasmineHass.com <contact@yasminehass.com>', 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
$ok = mail('contact@yasminehass.com', '=?UTF-8?B?' . base64_encode("Request to see $project") . '?=', $body, $head, '-fcontact@yasminehass.com');
done($ok ? 200 : 500, $ok);
