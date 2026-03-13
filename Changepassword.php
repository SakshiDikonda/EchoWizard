<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <title>Change User Password</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f4f4f9;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .container {
            background-color: #fff;
            padding: 20px 40px;
            border-radius: 8px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            width: 300px;
        }
        h2 {
            text-align: center;
            color: #333;
        }
        label {
            display: block;
            margin-bottom: 8px;
            color: #555;
        }
        input[type="text"],
        input[type="password"] {
            width: 100%;
            padding: 10px;
            margin-bottom: 20px;
            border: 1px solid #ccc;
            border-radius: 4px;
            box-sizing: border-box;
        }
        input[type="submit"] {
            width: 100%;
            background-color: green;
            color: white;
            padding: 10px;
            border: none;
            border-radius: 4px;
            cursor: pointer;
            font-size: 16px;
        }
        input[type="submit"]:hover {
            background-color: rgba(228, 10, 101, 0.984);
        }
    </style>
</head>
<body>
    <div class="container">
        <h2>Change User Password</h2>
        <form action="Changepassword.php" method="post">
            <label for="username">Username:</label>
            <input type="text" id="username" name="username" required>
            
            <label for="new_password">New Password:</label>
            <input type="password" id="new_password" name="new_password" required>
            
            <input type="submit" value="Change Password">
            
        </form>
    </div>
</body>
</html>



<?php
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

// Retrieve form data
if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $username = $_POST['username'];
    $new_password = $_POST['new_password'];
    
    // Hash the new password (for better security)
    //$hashed_password = password_hash($new_password, PASSWORD_DEFAULT);
    $hashed_password=$new_password;

    // Update user's password in the database using prepared statements
    $stmt = $connection->prepare("UPDATE entries SET password=? WHERE username=?");
    if ($stmt) {
        $stmt->bind_param("ss", $hashed_password, $username);
        
        if ($stmt->execute()) {
            echo "Password updated successfully<br>";
            header("Location:Viewusers.php");
        
        } else {
            echo "Error updating password: " . $stmt->error;
        }
        
        $stmt->close();
    } else {
        echo "Error preparing statement: " . $connection->error;
    }
}

$connection->close();
?>


