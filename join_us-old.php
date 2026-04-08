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


}

  // Sanitize.
  $username = $_POST['username'];
  $email = $_POST['email'];
  $technology =$_POST['technology'];
  $visaStatus = $_POST['visaStatus'];
  $currentLocation = $_POST['currentLocation'];
  $contactNumber = $_POST['contactNumber'];
  $dateOfBirth =$_POST['dateOfBirth'];
  $university = $_POST['university'];
  $graduatedMonthYear = $_POST['graduatedMonthYear'];
  $optStartdate = $_POST['optStartdate'];
  $realtimeExperiencewithanyTechnology =$_POST['realtimeExperiencewithanyTechnology'];
  $preferredTechnology = $_POST['preferredTechnology'];
  $drivinglicense = $_POST['drivinglicense'];
  $mostrecentI94 =$_POST['mostrecentI94'];
  $visa = $_POST['visa'];

  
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
$mail->MsgHTML("<table> <tr> <td>Full Name</td><td>" .  $username . "</td></tr><tr> <td>Email</td><td>" .  $email . "</td></tr><tr> <td>Technology</td><td>" .  $technology . "</td></tr><tr> <td>Visa Status</td><td>" .  $visaStatus . "</td></tr><tr> <td>Current Location</td><td>" .  $currentLocation . "</td></tr><tr> <td>Contact Number</td><td>" .  $contactNumber . "</td></tr><tr> <td>Date Of Birth</td><td>" .  $dateOfBirth . "</td></tr><tr> <td>University</td><td>" .  $university . "</td></tr><tr> <td>Graduated Month Year</td><td>" .  $graduatedMonthYear . "</td></tr><tr> <td>Opt Start date</td><td>" .  $optStartdate . "</td></tr><tr> <td>Real time experience with any Technology</td><td>" .  $realtimeExperiencewithanyTechnology . "</td></tr><tr> <td>Preferred Technology</td><td>" .  $preferredTechnology . "</td></tr><tr> <td>Driving license</td><td>" .  $drivinglicense . "</td></tr><tr> <td>MostrecentI94</td><td>" .  $mostrecentI94 . "</td></tr><tr> <td>Visa</td><td>" .  $visa . "</td></tr></table>" );
 
if (array_key_exists('drivinglicense', $_FILES)) {
  //Attach multiple files one by one
  
  for ($ct = 0, $ctMax = count($_FILES['drivinglicense']['tmp_name']); $ct < $ctMax; $ct++) {
     //Extract an extension from the provided filename
     $ext = PHPMailer::mb_pathinfo($_FILES['drivinglicense']['name'][$ct], PATHINFO_EXTENSION);
     //Define a safe location to move the uploaded file to, preserving the extension
     $uploadfile = tempnam(sys_get_temp_dir(), hash('sha256', $_FILES['drivinglicense']['name'][$ct])) . '.' . $ext;
     $filename = $_FILES['drivinglicense']['name'][$ct];
     if (move_uploaded_file($_FILES['drivinglicense']['tmp_name'][$ct], $uploadfile)) {
         if (!$mail->addAttachment($uploadfile, $filename)) {
             $msg .= 'Failed to attach file ' . $filename;
         }
     } else {
         $msg .= 'Failed to move file to ' . $uploadfile;
     }
 }
}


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
