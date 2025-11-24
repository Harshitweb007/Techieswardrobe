<?php
$servername = "localhost";  // check your control panel
$username = "root";       // from MySQL DB section
$password = "";       // what you set
$database = "ca3";

$conn = mysqli_connect($servername, $username, $password, $database);
if (!$conn) {
    die("Connection failed: " . mysqli_connect_error());
}
?>

