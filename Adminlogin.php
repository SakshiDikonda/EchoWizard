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
?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Adminlogin</title>
    <style>
        body {
            background-color: #f5f5f5;
            font-family: Arial, sans-serif;
        }
        .container {
            width: 30%;
            margin: 0 auto;
            margin-top: 100px;
            padding: 20px;
            border: 3px solid;
            border-radius: 10px;
        }
        h1 {
            text-align: center;
            color: g;
            font-size: 36px;
            font-family: 'Times New Roman', Times, serif;
        }
        input[type="text"], input[type="password"] {
            width: 100%;
            padding: 10px;
            margin: 5px 0;
            border: 2px solid #ccc;
            border-radius: 5px;
            box-sizing: border-box;
        }
        input[type="submit"] {
            width: 100%;
            background-color: green;
            color: white;
            padding: 10px 20px;
            margin: 8px 0;
            border: none;
            border-radius: 5px;
            cursor: pointer;
            font-size: 16px;
        }
        input[type="submit"]:hover {
            background-color: #4CAF50;
        }
        #errormsg {
            color: red;
        }

    </style>

<script>
        function validateForm() {
            var username = document.getElementById('username').value;
            var password = document.getElementById('password').value;
            var errorMsg = document.getElementById('errormsg');

            var usernameRegex = /^[A-Za-z]+$/; // Only characters
            var passwordRegex = /^[A-Za-z0-9]{8}$/; // Exactly 8 characters or digits

            if (!usernameRegex.test(username)) {
                errorMsg.textContent = 'Username must contain only letters.';
                return false;
            }

            if (!passwordRegex.test(password)) {
                errorMsg.textContent = 'Password must be exactly 8 characters or digits.';
                return false;
            }

            return true;
        }
    </script>
</head>
<body>
    <div class="container">
        <h1>Admin Login</h1>
        <form method="POST" onsubmit="return validateForm()">
            <label for="username">Enter Name:</label>
            <input type="text" id="username" name="username" required><br><br>
            <label for="password">Enter Password:</label>
            <input type="password" id="password" name="password" required><br><br>
            <span id="errormsg"></span><br>
            <input type="submit" name="submit" id="submit" value="Login">
            <center><a href="Forgot1.php">Forgot Password</a></center>
        </form>
    </div>
</body> 
</html>

	
	
<?php

if(isset($_POST['submit'])){
	
	//$fname=$_POST['fname'];
	$username=$_POST['username'];
	$password=$_POST['password'];

    if (!preg_match('/^[A-Za-z]+$/', $username)) 
    {
        echo "Invalid username. Only letters are allowed.";
    } 
    elseif (!preg_match('/^[A-Za-z0-9]{8}$/', $password)) 
    {
        echo "Invalid password. Password must be exactly 8 characters or digits.";
    } 
    else
    {
	
	$query="select * from entries where username='admin' or password='admin123'";
	$result=mysqli_query($connection,$query);
	$count=mysqli_num_rows($result);

    
    if($username!='admin' or $password!='admin123')
    {
    	echo "invalid access";
	}
    else 
    {
	
        $_SESSION['login_status']=1;
	    header("Location:Admintemplet.php");
	}
    }
}
?>
