<?php
echo "<h2>PHP Variables & Scope</h2>";

/* ---------- DATATYPES ---------- */
echo "<h3>Datatypes</h3>";

$string = "Hello PHP";
$integer = 10;
$float = 5.5;
$boolean = true;
$array = array("HTML", "CSS", "PHP");

echo "String: $string <br>";
echo "Integer: $integer <br>";
echo "Float: $float <br>";
echo "Boolean: " . ($boolean ? "True" : "False") . "<br>";
echo "Array: " . implode(", ", $array) . "<br>";

/* ---------- LOCAL SCOPE ---------- */
echo "<h3>Local Scope</h3>";

function localTest() {
    $localVar = "I am local";
    echo $localVar . "<br>";
}
localTest();

/* ---------- GLOBAL SCOPE ---------- */
echo "<h3>Global Scope</h3>";

$globalVar = "I am global";

function globalTest() {
    global $globalVar;
    echo $globalVar . "<br>";
}
globalTest();

/* ---------- STATIC SCOPE ---------- */
echo "<h3>Static Scope</h3>";

function staticTest() {
    static $count = 0;
    $count++;
    echo "Count: $count <br>";
}

staticTest();
staticTest();
staticTest();

?>