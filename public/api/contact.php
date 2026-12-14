<?php
// api/contact.php - Handles contact form submissions
// Get database configuration from environment variables set in IONOS control panel

// Enable error logging for debugging
error_reporting(E_ALL);
ini_set('display_errors', 0); // Don't display errors to users
ini_set('log_errors', 1);
ini_set('error_log', __DIR__ . '/contact-errors.log');

header('Content-Type: application/json');
header('Access-Control-Allow-Origin: *');
header('Access-Control-Allow-Methods: POST');

// Debug mode - set to false in production
$debug_mode = isset($_GET['debug']) && $_GET['debug'] === 'true';

// Only allow POST requests
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Load environment variables from IONOS
// Get database configuration from environment variables set in IONOS control panel
$db_host = getenv('DB_HOST') ?: $_SERVER['DB_HOST'] ?? null;
$db_port = getenv('DB_PORT') ?: $_SERVER['DB_PORT'] ?? 3306;
$db_user = getenv('DB_USER') ?: $_SERVER['DB_USER'] ?? null;
$db_pass = getenv('DB_PASSWORD') ?: $_SERVER['DB_PASSWORD'] ?? null;
$db_name = getenv('DB_NAME') ?: $_SERVER['DB_NAME'] ?? null;
$notify_email = getenv('CONTACT_NOTIFY_EMAIL') ?: $_SERVER['CONTACT_NOTIFY_EMAIL'] ?? null;

// Validate configuration
if (!$db_host || !$db_user || !$db_name) {
    error_log('Contact form error: Missing database configuration. Set DB_HOST, DB_USER, DB_NAME in IONOS environment variables.');
    http_response_code(500);
    echo json_encode([
        'error' => 'Configuration error',
        'message' => 'Database credentials not set. Please check IONOS environment variables.'
    ]);
    exit;
}

// Get form data
$data = $_POST;

// Validate required fields
$required_fields = ['name', 'email', 'interest', 'message'];
$errors = [];

foreach ($required_fields as $field) {
    if (empty($data[$field])) {
        $errors[] = "Field '$field' is required";
    }
}

// Validate email
if (!empty($data['email']) && !filter_var($data['email'], FILTER_VALIDATE_EMAIL)) {
    $errors[] = 'Invalid email format';
}

// Check honeypot (spam protection)
if (!empty($data['website'])) {
    http_response_code(400);
    echo json_encode(['error' => 'Invalid submission']);
    exit;
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['errors' => $errors]);
    exit;
}

// Connect to database
try {
    $conn = new mysqli($db_host, $db_user, $db_pass, $db_name);

    if ($conn->connect_error) {
        throw new Exception('Database connection failed: ' . $conn->connect_error);
    }

    // Prepare statement to prevent SQL injection
    $stmt = $conn->prepare(
        'INSERT INTO contact_submissions (name, email, organization, interest, message)
         VALUES (?, ?, ?, ?, ?)'
    );

    if (!$stmt) {
        throw new Exception('Prepare failed: ' . $conn->error);
    }

    // Bind parameters
    $stmt->bind_param(
        'sssss',
        $data['name'],
        $data['email'],
        $data['organization'] ?? '',
        $data['interest'],
        $data['message']
    );

    // Execute
    if (!$stmt->execute()) {
        throw new Exception('Execute failed: ' . $stmt->error);
    }

    $submission_id = $conn->insert_id;

    // Send notification email (optional)
    if ($notify_email) {
        $subject = 'New Contact Form Submission - ' . htmlspecialchars($data['name']);
        $body = "New inquiry received:\n\n";
        $body .= "Name: " . htmlspecialchars($data['name']) . "\n";
        $body .= "Email: " . htmlspecialchars($data['email']) . "\n";
        $body .= "Organization: " . htmlspecialchars($data['organization'] ?? 'N/A') . "\n";
        $body .= "Interest: " . htmlspecialchars($data['interest']) . "\n";
        $body .= "Message:\n" . htmlspecialchars($data['message']) . "\n";
        $body .= "\nSubmission ID: " . $submission_id;

        $headers = "From: noreply@veyamera.com\r\n";
        $headers .= "Reply-To: " . htmlspecialchars($data['email']) . "\r\n";

        mail($notify_email, $subject, $body, $headers);
    }

    // Send confirmation email to user
    $user_subject = "We received your inquiry";
    $user_body = "Hello " . htmlspecialchars($data['name']) . ",\n\n";
    $user_body .= "Thank you for reaching out to Veyamera Advisory. We have received your inquiry and will get back to you shortly.\n\n";
    $user_body .= "Best regards,\nVeyamera Advisory Team";

    mail(
        $data['email'],
        $user_subject,
        $user_body,
        "From: noreply@veyamera.com\r\nReply-To: contact@veyamera.com"
    );

    $stmt->close();
    $conn->close();

    http_response_code(200);
    echo json_encode([
        'success' => true,
        'message' => 'Thank you! Your inquiry has been received.',
        'id' => $submission_id
    ]);

} catch (Exception $e) {
    $error_msg = $e->getMessage();
    error_log('Contact form error: ' . $error_msg);
    http_response_code(500);

    $response = ['error' => 'An error occurred. Please try again later.'];

    // Include detailed error info in debug mode
    if ($debug_mode) {
        $response['debug'] = $error_msg;
    }

    echo json_encode($response);
}
?>
