<?php
session_start();
$connection = mysqli_connect("localhost", "root", "", "CPP");

// Check connection
if (!$connection) {
    die("Connection failed: " . mysqli_connect_error());
}

$password = '';

if (isset($_POST['submit'])) {
    $email = mysqli_real_escape_string($connection, $_POST['email']);
    $query = "SELECT password FROM entries WHERE email = ?";
    
    $stmt = mysqli_prepare($connection, $query);
    mysqli_stmt_bind_param($stmt, "s", $email);
    mysqli_stmt_execute($stmt);
    mysqli_stmt_store_result($stmt);
    $count = mysqli_stmt_num_rows($stmt);

    if ($count > 0) {
        mysqli_stmt_bind_result($stmt, $password);
        mysqli_stmt_fetch($stmt);
    } else {
        $password = 'Email does not exist.';
    }

    mysqli_stmt_close($stmt);
    mysqli_close($connection);
}
?>

<!DOCTYPE html>
<html>
<head>
    <title>Forgot Password</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            background-color: #f7f7f7;
            display: flex;
            justify-content: center;
            align-items: center;
            height: 100vh;
            margin: 0;
        }
        .container {
            background-color: #fff;
            width: 100%;
            max-width: 400px;
            padding: 20px;
            border-radius: 10px;
            box-shadow: 0 0 10px rgba(0, 0, 0, 0.1);
            text-align: center;
        }
        h3 {
            margin-bottom: 20px;
            color: #333;
        }
        .form_group {
            margin-bottom: 15px;
            text-align: left;
        }
        .form-control {
            width: 100%;
            padding: 10px;
            margin-top: 5px;
            box-sizing: border-box;
            border: 1px solid #ccc;
            border-radius: 5px;
        }
        .form-group {
            text-align: center;
        }
        .form-group input[type="submit"] {
            background-color: #28a745;
            color: #fff;
            border: none;
            cursor: pointer;
            font-size: 16px;
        }
        .form-group input[type="submit"]:hover {
            background-color: #218838;
        }
        .alert {
            margin-top: 20px;
            padding: 10px;
            background-color: #f8d7da;
            color: #721c24;
            border: 1px solid #f5c6cb;
            border-radius: 5px;
        }
    </style>
</head>
<body>
    <div class="container">
        <h3>Forgot Password</h3>
        <div class="box">
            <form id="validate_form" method="post">
                <div class="form_group">
                    <label for="email">Enter Email Address</label>
                    <input type="text" name="email" id="email" placeholder="Enter email" required class="form-control"/>
                </div>
                <div class="form-group">
                    <input type="submit" id="submit" name="submit" value="Send Password" class="form-control">
                    <center><a href="Adminlogin.php">Back to Login</a></center>
                </div> 
            </form>
        </div>
        <?php if (isset($_POST['submit'])) { ?>
            <script type="text/javascript">
                alert(" Password is: <?php echo $password; ?>");
            </script>
            
        <?php } ?>
        
    </div>
</body>
</html>