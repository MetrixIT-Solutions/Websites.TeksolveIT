<?php
header('Content-Type: application/json; charset=utf-8');
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Methods: PUT, GET, POST");


//Import PHPMailer classes into the global namespace
//These must be at the top of your script, not inside a function
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;

//Load Composer's autoloader
require 'vendor/autoload.php';




$response = array();
//Create an instance; passing `true` enables exceptions
$mail = new PHPMailer();


date_default_timezone_set("Asia/Kolkata");
// Get the posted data.
$apiResponse  = [
    "message" => "",
    "status" => ""
  ];

if($_POST["questionierilledDetails"]){
    $request = json_decode($_POST["questionierilledDetails"]);

  // Validate.
  if(trim($request->websiteName) === '')
  {
    return http_response_code(400);
  }

  // Sanitize.
  $websiteName = trim($request->websiteName);
  $organizationName = trim($request->organizationName);
  $founderName = trim($request->founderName);
  $organizationAddress = trim($request->organizationAddress);
  $contactDetails = trim($request->contactDetails);
  $emailID = trim($request->emailID);
  $organizationEmail = trim($request->organizationEmail);
  $productsAndServices = trim($request->productsAndServices);
  $businessInfo = trim($request->businessInfo);
  $colorDetails = trim($request->colorDetails);
  $websiteRefrences = trim($request->websiteRefrences);
}

 
 
$mail->IsSMTP();
$mail->SMTPDebug = 0;
$mail->Port = 465;
$mail->SMTPAuth = true;
$mail->SMTPSecure = 'ssl';
$mail->Username = "magzane1@gmail.com";
$mail->Password = "beriivsmoreifiko";
$mail->Host     = "smtp.gmail.com";

//$mail->Mailer   = "smtp";

$mail->SetFrom($emailID, $founderName);
$mail->AddAddress("magzane1@gmail.com");
$mail->Subject  = ("Magzane - Got a new client enquiry " . $founderName . " - Call: " . $contactDetails);
$mail->WordWrap = 80;
$mail->MsgHTML("1. What is your Website Name? <br/> Ans."  . $websiteName . "<br /><br />" . "2. What is your Organization / Company Name? <br/> Ans." . $organizationName . "<br /><br />" . "3. Write Founder Name of the Company <br/> Ans." . $founderName . "<br /><br />" . "4. Write your Organization Complete Address with Pin Code & Landmark? <br/> Ans." . $organizationAddress . "<br /><br />" . "5. Write your all Organization contact Numbers Like: Landline Numbers, Mobile Numbers & Fax Number with Country codes <br/> Ans. " . $contactDetails . "<br /><br />" . "6. Write Your Personal Email ID <br/> Ans." . $emailID . "<br /><br />" . "7. Write Your Organization Email ID's <br/> Ans." . $organizationEmail . "<br /><br />" . "8. What are your services or Products? <br/> Ans." .$productsAndServices . "<br /><br />" . "9. How long you are into your business? <br/> Ans." . $businessInfo . "<br /><br />" . "10. What kind of color should be on your website? <br/> Ans." . $colorDetails . "<br /><br />" . "11.  Write any reference websites related to your services or products? <br/> Ans." . $websiteRefrences);


if (array_key_exists('uploadedFiles', $_FILES)) {
 //Attach multiple files one by one
 
 for ($ct = 0, $ctMax = count($_FILES['uploadedFiles']['tmp_name']); $ct < $ctMax; $ct++) {
    //Extract an extension from the provided filename
    $ext = PHPMailer::mb_pathinfo($_FILES['uploadedFiles']['name'][$ct], PATHINFO_EXTENSION);
    //Define a safe location to move the uploaded file to, preserving the extension
    $uploadfile = tempnam(sys_get_temp_dir(), hash('sha256', $_FILES['uploadedFiles']['name'][$ct])) . '.' . $ext;
    $filename = $_FILES['uploadedFiles']['name'][$ct];
    if (move_uploaded_file($_FILES['uploadedFiles']['tmp_name'][$ct], $uploadfile)) {
        if (!$mail->addAttachment($uploadfile, $filename)) {
            $msg .= 'Failed to attach file ' . $filename;
        }
    } else {
        $msg .= 'Failed to move file to ' . $uploadfile;
    }
}

}
// if (isset($companyLogo) && $companyLogo['error'] == UPLOAD_ERR_OK) {

//         $mail->AddAttachment($companyLogo['tmp_name'], $companyLogo['name']);

// }if (isset($organizationPhotos) && $organizationPhotos['error'] == UPLOAD_ERR_OK) {

//     $mail->AddAttachment($organizationPhotos['tmp_name'], $organizationPhotos['name']);

// }if (isset($businesscardPhoto) && $businesscardPhoto['error'] == UPLOAD_ERR_OK) {

//     $mail->AddAttachment($businesscardPhoto['tmp_name'], $businesscardPhoto['name']);

// }

// this is working but no extenstion $mail->AddAttachment($_FILES['userfile']['tmp_name']);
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
// $date = date("Y-m-d") .' '.  date("l");
// $websiteName = trim($request->websiteName);
// $organizationName = trim($request->organizationName);
// $founderName = trim($request->founderName);
// $organizationAddress = trim($request->organizationAddress);
// $contactDetails = trim($request->contactDetails);
// $emailID = trim($request->emailID);
// $organizationEmail = trim($request->organizationEmail);
// $productsAndServices = trim($request->productsAndServices);
// $businessInfo = trim($request->businessInfo);
// $colorDetails = trim($request->colorDetails);
// $websiteRefrences = trim($request->websiteRefrences);

// // Attempt insert query execution

// $sql = "INSERT INTO questionier_form (date,websitename, organizationname, foundername, organizationaddress, contactdetails, emailid, organizationemail, productServices, businessinfo, colordetails, websiterefrences, contentDetails, companyLogo, organizationPhotos, businesscardPhoto ) VALUES ('$date', '$websiteName', '$organizationName', '$founderName', '$organizationAddress', '$contactDetails', '$emailID', '$organizationEmail', '$productsAndServices', '$businessInfo', '$colorDetails', '$websiteRefrences', '$contentDetails', '$companyLogo', '$organizationPhotos', '$businesscardPhoto')";

// if(mysqli_query($link, $sql)){

//    echo "<p class='text-white'>New record created successfully</p>";

// } else{

//     echo "ERROR: Could not able to execute $sql. " . mysqli_error($link);

// }



// // Close connection

// mysqli_close($link);

?>