<?php
include 'db.php';

$username = trim($_POST['username']);
$email = trim($_POST['email']);
$password = trim($_POST['password']);

/* ---------- CLEAN INPUT ---------- */
$username = htmlspecialchars($username);
$email = htmlspecialchars($email);

/* ---------- VALIDATION ---------- */
if (strlen($username) < 3) {
    die("Username must be at least 3 characters");
}

if (strlen($password) < 5) {
    die("Password must be at least 5 characters");
}

/* ---------- FORMAT ---------- */
$username = ucwords(strtolower($username));

/* ---------- INSERT ---------- */
$sql = "INSERT INTO users (username, email, password)
        VALUES ('$username', '$email', '$password')";

if ($conn->query($sql) === TRUE) {
    echo "Registration Successful";
} else {
    die("Error: " . $conn->error);
}
?>