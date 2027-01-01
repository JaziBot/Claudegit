<?php
// Two forms: asking to see a private project, and Hire me. Nothing is stored; each one is emailed to Yasmine.
header('Content-Type: application/json'); header('Cache-Control: no-store');
function done($code, $ok) { http_response_code($code); echo json_encode(['ok' => $ok]); exit; }
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') done(405, false);
$from = parse_url($_SERVER['HTTP_ORIGIN'] ?? '', PHP_URL_HOST);
if ($from && !in_array($from, ['yasminehass.com', 'www.yasminehass.com', 'localhost'], true)) done(403, false);
$line = fn($k, $n) => mb_substr(trim(preg_replace('/[\x00-\x1F\x7F]+/u', ' ', (string)($_POST[$k] ?? ''))), 0, $n);
if ($line('website', 50) !== '') done(200, true); // filled in only by bots
$name = $line('name', 80); $email = $line('email', 160); $project = $line('project', 140); $hire = ($_POST['kind'] ?? '') === 'hire';
$note = mb_substr(trim(preg_replace('/[^\P{C}\n]+/u', '', str_replace("\r", '', (string)($_POST['note'] ?? '')))), 0, 1000);
if ($name === '' || $project === '' || ($hire && $note === '') || !filter_var($email, FILTER_VALIDATE_EMAIL)) done(422, false);
// At most 5 requests an hour from one visitor and 60 a day in all
$dir = sys_get_temp_dir(); $ip = hash('sha256', ($_SERVER['REMOTE_ADDR'] ?? '') . date('Ymd'));
foreach ([["$dir/yh-req-$ip", 5, 3600], ["$dir/yh-req-all", 60, 86400]] as [$f, $max, $per]) {
  $t = array_filter(explode("\n", @file_get_contents($f) ?: ''), fn($x) => (int)$x > time() - $per);
  if (count($t) >= $max) done(429, false);
  $t[] = time(); @file_put_contents($f, implode("\n", $t), LOCK_EX);
}
$subject = $hire ? "New project inquiry from $name" : "Request to see $project";
$first = $hire ? "$name would like to work with you. This came from Hire me on YasmineHass.com." : "$name asked to see a private project on YasmineHass.com.";
$label = $hire ? 'Making' : 'Project'; $words = $hire ? 'Their idea' : 'Their note';
$last = $hire ? '' : ' Nothing was shared with them automatically.';
$body = "$first\n\n$label: $project\nName: $name\nEmail: $email\n\n" . ($note !== '' ? "$words:\n$note\n\n" : '') . "To answer, write to $email.$last\n";
$h = fn($v) => htmlspecialchars($v, ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8');
$to = 'mailto:' . str_replace('%40', '@', rawurlencode($email)) . '?subject=' . rawurlencode($hire ? 'Your idea' : "$project, as you requested");
$html = '<div style="font:16px/1.55 Helvetica,Arial,sans-serif;color:#101930;max-width:520px">'
  . '<p style="margin:0 0 18px">' . $h($first) . '</p>'
  . '<p style="margin:0 0 18px"><b>' . $label . ':</b> ' . $h($project) . '<br><b>Name:</b> ' . $h($name) . '<br><b>Email:</b> ' . $h($email) . '</p>'
  . ($note !== '' ? '<p style="margin:0 0 18px"><b>' . $words . ':</b><br>' . nl2br($h($note)) . '</p>' : '')
  . '<p style="margin:0 0 18px"><a href="' . $h($to) . '" style="display:inline-block;padding:13px 22px;background:#101930;color:#ffffff;border:1px solid #dcc39a;text-decoration:none">Write to ' . $h($name) . '</a></p>'
  . '<p style="margin:0;color:#4b5872;font-size:14px">Use the button to answer them; a normal reply comes back to you.' . $last . '</p></div>';

// Sent through the real mailbox, so it lands in the inbox. The key is a file outside the public folder, never in this code.
function send_by_mailbox($subject, $body, $html) {
  if (!preg_match('~^(.+?)/public_html(/|$)~', __DIR__, $m)) return false;
  $file = glob($m[1] . '/mail-key-*.txt')[0] ?? ''; // beside public_html, so no web address reaches it
  $key = trim((string)@file_get_contents($file));
  if ($key === '') return false;
  if ((@fileperms($file) & 0077) !== 0) @chmod($file, 0600);
  $c = curl_init((getenv('YH_MAIL_API') ?: 'https://api.mail.hostinger.com') . '/api/v1/mailboxes/AC5a30edd6998834d35971795e2c9f/send');
  curl_setopt_array($c, [CURLOPT_POST => true, CURLOPT_RETURNTRANSFER => true, CURLOPT_CONNECTTIMEOUT => 5, CURLOPT_TIMEOUT => 12,
    CURLOPT_HTTPHEADER => ['Authorization: Bearer ' . $key, 'Content-Type: application/json', 'Accept: application/json'],
    CURLOPT_POSTFIELDS => json_encode(['to' => ['contact@yasminehass.com'], 'displayName' => 'YasmineHass.com', 'subject' => $subject, 'text' => $body, 'html' => $html], JSON_INVALID_UTF8_SUBSTITUTE)]);
  curl_exec($c); $code = curl_getinfo($c, CURLINFO_RESPONSE_CODE); curl_close($c);
  if ($code >= 200 && $code < 300) return true;
  error_log("YasmineHass.com request form: mailbox sending answered $code, used the backup way");
  return false;
}
$ok = send_by_mailbox($subject, $body, $html);
if (!$ok) { // backup, so no request is lost; this one may land in Junk
  $head = ['From' => 'YasmineHass.com <contact@yasminehass.com>', 'Reply-To' => $email, 'Content-Type' => 'text/plain; charset=UTF-8'];
  $ok = mail('contact@yasminehass.com', '=?UTF-8?B?' . base64_encode($subject) . '?=', $body, $head, '-fcontact@yasminehass.com');
}
done($ok ? 200 : 500, $ok);
