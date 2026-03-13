<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>useradminlogin</title>
    <style>
        body {
            background-color: #f5f5f5;
            font-family: Arial, sans-serif;
        }
        .container {
            width: 25%;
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
        
        input[type="button"] {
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
    </style>
</head>
<body>
    <div class="container">
        <h1>Login Page</h1>
       
            <input type="button" name="submit" id="submit" value="User Login" onclick="doLogin1();">
            <input type="button" name="submit" id="submit" value="Admin Login" onclick="doLogin2();">

        </form>
    </div>
    <script>
		function doLogin1()
		{
			
				window.location.href='Userlogin.php';
		}
		function doLogin2()
		{
			
				window.location.href='Adminlogin.php';
		}
		

	</script>
    </body>
</html>