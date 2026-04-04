<?php
include 'db.php';

$email = trim($_POST['email']);
$password = trim($_POST['password']);

/* ---------- CLEAN ---------- */
$email = htmlspecialchars($email);

/* ---------- QUERY ---------- */
$sql = "SELECT * FROM users WHERE email='$email'";
$result = $conn->query($sql);

if (!$result) {
    die("Query Failed");
}

if ($result->num_rows > 0) {
    $row = $result->fetch_assoc();

    /* ---------- STRING COMPARISON ---------- */
    if (strcmp($row['password'], $password) == 0) {
        echo "Login Successful";
        print "<br>Welcome " . $row['username'];
    } else {
        echo "Wrong Password";
    }
} else {
    echo "User Not Found";
}
?>