<?php
/**
 * wedoax.com — 문의 폼 수신 (contact.html / en/contact.html 에서 POST)
 *
 * 폼 내용을 RECIPIENT 주소로 메일로 보내고 JSON({"ok":true|false})으로 응답한다.
 * Hostinger 공유 호스팅의 PHP mail()을 사용하므로 별도 설정·외부 서비스가 필요 없다.
 * 받는 주소를 바꾸려면 아래 RECIPIENT 값만 수정하면 된다.
 */
declare(strict_types=1);

const RECIPIENT   = 'drtk@wedoax.com';      // 문의가 도착할 주소
const FROM_ADDR   = 'no-reply@wedoax.com';  // 보내는 주소 (사이트 도메인 주소여야 수신율이 안정적)
const FROM_NAME   = 'WEDOAX Website';
const SITE_HOST   = 'wedoax.com';
const MIN_SECONDS = 3;                      // 페이지를 열고 이 시간 안에 보낸 폼은 봇으로 간주

header('Content-Type: application/json; charset=UTF-8');
header('Cache-Control: no-store');
header('X-Content-Type-Options: nosniff');

function respond(int $status, bool $ok, string $error = ''): void
{
    http_response_code($status);
    echo json_encode($ok ? ['ok' => true] : ['ok' => false, 'error' => $error], JSON_UNESCAPED_UNICODE);
    exit;
}

/** POST 값 하나를 문자열로 읽어 공백을 정리하고 길이를 제한한다. */
function field(string $key, int $max = 2000): string
{
    $v = $_POST[$key] ?? '';
    if (!is_string($v)) {
        return '';
    }
    return mb_substr(trim($v), 0, $max, 'UTF-8');
}

/** 메일 헤더에 들어가는 값: 줄바꿈을 제거해 헤더 삽입을 막는다. */
function one_line(string $v): string
{
    return trim((string) preg_replace('/[\r\n\t]+/', ' ', $v));
}

if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    header('Allow: POST');
    respond(405, false, 'method_not_allowed');
}

// 같은 사이트에서 온 요청만 받는다. (Origin 헤더를 보내지 않는 브라우저는 통과)
$origin = $_SERVER['HTTP_ORIGIN'] ?? '';
if ($origin !== '') {
    $host = parse_url($origin, PHP_URL_HOST) ?: '';
    if ($host !== SITE_HOST && $host !== 'www.' . SITE_HOST) {
        respond(403, false, 'forbidden');
    }
}

// 스팸 방지 1 — 허니팟: 사람에게는 보이지 않는 필드. 채워져 있으면 봇이므로 조용히 버린다.
if (field('website') !== '') {
    respond(200, true);
}
// 스팸 방지 2 — 페이지를 열자마자 보낸 폼. (ts는 main.js가 페이지 로드 시각으로 채운다)
$ts = (int) field('ts', 20);
if ($ts > 0 && (int) round(microtime(true) * 1000) - $ts < MIN_SECONDS * 1000) {
    respond(200, true);
}

$language = field('language', 2) === 'en' ? 'en' : 'ko';
$name     = one_line(field('name', 100));
$org      = one_line(field('organization', 200));
$email    = one_line(field('email', 200));
$phone    = one_line(field('phone', 50));
$type     = one_line(field('type', 100));
$budget   = one_line(field('budget', 200));
$timeline = one_line(field('timeline', 200));
$message  = field('message', 5000);
$agree    = field('privacy_agree', 10) === 'yes';

if ($name === '' || $message === '' || $type === '' || !$agree) {
    respond(400, false, 'missing_fields');
}
if (!filter_var($email, FILTER_VALIDATE_EMAIL)) {
    respond(400, false, 'invalid_email');
}

$ko      = $language === 'ko';
$subject = ($ko ? '[wedoax.com 문의] ' : '[wedoax.com inquiry] ') . $type . ' — ' . $name;

$label = $ko
    ? ['lang' => '언어판', 'name' => '이름', 'org' => '회사 · 기관명', 'email' => '이메일', 'phone' => '연락처',
       'type' => '문의 유형', 'budget' => '예산 범위', 'timeline' => '희망 일정', 'message' => '프로젝트 내용',
       'agree' => '개인정보 수집·이용 동의', 'yes' => '동의', 'at' => '접수 시각', 'ip' => '접속 IP', 'none' => '(미입력)']
    : ['lang' => 'Language', 'name' => 'Name', 'org' => 'Organization', 'email' => 'Email', 'phone' => 'Phone',
       'type' => 'Inquiry type', 'budget' => 'Budget', 'timeline' => 'Timeline', 'message' => 'Project details',
       'agree' => 'Privacy consent', 'yes' => 'Yes', 'at' => 'Received', 'ip' => 'IP', 'none' => '(not provided)'];

date_default_timezone_set('Asia/Seoul');
$row = static function (string $k, string $v) use ($label): string {
    return $label[$k] . ': ' . ($v === '' ? $label['none'] : $v) . "\n";
};
$body = $row('lang', $ko ? '한국어 (contact.html)' : 'English (en/contact.html)')
    . $row('name', $name)
    . $row('org', $org)
    . $row('email', $email)
    . $row('phone', $phone)
    . $row('type', $type)
    . $row('budget', $budget)
    . $row('timeline', $timeline)
    . $row('agree', $label['yes'])
    . "\n" . $label['message'] . ":\n" . str_repeat('-', 40) . "\n" . $message . "\n" . str_repeat('-', 40) . "\n\n"
    . $row('at', date('Y-m-d H:i:s T'))
    . $row('ip', (string) ($_SERVER['REMOTE_ADDR'] ?? ''));

// Reply-To 표시 이름: 헤더를 깨뜨릴 수 있는 문자를 빼고, 한글 등은 MIME 인코딩, 영문은 따옴표로 감싼다
$replyName = str_replace(['<', '>', '"', '\\'], '', $name);
$replyName = preg_match('/[^\x20-\x7E]/', $replyName) ? mb_encode_mimeheader($replyName, 'UTF-8') : '"' . $replyName . '"';

$headers = [
    'From'                      => mb_encode_mimeheader(FROM_NAME, 'UTF-8') . ' <' . FROM_ADDR . '>',
    'Reply-To'                  => $replyName . ' <' . $email . '>',
    'MIME-Version'              => '1.0',
    'Content-Type'              => 'text/plain; charset=UTF-8',
    'Content-Transfer-Encoding' => '8bit',
    'X-Mailer'                  => 'wedoax.com contact form',
];

$sent = mail(RECIPIENT, mb_encode_mimeheader($subject, 'UTF-8'), $body, $headers, '-f' . FROM_ADDR);

if (!$sent) {
    error_log('[contact.php] mail() failed for inquiry from ' . $email);
    respond(500, false, 'mail_failed');
}
respond(200, true);
