<?php
echo "<h2>String Functions</h2>";

$str = "  hello world php  ";
$userInput = "Jagadeesh";

/* ---------- BASIC ---------- */
echo "<h3>Basic Functions</h3>";
echo "Length: " . strlen($str) . "<br>";
echo "Word Count: " . str_word_count($str) . "<br>";
echo "Reverse: " . strrev($str) . "<br>";

/* ---------- CASE ---------- */
echo "<h3>Case Conversion</h3>";
echo strtoupper($userInput) . "<br>";
echo strtolower($userInput) . "<br>";
echo ucfirst($userInput) . "<br>";
echo ucwords("hello world") . "<br>";

/* ---------- SEARCH & REPLACE ---------- */
echo "<h3>Search & Replace</h3>";
echo "Position of 'world': " . strpos($str, "world") . "<br>";
echo str_replace("world", "PHP", $str) . "<br>";

/* ---------- SUBSTRING & TRIM ---------- */
echo "<h3>Substring & Trim</h3>";
echo substr($str, 2, 5) . "<br>";
echo "Trim: '" . trim($str) . "'<br>";
echo "LTrim: '" . ltrim($str) . "'<br>";
echo "RTrim: '" . rtrim($str) . "'<br>";

/* ---------- COMPARISON ---------- */
echo "<h3>Comparison</h3>";
echo strcmp("hello", "hello") . "<br>";
echo strcasecmp("HELLO", "hello") . "<br>";

/* ---------- SECURITY ---------- */
echo "<h3>Security</h3>";
echo htmlspecialchars("<script>alert('x')</script>") . "<br>";
echo addslashes("It's PHP") . "<br>";

?>