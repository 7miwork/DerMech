<?php
header('Content-Type: application/json');
header('Access-Control-Allow-Origin: https://dermech-etc.com');

function utf8_length(string $value): int
{
    return function_exists('mb_strlen') ? mb_strlen($value, 'UTF-8') : strlen($value);
}

function encode_mime_subject(string $subject): string
{
    return '=?UTF-8?B?' . base64_encode($subject) . '?=';
}

function rate_limit_check(string $ip, int $max_attempts, int $window_seconds): ?array
{
    $directory = rtrim(sys_get_temp_dir(), "/\\") . DIRECTORY_SEPARATOR . 'dermech-etc-rate-limit';
    if (strpos($directory . DIRECTORY_SEPARATOR, __DIR__ . DIRECTORY_SEPARATOR) === 0) {
        return null;
    }
    if (!is_dir($directory)) {
        @mkdir($directory, 0700, true);
    }
    @chmod($directory, 0700);
    $file = $directory . DIRECTORY_SEPARATOR . 'state.json';
    $handle = @fopen($file, 'c+');
    if ($handle === false) {
        return null;
    }
    @chmod($file, 0600);
    if (!flock($handle, LOCK_EX)) {
        fclose($handle);
        return null;
    }

    $raw = stream_get_contents($handle);
    $state = json_decode((string)$raw, true);
    if (!is_array($state) || !isset($state['key']) || !is_string($state['key']) || $state['key'] === '') {
        $state = ['key' => bin2hex(random_bytes(32)), 'entries' => []];
    }
    if (!isset($state['entries']) || !is_array($state['entries'])) {
        $state['entries'] = [];
    }

    $now = time();
    $pruned = [];
    foreach ($state['entries'] as $candidate => $times) {
        if (!is_array($times)) {
            continue;
        }
        $kept = [];
        foreach ($times as $time) {
            if (is_int($time) && $time > $now - $window_seconds) {
                $kept[] = $time;
            }
        }
        if ($kept !== []) {
            $pruned[$candidate] = $kept;
        }
    }
    $state['entries'] = $pruned;

    if (count($state['entries']) > 500) {
        $latest = [];
        foreach ($state['entries'] as $candidate => $times) {
            $latest[$candidate] = end($times);
        }
        arsort($latest);
        $state['entries'] = array_intersect_key($state['entries'], array_slice($latest, 0, 500, true));
    }

    $key = hash_hmac('sha256', $ip, $state['key']);
    $attempts = $state['entries'][$key] ?? [];
    if (count($attempts) >= $max_attempts) {
        $retry_after = max(1, $window_seconds - ($now - min($attempts)));
        $payload = json_encode($state);
        if ($payload === false) {
            flock($handle, LOCK_UN);
            fclose($handle);
            return null;
        }
        ftruncate($handle, 0);
        rewind($handle);
        fwrite($handle, $payload);
        fflush($handle);
        flock($handle, LOCK_UN);
        fclose($handle);
        return ['allowed' => false, 'retry_after' => $retry_after];
    }

    $state['entries'][$key][] = $now;
    $payload = json_encode($state);
    if ($payload === false) {
        flock($handle, LOCK_UN);
        fclose($handle);
        return null;
    }
    ftruncate($handle, 0);
    rewind($handle);
    fwrite($handle, $payload);
    fflush($handle);
    flock($handle, LOCK_UN);
    fclose($handle);

    return ['allowed' => true, 'retry_after' => 0];
}

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['success' => false, 'message' => 'Method not allowed']);
    exit;
}

$honeypot = $_POST['website'] ?? '';
if (!is_string($honeypot) || trim($honeypot) !== '') {
    echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
    exit;
}

$ip = $_SERVER['REMOTE_ADDR'] ?? '0.0.0.0';
$limit = rate_limit_check($ip, 3, 600);
if ($limit === null) {
    http_response_code(503);
    echo json_encode(['success' => false, 'message' => 'Service temporarily unavailable. Please try again later.']);
    exit;
}
if (!$limit['allowed']) {
    http_response_code(429);
    header('Retry-After: ' . $limit['retry_after']);
    echo json_encode(['success' => false, 'message' => 'Too many submissions. Please try again later.']);
    exit;
}

