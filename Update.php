<?php
session_start(); 
$connection=mysqli_connect("localhost","root","","CPP");


// host name >> localhost
// username >> root
// password >> blank
// db name >> sms

if($connection)
{
		//echo "connection is done";
}
else
{
		echo "connection is not done";
}
?>


<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Update record</title>
    <style>
        body {
            background-color: #f5f5f5;
            font-family: Arial, sans-serif;
        }
        .container 
        {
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
    </style>
</head>
<body>
<?php
	$gid=$_GET['id'];
    $query="SELECT * from entries where id='".$gid."'";
    $result=mysqli_query($connection,$query);
    while($row=mysqli_fetch_assoc($result)){
   ?>
       <div class ="container">
        <form method="POST">
        <h1>Update User details</h1>
            <label for="username">Enter Name:</label>
            <input type="text" id="username" name="username" value="<?php echo $row['username'];?>"> <br><br>
            <label for="password">Enter Password:</label>
            <input type="password" id="password" name="password"  value="<?php echo $row['password'];?>"><br><br>
			<span id="errormsg"></span><br>
            <input type="submit" name="submit" id="submit" value="Update Now">
            </div>
    </form> 
    </body>	
</html>
	
	<?php } ?>

<?php

if(isset($_POST['submit']))
{
	
    $gid=$_GET['id'];
	$username=$_POST['username'];
	$password=$_POST['password'];
	
	$query="update entries SET username='$username', password='$password' where id='$gid' ";
	$result=mysqli_query($connection,$query);
	//$count=mysqli_num_rows($result);
	
	header("Location:Viewusers.php");
}
?>