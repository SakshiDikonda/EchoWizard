<?php 
    $connection=mysqli_connect("localhost","root","","CPP");
    //host Name=localhost
    //username=root
    //password=blank
    //db name=Capstonedb
    if($connection)
    {
        //echo"Connection is done";
    }
    else
    {
        echo"Connection is not done";
    }

?>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Registration1</title>
    <style>
        body
       {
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
        input[type="text"], input[type="password"],input[type="email"] {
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
        input[type="button"]:hover {
            background-color: #4CAF50;
        }
        #errormsg {
            color: red;
        }
    </style>

<script>
        function validateForm() 
        {
            var username = document.getElementById('username').value;
            var password = document.getElementById('password').value;
            var errorMsg = document.getElementById('errormsg');

            var usernameRegex = /^[A-Za-z]+$/; // Only characters
            var passwordRegex = /^[A-Za-z0-9]{8}$/; // Exactly 8 characters or digits

            if (!usernameRegex.test(username)) 
            {
                errorMsg.textContent = 'Username must contain only letters.';
                return false;
            }

            if (!passwordRegex.test(password)) 
            {
                errorMsg.textContent = 'Password must be exactly 8 characters or digits.';
                return false;
            }

            return true;
        }
    </script>
</head>
<body>
    <div class="container">
        <h2><font size="6px" color="purple"><center>Registration</center></font></h2>
        <form method="POST" onsubmit="return validateForm()">
            <label for="email">Enter Email:</label>
            <input type="email" id="email" name="email" required><br><br>

            <label for="username">Enter Name:</label>
            <input type="text" id="username" name="username" required><br><br>
            
            <label for="password">Enter Password:</label>
            <input type="password" id="password" name="password" required><br><br>
            
            <span id="errormsg"></span><br>
            <input type="submit" name="submit" id="submit" value="Submit">
        </form>
    </div>
</body>
</html>

<?php
if (isset($_POST['submit'])) 
{
    $email = $_POST['email'];
    $username = $_POST['username'];
    $password = $_POST['password'];

    // Server-side validation
    if (!preg_match('/^[A-Za-z]+$/', $username)) 
    {
        echo "Invalid username. Only letters re allowed.";
    } 
    elseif (!preg_match('/^[A-Za-z0-9]{8}$/', $password)) 
    {
        echo "Invalid password. Password must be exactly 8 characters or digits.";
    } 
    else 
    {
        $query = "INSERT INTO entries (email, username, password) VALUES ('$email', '$username', '$password')";
        mysqli_query($connection, $query);
        echo "Inserted Record Successfully";
        header('Location: Useradminlogin.php');
    }
}
?>