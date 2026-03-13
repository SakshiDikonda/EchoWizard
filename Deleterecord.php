<?php

    $connection=mysqli_connect("localhost","root","","CPP");

        if($connection)
        {
            //echo "connection is done";
        }
        else{
            echo "connection is not done";
        }

	    $rid=$_GET['id'];		
        $query="delete from entries where id='".$rid."'";
	    $result=mysqli_query($connection,$query);
		header ('location:Viewusers.php');
					
					
?>
