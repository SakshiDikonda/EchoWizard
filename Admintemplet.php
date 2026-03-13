<?php
session_start(); 
$connection=mysqli_connect("localhost","root","","CPP");


// host name >> localhost
// username >> root
// password >> blank
// db name >> sms

if($connection){
		//echo "connection is done";
}
else{
		echo "connection is not done";
}

$ab= $_SESSION['login_status'];

if($ab==1)
{

}
else
{
    header("Location:Adminlogin.php");
}


?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Dashboard</title>
    <link rel="stylesheet" href="Adminstyle.css">
</head>
<body>
    <div class="container">
        <nav class="sidebar">
            <h2>Dashboard</h2>
            <ul>
                <li><a href="Admintemplet.php">Home</a></li>
                <li><a href="Viewusers.php">View Registered User</a></li>
                <li><a href="Changepassword.php">Change Password</a></li>
                <!--<li><a href="ChangeProfile.php">Change Profile</a></li>-->
                <li><a href="Logout.php">Logout</a></li>
            </ul>
        </nav>
        <main class="content">
            <header>
                <h1>Welcome to Admin Dashboard</h1>
            </header>
            <section>
                <p>Your main content goes here...</p>
            </section>
        </main>
    </div>
</body>
</html>