function initCaps(val) {
  return val.replace(/(^\w{1})|(\s+\w{1})/g, letter => letter.toUpperCase());
}
function onlyLowercase(val) {
  return val.replace(/\s/g, '').toLowerCase();
}
function onlyDigits(val) {
  return val.replace(/[^\d+ ]/g, '');;
}
function fillJobDetails(jobId, jobTitle, id, cCode, cName, company) {
  const displayEl = document.getElementById("jobDisplay");
  if (displayEl) {
    displayEl.textContent = `${jobId} | ${jobTitle}`;
  }
  const hiddenInput = document.getElementById("jobIdHidden");
  if (hiddenInput) {
    hiddenInput.value = id;
  }
  const cCodeInput = document.getElementById("cCode");
  if (cCodeInput) {
    cCodeInput.value = cCode;
  }
  const cNameInput = document.getElementById("cName");
  if (cNameInput) {
    cNameInput.value = cName;
  }
  const companyInput = document.getElementById("company");
  if (companyInput) {
    companyInput.value = company;
  }
  const bsModal = new bootstrap.Modal(document.getElementById('uploadResumeModal'));
  bsModal.show();
}
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("myForm");
  const modalEl = document.getElementById("uploadResumeModal");
  const bsModal = bootstrap.Modal.getInstance(modalEl) || new bootstrap.Modal(modalEl);

  const backBtn = document.getElementById("back-btn");
  const closeBtn = document.getElementById("close-btn");
  const successDiv = document.getElementById("jobThankYouMessage");

  const jobDisplay = document.getElementById("jobDisplay");
  const canNameInput = document.getElementById("canName");
  const mobInput = document.getElementById("mobNum");
  const emailInput = document.getElementById("email");
  const jdInput = document.getElementById("jobDesc");
  const resumeInput = document.getElementById('resume');

  const canNameError = document.getElementById("canNameError");
  const mobError = document.getElementById("mobError");
  const emailError = document.getElementById("emailError");
  const resumeError = document.getElementById("resumeError");

  canNameInput.addEventListener('input', () => {
    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    canNameInput.value = initCaps(canNameInput.value);
    clearError(canNameInput);
  });
  mobInput.addEventListener('input', () => {
    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    mobInput.value = onlyDigits(mobInput.value);
    clearError(mobInput);
  });
  emailInput.addEventListener('input', () => {
    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    emailInput.value = onlyLowercase(emailInput.value);
    clearError(emailInput);
  });
  resumeInput.addEventListener('input', () => {
    const formMessage = document.getElementById("formMessage");
    formMessage.textContent = "";
    clearError(resumeInput);
  });
  function clearError(input) {
    if (input === canNameInput) {
      canNameError.textContent = "";
      canNameInput.classList.remove("input-error");
    } else if (input === mobInput) {
      mobError.textContent = "";
      mobInput.classList.remove("input-error");
    } else if (input === emailInput) {
      emailError.textContent = "";
      emailInput.classList.remove("input-error");
    } else if (input === resumeInput) {
      resumeError.textContent = "";
      resumeInput.classList.remove("input-error");
    }
  }
  function validateForm() {
    let valid = true;
    clearError(canNameInput);
    clearError(mobInput);
    clearError(emailInput);
    const emailValid = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,5}$/;
    const phRegex = /^\d{10}$/;
    if (canNameInput.value === "") {
      canNameError.textContent = "Candidate Name is required.";
      canNameInput.classList.add("input-error");
      valid = false;
    }
    if (mobInput.value === "") {
      mobError.textContent = "Phone Number is required";
      mobInput.classList.add("input-error");
      valid = false;
    } else if (mobInput.value && !phRegex.test(mobInput.value)) {
      mobError.textContent = "Invalid Phone Number.";
      mobInput.classList.add("input-error");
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
    const resumeFile = resumeInput.files[0];
    if (!resumeFile) {
      // resumeError.textContent = "Please upload your resume.";
      resumeInput.classList.add("input-error");
      valid = false;
    } else {
      const maxSize = 2 * 1024 * 1024;
      if (resumeFile.size > maxSize) {
        resumeError.textContent = "File size must be under 2MB.";
        resumeInput.classList.add("input-error");
        valid = false;
      }
    }
    return valid;
  }
  form.addEventListener("submit", function (e) {
    e.preventDefault();
    if (validateForm()) {
      const canName = canNameInput.value.trim();
      const mobileNum = mobInput.value.trim();
      const mail = emailInput.value.trim();
      const jd = jdInput.value.trim();
      const jobD = jobDisplay?.textContent.split('|');
      const id = document.getElementById("jobIdHidden");
      const cCode = document.getElementById("cCode");
      const cName = document.getElementById("cName");
      const company = document.getElementById("company");
      const jobId = jobD?.length > 0 ? jobD[0] : '';
      const jobTitle = jobD?.length > 0 ? jobD[1] : '';
      const submitBtn = document.getElementById("submitBtn");
      const originalBtnHTML = submitBtn.innerHTML;
      submitBtn.disabled = true;
      submitBtn.innerHTML = `Submitting... <span><i class="fa-solid fa-spinner fa-spin"></i></span>`;
      const reqBody = {
        mailType: "Job Application",
        company: company.value,
        cName: cName.value,
        cCode: cCode.value,
        canName,
        mail,
        mobileNum,
        jobId, jobTitle, job: id.value,
        toMails: '',
        subject: `${jobId} : ${jobTitle} : ${canName}`,
        content: `<p>Please find the following <b>Job Application</b><br><br> 
                  Job ID: <b>${jobId}</b><br>
                  Job Title: <b>${jobTitle}</b><br>  
                  Candidate Name: <b>${canName}</b><br> 
                  Email ID: <b> ${mail}</b><br>
                  Phone Number: <b>${mobileNum}</b><br>
                  Message: <b> ${jd}</b><br><br
                  </p>`,
        appObj: {
          toEmail: mail,
          subject: `Teksolve IT - ${jobId}-${jobTitle}`,
          content: `<p>Hi ${canName}, <br><br>
                    We've received your application for the ${jobTitle} position and would like to thank you for your interest in career opportunities with Teksolve IT!<br><br>
                    Our Talent Acquisition team will carefully assess your qualifications for the role(s) you selected. If you are selected for further consideration, we will get in touch with you.<br><br>
                    Sincerely,<br>
                    Teksolve IT Solutions LLC<br><br>
                    Note: Please do not reply. This is an unmonitored inbox.
                    </p>`
        }
      };
      const now = new Date();
      const formatted = cCode.value + now.getFullYear().toString() +
        (now.getMonth() + 1).toString().padStart(2, '0') +
        now.getDate().toString().padStart(2, '0') +
        now.getHours().toString().padStart(2, '0') +
        now.getMinutes().toString().padStart(2, '0') +
        now.getSeconds().toString().padStart(2, '0');

      const formData = new FormData();

      const files = [resumeInput.files[0]]
      formData.append("mailData", JSON.stringify(reqBody));
      files.forEach(item => formData.append("files", item))
      fetch(`https://infapi.skillworksit.com/cwmsapi/cwms/v1/cmp-job/apply/mail/${formatted}`, {
        method: 'POST',
        body: formData
      }).then(res => res.json()).then(resObj => {
        const rdmsg = resObj?.resData?.message
        const msg = rdmsg?.aPhone ? 'You have already applied with this Phone Number' : rdmsg?.aEmail ? 'You have already applied with this Email' : '';
        if (resObj.status == '200') {
          form.style.display = "none";
          const succDiv = document.getElementById("jobThankYouMessage");
          succDiv.style.display = "block";
          const backBtn = document.getElementById("back-btn");
          backBtn.style.display = "block";
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
          form.reset();
        } else if (resObj.status === '103') {
          const errorDiv = document.getElementById("formMessage");
          errorDiv.textContent = msg;
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        } else {
          const errorDiv = document.getElementById("formMessage");
          errorDiv.textContent = "Job application submission failed. Please try again.";
          errorDiv.style.color = "red";
          errorDiv.style.textAlign = 'center';
          submitBtn.disabled = false;
          submitBtn.innerHTML = originalBtnHTML;
        }
      }).catch(error => {
        const errorDiv = document.getElementById("formMessage");
        errorDiv.textContent = "Job application submission failed. Please try again.";
        errorDiv.style.color = "red";
        errorDiv.style.textAlign = 'center';
        submitBtn.disabled = false;
        submitBtn.innerHTML = originalBtnHTML;
        submitBtn.textContent = "Submit";
      });
    }
  })
  function clearAllErrors() {
    document.getElementById("formMessage").textContent = "";
    document.getElementById("formMessage").style.color = "";
    document.getElementById("formMessage").style.textAlign = "";

    const errorFields = document.querySelectorAll(".error");
    errorFields.forEach(el => el.textContent = "");

    const inputErrorFields = document.querySelectorAll(".input-error");
    inputErrorFields.forEach(el => el.classList.remove("input-error"));
  }
  closeBtn.addEventListener("click", function (e) {
    clearAllErrors();
    form.reset();
    bsModal.hide();
  });
  backBtn.addEventListener("click", function () {
    clearAllErrors();
    const bsModal = bootstrap.Modal.getInstance(document.getElementById("uploadResumeModal"));
    bsModal.hide();
    form.style.display = "block";
    form.reset();
    successDiv.style.display = "none";
    backBtn.style.display = "none";
  });
})
document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("accordionFlushExample");
  // --- Fetch CURRENT JOBS ---
  fetch("https://infapi.skillworksit.com/cwmsapi/cwms/v1/companies/jobs/active/list")
    .then((res) => res.json())
    .then((resObj) => {
      const jobs = resObj?.resData?.result;
      if (!Array.isArray(jobs)) return;
      jobs.forEach((job, index) => {
        const collapseId = `flush-collapse-current-${index}`;
        const headerId = `flush-heading-current-${index}`;
        const jpDate = new Date(job.jpDtStr).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" });
        const jeDate = new Date(job.jeDtStr).toLocaleDateString("en-US", { month: "2-digit", day: "2-digit", year: "numeric" });
        const jobHTML = `
          <div class="accordion-item">
            <h2 class="accordion-header" id="${headerId}">
              <button class="accordion-button ${index !== 0 ? 'collapsed' : ''}" type="button"
                data-bs-toggle="collapse"
                data-bs-target="#${collapseId}" aria-expanded="${index === 0}" aria-controls="${collapseId}">
                Job ID ${job.jobID} - ${job.jTitle}
              </button>
            </h2>
            <div id="${collapseId}" class="accordion-collapse collapse ${index === 0 ? 'show' : ''}"
              aria-labelledby="${headerId}" data-bs-parent="#accordionFlushExample">
              <div class="accordion-body body2">
                <div class="table-responsive">
                  <table class="table table-bordered table-striped table-hover">
                    <thead>
                      <tr><td><strong>Job ID</strong></td><td>${job.jobID}</td></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Total Experience</strong></td><td>${job.jExp}</td></tr>
                      <tr><td><strong>No of Openings</strong></td><td>${job.jPstns}</td></tr>
                      <tr><td><strong>Location</strong></td><td>${job.jLoc}</td></tr>
                      <tr><td><strong>Job Post Date</strong></td><td>${jpDate}</td></tr>
                      <tr><td><strong>Job Expiry Date</strong></td><td>${jeDate || "N/A"}</td></tr>
                      <tr><td><strong>Company</strong></td><td>${job.jCompany}</td></tr>
                      <tr><td><strong>Work Location</strong></td><td>${job.jwLoc}</td></tr>
                      <tr><td><strong>Job Description</strong></td><td>${job.jDesc}</td></tr>
                      <tr>
                        <td></td>
                        <td>
                          <button class="header-btn1"
                            onclick="fillJobDetails('${job.jobID}', '${job.jTitle}', '${job._id}', '${job.cCode}', '${job.cName}', '${job.company}')">Apply Now</button>
                        </td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div class="space24"></div>
        `;
        container.insertAdjacentHTML("beforeend", jobHTML);
      });
    })
    .catch((err) => {
      console.error("Error fetching current jobs:", err);
    });
  if (location.pathname.includes("careers")) {
    fetch("https://infapi.skillworksit.com/cwmsapi/cwms/v1/companies/jobs/closed/list", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ page: 1, limit: 25 }),
    })
      .then((res) => res.json())
      .then((resObj) => {
        const jobs = resObj?.resData?.result?.list;
        if (!Array.isArray(jobs) || jobs.length === 0) return;
        const expiredHeading = document.createElement("div");
        expiredHeading.className = "heading3 text-center mt-5";
        expiredHeading.innerHTML = "<h3>Expired Jobs</h3>";
        container.appendChild(expiredHeading);
        jobs.forEach((job, index) => {
          const collapseId = `flush-collapse-expired-${index}`;
          const headerId = `flush-heading-expired-${index}`;
          const jobHTML = `
          <div class="accordion-item">
            <h2 class="accordion-header" id="${headerId}">
              <button class="accordion-button collapsed" type="button"
                data-bs-toggle="collapse"
                data-bs-target="#${collapseId}" aria-expanded="false" aria-controls="${collapseId}">
                Job ID ${job.jobID} - ${job.jTitle}
              </button>
            </h2>
            <div id="${collapseId}" class="accordion-collapse collapse"
              aria-labelledby="${headerId}" data-bs-parent="#accordionFlushExample">
              <div class="accordion-body body2">
                <div class="table-responsive">
                  <table class="table table-bordered table-striped table-hover">
                    <thead>
                      <tr><td><strong>Job ID</strong></td><td>${job.jobID}</td></tr>
                    </thead>
                    <tbody>
                      <tr><td><strong>Total Experience</strong></td><td>${job.jExp}</td></tr>
                      <tr><td><strong>No of Openings</strong></td><td>${job.jPstns}</td></tr>
                      <tr><td><strong>Location</strong></td><td>${job.jLoc}</td></tr>
                      <tr><td><strong>Job Post Date</strong></td><td>${job.jpDtStr}</td></tr>
                      <tr><td><strong>Job Expiry Date</strong></td><td>${job.jeDtStr || "N/A"}</td></tr>
                      <tr><td><strong>Company</strong></td><td>${job.jCompany}</td></tr>
                      <tr><td><strong>Work Location</strong></td><td>${job.jwLoc}</td></tr>
                      <tr><td><strong>Job Description</strong></td><td>${job.jDesc}</td></tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
          <div class="space24"></div>
        `;
          container.insertAdjacentHTML("beforeend", jobHTML);
        });
      })
      .catch((err) => {
        console.error("Error fetching expired jobs:", err);
      });
  }
});