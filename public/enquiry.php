<?php
// Receives the contact form and emails it to the Chambers through a signed-in mailbox.
// Settings live one folder ABOVE the website folder, in enquiry-config.php (see enquiry-config.example.php).
declare(strict_types=1);
ini_set('display_errors', '0');

function finish(int $code, string $error = ''): never
{
    header('Cache-Control: no-store');
    if (str_contains($_SERVER['HTTP_ACCEPT'] ?? '', 'application/json')) {
        http_response_code($code);
        header('Content-Type: application/json');
        echo json_encode(['ok' => $code === 200, 'error' => $error]);
    } else { // JavaScript is off
        http_response_code(303);
        header('Location: /contact/#' . ($code === 200 ? 'sent' : 'unsent'));
    }
    exit;
}

function field(string $name, int $max, bool $lines = false): string
{
    $v = $_POST[$name] ?? '';
    if (!is_string($v) || !preg_match('//u', $v)) finish(422, 'invalid');
    $v = trim(preg_replace($lines ? '/[^\P{Cc}\n\t]/u' : '/[\p{Cc}\s]+/u', $lines ? '' : ' ', str_replace("\r\n", "\n", $v)));
    if (preg_match_all('/./us', $v) > $max) finish(422, 'invalid');
    return $v;
}

function send_mail(array $c, string $headers, string $body): void
{
    $s = stream_socket_client($c['server'], $no, $err, 12);
    if (!$s) throw new RuntimeException("connect: $err");
    stream_set_timeout($s, 12);
    $say = function (?string $line, int $want) use ($s): void {
        if ($line !== null) fwrite($s, $line . "\r\n");
        do {
            $r = fgets($s, 1024);
            if ($r === false) throw new RuntimeException('no reply from mail server');
        } while (($r[3] ?? '') === '-');
        if ((int) $r !== $want) throw new RuntimeException('mail server said: ' . trim($r));
    };
    $say(null, 220);
    $say('EHLO ' . substr(strrchr($c['mailbox'], '@'), 1), 250);
    $say('AUTH LOGIN', 334);
    $say(base64_encode($c['mailbox']), 334);
    $say(base64_encode($c['password']), 235);
    $say("MAIL FROM:<{$c['mailbox']}>", 250);
    $say("RCPT TO:<{$c['to']}>", 250);
    $say('DATA', 354);
    // The body is base64, so no line can begin with a full stop and end the message early.
    $say($headers . "\r\n\r\n" . rtrim(chunk_split(base64_encode($body))) . "\r\n.", 250);
    fwrite($s, "QUIT\r\n");
    fclose($s);
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Location: /contact/', true, 303);
    exit;
}

// Accept posts from this website only.
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '' && preg_replace('#^https?://#', '', $origin) !== ($_SERVER['HTTP_HOST'] ?? '')) finish(403, 'origin');

// Hidden field that people never see. Programs that fill in every box give themselves away.
if (field('company_site', 500) !== '') finish(422, 'invalid');

$name = field('name', 120);
$email = field('email', 200);
$phone = field('phone', 40);
$office = field('office', 40);
$subject = field('subject', 100);
$date = field('date', 10);
$message = field('message', 1500, true);
if ($name === '' || $message === '' || !filter_var($email, FILTER_VALIDATE_EMAIL)) finish(422, 'invalid');
if ($date !== '' && !preg_match('/^\d{4}-\d\d-\d\d$/', $date)) finish(422, 'invalid');

$file = dirname(__DIR__) . '/enquiry-config.php';
$c = is_file($file) ? require $file : null;
if (!is_array($c) || empty($c['password'])) {
    error_log('enquiry.php: enquiry-config.php is missing or has no password');
    finish(503, 'setup');
}

// At most five messages an hour from one address. Only a one-way code of the address is kept.
$log = sys_get_temp_dir() . '/aalc-' . hash_hmac('sha256', $_SERVER['REMOTE_ADDR'] ?? '', $c['password']);
$recent = array_filter(explode("\n", (string) @file_get_contents($log)), fn ($t) => (int) $t > time() - 3600);
if (count($recent) >= 5) finish(429, 'limit');

$encode = fn (string $t): string => '=?UTF-8?B?' . base64_encode($t) . '?=';
preg_match_all('/.{1,12}/us', "Website enquiry: $subject", $chunks); // long titles must be split across lines
$headers = implode("\r\n", [
    'Date: ' . date('r'),
    'Message-ID: <' . bin2hex(random_bytes(16)) . strrchr($c['mailbox'], '@') . '>',
    'From: ' . $encode('AALC website') . " <{$c['mailbox']}>",
    "To: <{$c['to']}>",
    "Reply-To: <$email>",
    'Subject: ' . implode("\r\n ", array_map($encode, $chunks[0])),
    'MIME-Version: 1.0',
    'Content-Type: text/plain; charset=UTF-8',
    'Content-Transfer-Encoding: base64',
]);
$body = implode("\r\n", [
    "Name: $name", "Email: $email", 'Telephone: ' . ($phone ?: 'not given'),
    "Preferred office: $office", "Subject: $subject", 'Date of notice or order: ' . ($date ?: 'not given'),
    '', str_replace("\n", "\r\n", $message), '', '--', 'Sent from the contact form. Replying to this email writes to the sender.',
]);

try {
    send_mail($c, $headers, $body);
} catch (Throwable $e) {
    error_log('enquiry.php: ' . $e->getMessage());
    finish(502, 'mail');
}
@file_put_contents($log, implode("\n", [...$recent, time()]), LOCK_EX);
finish(200);
