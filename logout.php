<?php
header('Content-Type: application/json');
session_start();

// Destroy session
session_destroy();

// Clear remember cookie if exists
if (isset($_COOKIE['remember_user'])) {
    setcookie('remember_user', '', time() - 3600, "/");
}

echo json_encode(['success' => true, 'message' => 'Logged out successfully']);
?>
