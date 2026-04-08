document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("frmContact");
  const backBtn = document.getElementById("back-btn");
  const successDiv = document.getElementById("joinThankYouMessage");
  const allInputs = form.querySelectorAll("input");
  allInputs.forEach(input => {
    const eventType = input.type === "file" ? "change" : "input";
    input.addEventListener(eventType, () => {
      const error = input.parentElement.querySelector(".error-msg");
      const errorDiv = document.getElementById("formMessage");
      errorDiv.textContent = ""
      errorDiv.style.display = 'none';
      if (error) error.remove();
    });
  });
  function onlyLowercase(val) {
    return val.replace(/\s/g, '').toLowerCase();
  }
  function toInitCaps(str) {
    return str.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
  }
  function onlyDigits(val) {
    return val.replace(/[^\d+ ]/g, '');;
  }
  const initCapsFields = ["fullname", "technology", "visaStatus", "currentLocation", "university", "realtimeExperiencewithanyTechnology", "preferredTechnology"];
  initCapsFields.forEach(id => {
    const input = form[id];
    if (input) {
      input.addEventListener("input", () => {
        input.value = toInitCaps(input.value);
      });
    }
  });
  form.email.addEventListener('input', () => {
    form.email.value = onlyLowercase(form.email.value);
  });
  form.contactNumber.addEventListener("input", () => {
    form.contactNumber.value = onlyDigits(form.contactNumber.value);
  });
  form.addEventListener("submit", function (e) {
    const errorDiv = document.getElementById("formMessage");
    errorDiv.textContent = "";
    errorDiv.style.display = "none"
    e.preventDefault();
    let hasError = false;

    form.querySelectorAll(".error-msg").forEach(el => el.remove());

    function showError(input, message) {
      const error = document.createElement("div");
      error.className = "error-msg text-danger mt-1";
      error.textContent = message;
      input.parentElement.appendChild(error);
      hasError = true;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (form.fullname.value.trim() === "") showError(form.fullname, "Full Name is required.");
    if (form.email.value.trim() === "") showError(form.email, "Email is required.");
    else if (!emailPattern.test(form.email.value.trim())) showError(form.email, "Enter a valid email.");
    if (form.contactNumber.value.trim() === "") showError(form.contactNumber, "Contact Number is required.");

    const requiredFields = ["technology", "visaStatus", "currentLocation", "university", "realtimeExperiencewithanyTechnology", "preferredTechnology", "dateOfBirth", "graduatedMonthYear", "optStartdate"];

    requiredFields.forEach(id => {
      const input = form[id];
      if (input && input.value.trim() === "") {
        const label = input.getAttribute("placeholder") || input.previousElementSibling?.innerText || id;
        showError(input, `${label} is required.`);
      }
    });
    function validateFile(type, input, allowedTypes = []) {
      const maxTotalSizeMB = 5;
      const maxTotalSizeBytes = maxTotalSizeMB * 1024 * 1024;
      const files = [
        form.drivinglicense.files[0],
        form.mostrecentI94.files[0],
        form.visa.files[0]
      ];
      const totalSize = files.reduce((acc, file) => acc + (file ? file.size : 0), 0);

      if (!input.files || input.files.length === 0) {
        showError(input, `${type} is required.`);
      } else {
        const file = input.files[0];
        const ext = file.name.split('.').pop().toLowerCase();
        if (!allowedTypes.includes(ext)) {
          showError(input, `Invalid file type. Allowed: ${allowedTypes.join(", ")}`);
        } else {
          if (totalSize > maxTotalSizeBytes) {
            const errorDiv = document.getElementById("formMessage");
            errorDiv.textContent = `Total size of all files should not exceed ${maxTotalSizeMB} MB.`;
            errorDiv.style.color = "red";
            errorDiv.style.textAlign = 'center';
            errorDiv.style.display = 'block';
            hasError = true;
          }
        }
      }
    }
    validateFile('Driving License or State ID', form.drivinglicense, ["jpg", "jpeg", "png", "pdf"]);
    validateFile('Most recent I94', form.mostrecentI94, ["pdf"]);
    validateFile('Visa Copy', form.visa, ["jpg", "jpeg", "png", "pdf"]);
    if (!hasError) {
      const formData = new FormData();
      const name = form.fullname.value.trim();
      const technology = form.technology.value.trim();
      const visaStatus = form.visaStatus.value.trim();
      const currentLocation = form.currentLocation.value.trim();
      const university = form.university.value.trim();
      const realTimeExp = form.realtimeExperiencewithanyTechnology.value.trim();
      const preferredTech = form.preferredTechnology.value.trim();
      const mail = form.email.value.trim();
      const phone = form.contactNumber.value.trim();
      const dob = form.dateOfBirth.value.trim();
      const gradDate = form.graduatedMonthYear.value.trim();
      const optStart = form.optStartdate.value.trim();

      const dobFormatted = dob ? new Date(dob).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : "";
      const gradFormatted = gradDate ? new Date(gradDate).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : "";
      const optFormatted = optStart ? new Date(optStart).toLocaleDateString('en-US', { month: 'short', day: '2-digit', year: 'numeric' }) : "";

      const submitBtn = document.getElementById("submitBtn");
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Submitting... <span><i class="fa-solid fa-spinner fa-spin"></i></span>`;
      const reqBody = {
        mailType: "Join Us Info",
        company: "Teksolve IT Solutions",
        cCode: "TSITS",
        name,
        mail,
        mobileNum: phone,
        subject: "Teksolve Web - Join Us Info",
        content: `<p>Please find the following <b>Join Us Info</b><br><br> 
                  Name: <b>${name}</b><br> 
                  Email: <b>${mail}</b><br> 
                  Phone No: <b>${phone}</b><br>
                  Visa Status: <b> ${visaStatus}</b><br>
                  OPT Start Date: <b> ${optFormatted}</b><br><br>
                  Technology: <b> ${technology}</b><br>
                  Real-Time Exp Tech: <b> ${realTimeExp}</b><br>
                  Preferred Tech: <b> ${preferredTech}</b><br>
                  Current Location: <b> ${currentLocation}</b><br>
                  DoB: <b> ${dobFormatted}</b><br>
                  University: <b> ${university}</b><br>
                  Graduated: <b> ${gradFormatted}</b><br>
                  </p>`
      };
      const now = new Date();
      const formatted = now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, '0') +
        now.getDate().toString().padStart(2, '0') +
        now.getHours().toString().padStart(2, '0') +
        now.getMinutes().toString().padStart(2, '0') +
        now.getSeconds().toString().padStart(2, '0');

      const files = [form.drivinglicense.files[0], form.mostrecentI94.files[0], form.visa.files[0]]
      formData.append("mailData", JSON.stringify(reqBody));
      files.forEach(item => formData.append("files", item))
      fetch(`https://mailapi.skillworksit.com/psend/cust/send/attach/mail/${formatted}`, {
        method: 'POST',
        body: formData
      }).then(resObj => {
        if (resObj.status == '200') {
          form.style.display = "none";
          const successDiv = document.getElementById("joinThankYouMessage");
          successDiv.style.display = "block";
          const backBtn = document.getElementById("back-btn");
          backBtn.style.display = "block";
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          // form.reset();
        } else {
          const errorDiv = document.getElementById("formMessage");
          errorDiv.textContent = "Failed to send mail. Please try again.";
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
          console.error("Error:", error);
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          // form.reset();
        }
      }).catch(error => {
        const errorDiv = document.getElementById("formMessage");
        errorDiv.textContent = "Join Us form submission failed. Please try again.";
        errorDiv.style.color = "red";
        errorDiv.style.textAlign = 'center';
        console.error("Error:", error);
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        // submitBtn.textContent = "Submit";
      });
    }
  });
  backBtn.addEventListener("click", function () {
    form.style.display = "block";
    successDiv.style.display = "none";
    backBtn.style.display = "none";
    form.reset();
  });
});