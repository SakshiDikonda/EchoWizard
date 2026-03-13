<?php 
session_start(); 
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
                <h1 align="center" ><font size="6" color="purple">Users List</font></h1>
				
				
				
				<table border="1" style="width:100%;">
					<th>Id</th>
                    <th>Email</th>
					<th>Username</th>
					<th>Password</th>
                    <th>Update</th>
					<th>Action</th>
				
				
					<?php
	
					$query="select * from entries";
					$result=mysqli_query($connection,$query);
					//$count=mysqli_num_rows($result);
					while($row=mysqli_fetch_assoc($result)){


				    ?>

					<tr>
					
						<td><?php echo $row['id']; ?></td>
                        <td><?php echo $row['email']; ?></td>
						<td><?php echo $row['username']; ?></td>
						<td><?php echo $row['password']; ?></td>
                        <td><a href="Update.php?id=<?php echo $row['id']; ?>">Update</a></td>
						<td><a href="Deleterecord.php?id=<?php echo $row['id']; ?>">Delete</a></td>
					
					</tr>
					
					<?php } ?>
				</table>
            </section>
        </main>
    </div>
</body>
</html>
