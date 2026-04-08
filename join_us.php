<?php

/**
 * PHPMailer simple file upload and send example.
 */

//Import the PHPMailer class into the global namespace
use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\SMTP;
use PHPMailer\PHPMailer\Exception;
//Load Composer's autoloader
require 'vendor/autoload.php';


$msg = '';
if (array_key_exists('drivinglicense', $_FILES)) {
    //First handle the upload
    //Don't trust provided filename - same goes for MIME types
    //See http://php.net/manual/en/features.file-upload.php#114004 for more thorough upload validation
    //Extract an extension from the provided filename
    $ext = PHPMailer::mb_pathinfo($_FILES['drivinglicense']['name'], PATHINFO_EXTENSION);
    $mext = PHPMailer::mb_pathinfo($_FILES['drivinglicense']['name'], PATHINFO_EXTENSION);
    $vext = PHPMailer::mb_pathinfo($_FILES['drivinglicense']['name'], PATHINFO_EXTENSION);
    //Define a safe location to move the uploaded file to, preserving the extension
    $drivingLIcence = tempnam(sys_get_temp_dir(), hash('sha256', $_FILES['drivinglicense']['name'])) . '.' . $ext;
    $mostrecentI94 = tempnam(sys_get_temp_dir(), hash('sha256', $_FILES['mostrecentI94']['name'])) . '.' . $mext;
    $visa = tempnam(sys_get_temp_dir(), hash('sha256', $_FILES['visa']['name'])) . '.' . $vext;


      // Sanitize.
  $fullname = $_POST['fullname'];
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




    if (move_uploaded_file($_FILES['drivinglicense']['tmp_name'], $drivingLIcence)) {
        //Upload handled successfully
        //Now create a message
        $mail = new PHPMailer();
        $mail->setFrom($email,$fullname);
        $mail->addAddress("magzane1@gmail.com");
        $mail->Subject = ("Magzane - Got a new contact form enquiry ".  $fullname . " - Call: " .$contactNumber);
        $mail->WordWrap   = 80;
        $mail->MsgHTML("<table cellspacing='0' border='0' cellpadding='0' width='100%' bgcolor='#f2f3f8' style='@import url(https://fonts.googleapis.com/css?family=Rubik:300,400,500,700|Open+Sans:300,400,600,700); font-family: 'Open Sans', sans-serif;'> <tr> <td> <table style='background-color: #f2f3f8; max-width:670px; margin:0 auto;' width='100%' border='0' align='center' cellpadding='0' cellspacing='0'> <tr> <td style='height:80px;'>&nbsp;</td></tr><tr> <td style='text-align:center;'> <a href='https://teksolveit.com' title='logo' target='_blank'> <img width='60' src='https://teksolveit.com/images/logo.png' title='logo' alt='logo'> </a> </td></tr><tr> <td style='height:20px;'>&nbsp;</td></tr><tr> <td> <table width='95%' border='0' align='center' cellpadding='0' cellspacing='0' style='max-width:670px; background:#fff; border-radius:3px;-webkit-box-shadow:0 6px 18px 0 rgba(0,0,0,.06);-moz-box-shadow:0 6px 18px 0 rgba(0,0,0,.06);box-shadow:0 6px 18px 0 rgba(0,0,0,.06);padding:0 40px;'> <tr> <td style='height:40px;'>&nbsp;</td></tr><tr> <td style='padding:0 15px; text-align:center;'> <h1 style='color:#1e1e2d; font-weight:400; margin:0;font-size:32px;font-family:'Rubik',sans-serif;'>Join us Enquiry</h1> <span style='display:inline-block; vertical-align:middle; margin:29px 0 26px; border-bottom:1px solid #cecece; width:100px;'></span> </td></tr><tr> <td> <table cellpadding='0' cellspacing='0' style='width: 100%; border: 1px solid #ededed'> <tbody> <tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%; font-weight:500; color:rgba(0,0,0,.64)'> Full Name: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056;'> ". $fullname . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%; font-weight:500; color:rgba(0,0,0,.64)'> Email ID: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056;'> " . $email . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%; font-weight:500; color:rgba(0,0,0,.64)'> Technology: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056;'> " . $technology . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed;border-right: 1px solid #ededed; width: 35%; font-weight:500; color:rgba(0,0,0,.64)'> Visa Status: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056;'> " . $visaStatus . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Current Location: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056;'> " . $currentLocation . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Contact Number: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $contactNumber . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Date Of Birth: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $dateOfBirth . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> University: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $university . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Graduated Month Year: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $graduatedMonthYear . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> OPT Start date: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $optStartdate . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Real time experience with any Technology: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $realtimeExperiencewithanyTechnology . " </td></tr><tr> <td style='padding: 10px; border-bottom: 1px solid #ededed; border-right: 1px solid #ededed; width: 35%;font-weight:500; color:rgba(0,0,0,.64)'> Preferred Technology: </td><td style='padding: 10px; border-bottom: 1px solid #ededed; color: #455056; '> " . $preferredTechnology . " </td></tr></tbody> </table> </td></tr><tr> <td style='height:40px;'>&nbsp;</td></tr></table> </td></tr><tr> <td style='height:20px;'>&nbsp;</td></tr><tr> <td style='text-align:center;'> <p style='font-size:14px; color:#455056bd; line-height:18px; margin:0 0 0;'>&copy; <strong>www.teksolveit.com</strong></p></td></tr></table> </td></tr></table>" );
          

  
        
        //Attach the uploaded file
        if (!$mail->addAttachment($drivingLIcence, 'Driving Licenct')) {
            $msg .= 'Failed to attach file ' . $_FILES['drivinglicense']['name'];
        }
                //Attach the uploaded file
                if (!$mail->addAttachment($mostrecentI94, 'Most Recent 194')) {
                  $msg .= 'Failed to attach file ' . $_FILES['mostrecentI94']['name'];
              }
                      //Attach the uploaded file
        if (!$mail->addAttachment($visa, 'Visa')) {
          $msg .= 'Failed to attach file ' . $_FILES['visa']['name'];
      }
        if (!$mail->send()) {
            $msg .= 'Mailer Error: ' . $mail->ErrorInfo;
        } else {
            $msg .= 'Thanks for submitting your message, One of our associate will call you shortly.';
           echo  $msg;
        }
    } else {
        $msg .= 'Failed to move file to ' . $drivingLIcence;
        echo $msg;
    }
}
?>