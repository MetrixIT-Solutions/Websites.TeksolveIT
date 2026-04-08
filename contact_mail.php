<?php
 
 use PHPMailer\PHPMailer\PHPMailer;
 use PHPMailer\PHPMailer\SMTP;
 use PHPMailer\PHPMailer\Exception;
 //Load Composer's autoloader
require 'vendor/autoload.php';

//Create an instance; passing `true` enables exceptions
$mail = new PHPMailer(true);

date_default_timezone_set("Asia/Kolkata");

try {
$x=10;
$y=20;
// Get the posted data.
$postdata = file_get_contents("php://input");
$apiResponse  = [
  "message" => "",
  "status" => ""
];

if(isset($postdata) && !empty($postdata))
{
  // Extract the data.
  $request = json_decode($postdata);


  // Validate.
  if(trim($request->name) === '')
  {
    return http_response_code(400);
  }

  // Sanitize.
  $name = $_POST['name'];
  $email = $_POST['email'];
  $contactNumber =$_POST['contactNumber'];
  $message = $_POST['message'];
}

  // Sanitize.
  $name = $_POST['name'];
  $email = $_POST['email'];
  $contactNumber =$_POST['contactNumber'];
  $message = $_POST['message'];

  
$mail = new PHPMailer();
$mail->isSMTP();  
$mail->SMTPDebug = 0;
$mail->Port = 465;
$mail->SMTPAuth = true;
$mail->SMTPSecure = 'ssl';
$mail->Username = "magzane1@gmail.com";
$mail->Password = "beriivsmoreifiko";
$mail->Host     = "smtp.gmail.com";
//$mail->Mailer   = "smtp";
$mail->SetFrom($email, $name);
$mail->AddAddress("magzane1@gmail.com");	
$mail->Subject = ("Magzane - Got a new contact form enquiry ".  $name . " - Call: " .$contactNumber);
$mail->WordWrap   = 80;
$mail->MsgHTML("Name: " .  $name . "<br />" . "Contact: " .  $contactNumber . "<br />" . "Email: " .  $email . "<br />" . "Message: " .   $message );
    
$mail->IsHTML(true);
if(!$mail->Send()) {
	// echo "<p class='text-danger'>Problem in Sending Mail.</p>";
  $apiResponse[0]['message'] = "Problem in Sending Mail.";
  $apiResponse[0]['status'] = "failed";

   
  echo json_encode($apiResponse[0]);
} else {
  $apiResponse[0]['message'] = "Thanks for submitting your message, One of our associate will call you shortly.";
  $apiResponse[0]['status'] = "success";
 
  echo json_encode($apiResponse[0]);
	// echo "<p class='text-white'>Thanks for submitting your message, One of our associate will call you shortly.</p>";
}

// /* Attempt MySQL server connection. Assuming you are running MySQL
// server with default setting (user 'root' with no password) */
// $link = mysqli_connect("localhost", "magkailt_magkart", "MAGsr1317#", "magkailt_magzane");
 
// // Check connection
// if($link === false){
//     die("ERROR: Could not connect. " . mysqli_connect_error());
// }
 
// // Escape user inputs for security
// $date = date("Y-m-d") .' '.  date("l");
//  $name = trim($request->name);
//   $email = trim($request->email);
//   $contactNumber = trim($request->contactNumber);
//   $message = trim($request->message);
 
// // Attempt insert query execution
// $sql = "INSERT INTO contact (date, userName, userEmail, Contact, message) VALUES ('$date', '$name', '$email', '$Contact', '$message')";
// if(mysqli_query($link, $sql)){
//    echo "<p class='text-white'>New record created successfully</p>";
// } else{
//     echo "ERROR: Could not able to execute $sql. " . mysqli_error($link);
// }

// // Close connection
// mysqli_close($link);
 
} catch (Exception $e) {
   echo "Message could not be sent. Mailer Error: {$mail->ErrorInfo}";
}

?>	
