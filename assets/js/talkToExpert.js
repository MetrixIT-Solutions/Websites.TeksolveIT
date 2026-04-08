function initCaps(val) {
  return val.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
}
function onlyLowercase(val) {
  return val.replace(/\s/g, '').toLowerCase();
}
function onlyDigits(val) {
  return val.replace(/[^\d+ ]/g, '');;
}
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");
  const backBtn = document.getElementById("back-btn");
  const successDiv = document.getElementById("thankYouMessage");

  const fNameInput = document.getElementById("fName");
  const lNameInput = document.getElementById("lName");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("mobNum");
  const industryInput = document.getElementById("industry");
  const msgInput = document.getElementById("msg");

  const fNameError = document.getElementById("fNameError");
  const lNameError = document.getElementById("lNameError");
  const emailError = document.getElementById("emailError");
  const phoneError = document.getElementById("phoneError");
  const industryError = document.getElementById("industryError");
  const msgError = document.getElementById("msgError");

  fNameInput.addEventListener('input', () => {
    fNameInput.value = initCaps(fNameInput.value);
    clearError(fNameInput);
  });
  lNameInput.addEventListener('input', () => {
    lNameInput.value = initCaps(lNameInput.value);
    clearError(lNameInput);
  });
  emailInput.addEventListener('input', () => {
    emailInput.value = onlyLowercase(emailInput.value);
    clearError(emailInput);
  });
  phoneInput.addEventListener('input', () => {
    phoneInput.value = onlyDigits(phoneInput.value);
    clearError(phoneInput);
  });
  msgInput.addEventListener('input', () => {
    clearError(msgInput);
  });
  $('select').niceSelect(); // INIT nice-select first

  // After rendering is done, then attach listeners to .option
  setTimeout(() => {
    document.querySelectorAll('.nice-select .option').forEach(option => {
      option.addEventListener('click', () => {
        clearError(industryInput);
      });
    });
  }, 0);
  function clearError(input) {
    if (input === fNameInput) {
      fNameError.textContent = "";
      fNameInput.classList.remove("input-error");
    } if (input === lNameInput) {
      lNameError.textContent = "";
      lNameInput.classList.remove("input-error");
    } else if (input === emailInput) {
      emailError.textContent = "";
      emailInput.classList.remove("input-error");
    } else if (input === phoneInput) {
      phoneError.textContent = "";
      phoneInput.classList.remove("input-error");
    } else if (input === industryInput) {
      industryError.textContent = "";
      industryInput.classList.remove("input-error");
      const niceSelect = document.querySelector('.nice-select');
      if (niceSelect) {
        niceSelect.classList.remove("input-error");
      }
    } else if (input === msgInput) {
      msgError.textContent = "";
      msgInput.classList.remove("input-error");
    }
  }
  function validateForm() {
    let valid = true;
    clearError(fNameInput);
    clearError(lNameInput);
    clearError(emailInput);
    clearError(phoneInput);
    clearError(industryInput);
    clearError(msgInput);

    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;
    const phRegex = /^\d{10}$/;
    if (fNameInput.value === "") {
      fNameError.textContent = "First Name is required.";
      fNameInput.classList.add("input-error");
      valid = false;
    }
    if (lNameInput.value === "") {
      lNameError.textContent = "Last Name is required.";
      lNameInput.classList.add("input-error");
      valid = false;
    }
    if (emailInput.value === "") {
      emailError.textContent = "Email is required.";
      emailInput.classList.add("input-error");
      valid = false;
    } else if (!emailValid.test(emailInput.value)) {
      emailError.textContent = "Enter a valid email address.";
      emailInput.classList.add("input-error");
      valid = false;
    }
    if (phoneInput.value === "") {
      phoneError.textContent = "Phone Number is required";
      phoneInput.classList.add("input-error");
      valid = false;
    } else if (phoneInput.value && !phRegex.test(phoneInput.value)) {
      phoneError.textContent = "Invalid Phone Number.";
      phoneInput.classList.add("input-error");
      valid = false;
    }
    if (industryInput.value === "") {
      industryError.textContent = "Select your industry.";
      industryInput.classList.add("input-error");
      const niceSelect = document.querySelector('.nice-select');
      if (niceSelect) {
        niceSelect.classList.add("input-error");
      } valid = false;
    }
    if (msgInput.value === "") {
      msgError.textContent = "Message is required.";
      msgInput.classList.add("input-error");
      valid = false;
    }
    return valid;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) {
      const fName = fNameInput.value.trim();
      const lName = lNameInput.value.trim();
      const mail = emailInput.value.trim();
      const mobileNum = phoneInput.value.trim();
      const industry = industryInput.value.trim();
      const message = msgInput.value.trim();
      const name = fName + ' ' + lName
      const submitBtn = document.getElementById("submitBtn");
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Sending... <span><i class="fa-solid fa-spinner fa-spin"></i></span>`;
      const reqBody = {
        mailType: "Talk To Our Experts",
        company: "Teksolve IT Solutions",
        cCode: "TSITS",
        industry,
        name,
        mail,
        mobileNum,
        subject: `Talk To Our Experts - ${fName}`,
        message,
        content: `<p>Please find the following <b>Talk To Our Experts Info</b><br><br> 
                  Name: <b>${name}</b><br> 
                  Email: <b>${mail}</b><br> 
                  Phone: <b>${mobileNum}</b><br>
                  Industry: <b>${industry}</b><br><br> 
                  <b>Message:</b> ${message}<br></p>`
      };
      fetch("https://mailapi.skillworksit.com/psend/cust/send/mail", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(reqBody),
      }).then(resObj => {        
        if (resObj.status == '200') {
          form.style.display = "none";
          const succDiv = document.getElementById("thankYouMessage");
          succDiv.style.display = "block";
          const backBtn = document.getElementById("back-btn");
          backBtn.style.display = "block";
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        } else {
          const errorDiv = document.getElementById("formMessage");
          errorDiv.textContent = "Something went wrong. Please try again.";
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }).catch(error => {
        const errorDiv = document.getElementById("formMessage");
        errorDiv.textContent = "Something went wrong. Please try again.";
        errorDiv.style.color = "red";
        errorDiv.style.textAlign = 'center';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.textContent = "Send";
      });
    }
  })
  backBtn.addEventListener("click", function () {
    form.style.display = "block";
    successDiv.style.display = "none";
    backBtn.style.display = "none";
    form.reset();
  });
})