$limits = [
    'name' => 200,
    'company' => 200,
    'email' => 254,
    'service' => 100,
    'subject' => 200,
    'message' => 5000,
];

foreach ($limits as $field => $max_length) {
    $value = $_POST[$field] ?? '';
    if (!is_string($value) || utf8_length($value) > $max_length) {
        http_response_code(400);
        echo json_encode(['success' => false, 'message' => 'Invalid form data']);
        exit;
    }
}

$name = trim(strip_tags($_POST['name'] ?? ''));
$company = trim(strip_tags($_POST['company'] ?? ''));
$email = trim(strip_tags($_POST['email'] ?? ''));
$service = trim(strip_tags($_POST['service'] ?? ''));
$subject = trim(strip_tags($_POST['subject'] ?? ''));
$message = trim(strip_tags($_POST['message'] ?? ''));

$subject = trim(preg_replace('/[\r\n]+/', ' ', $subject));
if ($subject === '') {
    $subject = 'New inquiry from dermech-etc.com';
}

if ($name === '' || $email === '' || $message === '') {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Name, email and message are required']);
    exit;
}

$validEmail = filter_var($email, FILTER_VALIDATE_EMAIL);
if ($validEmail === false) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'A valid email address is required']);
    exit;
}
$email = $validEmail;

$allowedServices = [
    '',
    'Industrial Automation Consulting',
    'Full-Stack Engineering Design',
    'Engineering Education',
    'General Inquiry',
];
if (!in_array($service, $allowedServices, true)) {
    http_response_code(400);
    echo json_encode(['success' => false, 'message' => 'Invalid service selection']);
    exit;
}

$to = 'info@dermech-etc.com';

$notificationHeaders  = 'From: info@dermech-etc.com' . "\r\n";
$notificationHeaders .= 'Reply-To: ' . $email . "\r\n";
$notificationHeaders .= 'MIME-Version: 1.0' . "\r\n";
$notificationHeaders .= 'Content-Type: text/plain; charset=UTF-8' . "\r\n";
$notificationHeaders .= 'Content-Transfer-Encoding: quoted-printable' . "\r\n";
$notificationHeaders .= 'X-Mailer: PHP/' . phpversion();

$notificationBody  = "New inquiry from dermech-etc.com\n";
$notificationBody .= "================================\n\n";
$notificationBody .= "Name:    " . $name . "\n";
$notificationBody .= "Company: " . $company . "\n";
$notificationBody .= "Email:   " . $email . "\n";
$notificationBody .= "Service: " . $service . "\n";
$notificationBody .= "Subject: " . $subject . "\n\n";
$notificationBody .= "Message:\n" . $message . "\n";

$notificationBody = quoted_printable_encode($notificationBody);
$notificationSent = mail($to, encode_mime_subject($subject), $notificationBody, $notificationHeaders);

if (!$notificationSent) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send email']);
    exit;
}

$confirmationHeaders  = 'From: DerMech Solution <info@dermech-etc.com>' . "\r\n";
$confirmationHeaders .= 'Reply-To: info@dermech-etc.com' . "\r\n";
$confirmationHeaders .= 'MIME-Version: 1.0' . "\r\n";
$confirmationHeaders .= 'Content-Type: text/plain; charset=UTF-8' . "\r\n";
$confirmationHeaders .= 'Content-Transfer-Encoding: quoted-printable' . "\r\n";

$confirmationSubject = 'Your inquiry has been received — DerMech Solution';

$confirmationBody  = "Hello,\n\n";
$confirmationBody .= "Thank you for contacting DerMech Solution. Your inquiry has been received.\n\n";
$confirmationBody .= "We will review it and contact you if further information is needed.\n\n";
$confirmationBody .= "Best regards,\n";
$confirmationBody .= "DerMech Solution | 德機智造\n";
$confirmationBody .= "https://dermech-etc.com\n";

$confirmationBody = quoted_printable_encode($confirmationBody);
$confirmationSent = mail($email, encode_mime_subject($confirmationSubject), $confirmationBody, $confirmationHeaders);

if (!$confirmationSent) {
    http_response_code(500);
    echo json_encode(['success' => false, 'message' => 'Failed to send confirmation email']);
    exit;
}

echo json_encode(['success' => true, 'message' => 'Email sent successfully']);
?>
