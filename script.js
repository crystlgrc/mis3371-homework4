function updateSliderValue(value) {
  document.getElementById("sliderValue").textContent = value;
}

function showError(id, message) {
  document.getElementById(id).textContent = message;
}

function clearError(id) {
  document.getElementById(id).textContent = "";
}

function showSubmitButton() {
  document.getElementById("submitBtn").style.display = "inline-block";
}

function hideSubmitButton() {
  document.getElementById("submitBtn").style.display = "none";
}

async function loadStates() {
  try {
    const response = await fetch("states.html");
    const data = await response.text();
    document.getElementById("state").innerHTML = data;
  } catch (error) {
    document.getElementById("state").innerHTML = "<option value=''>State list unavailable</option>";
  }
}

function setCookie(name, value, hours) {
  var d = new Date();
  d.setTime(d.getTime() + (hours * 60 * 60 * 1000));
  document.cookie = name + "=" + value + ";expires=" + d.toUTCString() + ";path=/";
}

function getCookie(name) {
  var cname = name + "=";
  var decodedCookie = decodeURIComponent(document.cookie);
  var ca = decodedCookie.split(";");

  for (var i = 0; i < ca.length; i++) {
    var c = ca[i].trim();
    if (c.indexOf(cname) === 0) {
      return c.substring(cname.length, c.length);
    }
  }
  return "";
}

function checkCookie() {
  var fname = getCookie("firstName");

  if (fname !== "") {
    document.getElementById("welcomeMessage").innerHTML = "Welcome back, " + fname;
    document.getElementById("fname").value = fname;
    document.getElementById("notUserBox").innerHTML =
      '<label><input type="checkbox" onclick="newUser()"> Not ' + fname + '? Click here to start as a new user.</label>';
  } else {
    document.getElementById("welcomeMessage").innerHTML = "Welcome New User";
  }
}

function newUser() {
  document.cookie = "firstName=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
  localStorage.clear();
  document.getElementById("registration").reset();
  document.getElementById("welcomeMessage").innerHTML = "Welcome New User";
  document.getElementById("notUserBox").innerHTML = "";
  clearFormMessages();
}

function saveRememberedUser() {
  var remember = document.getElementById("rememberMe").checked;
  var fname = document.getElementById("fname").value.trim();

  if (remember && fname !== "") {
    setCookie("firstName", fname, 48);
    saveLocalStorage();
  } else {
    document.cookie = "firstName=; expires=Thu, 01 Jan 1970 00:00:00 UTC; path=/;";
    localStorage.clear();
  }
}

function saveLocalStorage() {
  if (!document.getElementById("rememberMe").checked) return;

  var fields = ["userid", "fname", "mi", "lname", "dob", "addr1", "addr2", "city", "state", "zip", "email", "phone", "symptoms", "health"];

  for (var i = 0; i < fields.length; i++) {
    var field = document.getElementById(fields[i]);
    if (field) {
      localStorage.setItem(fields[i], field.value);
    }
  }

  localStorage.setItem("hx1", document.getElementById("hx1").checked);
  localStorage.setItem("hx2", document.getElementById("hx2").checked);
  localStorage.setItem("hx3", document.getElementById("hx3").checked);
  localStorage.setItem("hx4", document.getElementById("hx4").checked);
  localStorage.setItem("hx5", document.getElementById("hx5").checked);
}

function loadLocalStorage() {
  if (getCookie("firstName") === "") return;

  var fields = ["userid", "fname", "mi", "lname", "dob", "addr1", "addr2", "city", "zip", "email", "phone", "symptoms", "health"];

  for (var i = 0; i < fields.length; i++) {
    var saved = localStorage.getItem(fields[i]);
    var field = document.getElementById(fields[i]);
    if (saved !== null && field) {
      field.value = saved;
    }
  }

  setTimeout(function() {
    var savedState = localStorage.getItem("state");
    if (savedState !== null && document.getElementById("state")) {
      document.getElementById("state").value = savedState;
    }
  }, 500);

  ["hx1", "hx2", "hx3", "hx4", "hx5"].forEach(function(id) {
    var saved = localStorage.getItem(id);
    if (saved !== null) {
      document.getElementById(id).checked = saved === "true";
    }
  });

  updateSliderValue(document.getElementById("health").value);
}

function formatSSN() {
  var field = document.getElementById("ssn");
  var numbersOnly = field.value.replace(/\D/g, "");

  if (numbersOnly.length > 9) numbersOnly = numbersOnly.substring(0, 9);

  if (numbersOnly.length > 5) {
    field.value = numbersOnly.substring(0, 3) + "-" + numbersOnly.substring(3, 5) + "-" + numbersOnly.substring(5);
  } else if (numbersOnly.length > 3) {
    field.value = numbersOnly.substring(0, 3) + "-" + numbersOnly.substring(3);
  } else {
    field.value = numbersOnly;
  }
}

function validateFirstName() {
  var value = document.getElementById("fname").value.trim();
  var regex = /^[A-Za-z'-]{1,30}$/;

  if (!regex.test(value)) {
    showError("fname-error", "Enter a valid first name.");
    return false;
  }

  clearError("fname-error");
  return true;
}

function validateMI() {
  var value = document.getElementById("mi").value.trim();
  var regex = /^[A-Za-z]?$/;

  if (!regex.test(value)) {
    showError("mi-error", "One letter only or leave blank.");
    return false;
  }

  clearError("mi-error");
  return true;
}

function validateLastName() {
  var value = document.getElementById("lname").value.trim();
  var regex = /^[A-Za-z'-]{1,30}$/;

  if (!regex.test(value)) {
    showError("lname-error", "Enter a valid last name.");
    return false;
  }

  clearError("lname-error");
  return true;
}

function validateDOB() {
  var value = document.getElementById("dob").value;

  if (value === "") {
    showError("dob-error", "Date of birth is required.");
    return false;
  }

  var dob = new Date(value);
  var today = new Date();
  var oldest = new Date();
  oldest.setFullYear(today.getFullYear() - 120);

  if (dob > today) {
    showError("dob-error", "Cannot be in the future.");
    return false;
  }

  if (dob < oldest) {
    showError("dob-error", "Too far in the past.");
    return false;
  }

  clearError("dob-error");
  return true;
}

function validateSSN() {
  var value = document.getElementById("ssn").value.trim();
  var regex = /^\d{3}-\d{2}-\d{4}$/;

  if (!regex.test(value)) {
    showError("ssn-error", "Use 9 digits in SSN format.");
    return false;
  }

  clearError("ssn-error");
  return true;
}

function validateAddress1() {
  var value = document.getElementById("addr1").value.trim();

  if (value.length < 2 || value.length > 30) {
    showError("addr1-error", "2 to 30 characters required.");
    return false;
  }

  clearError("addr1-error");
  return true;
}

function validateAddress2() {
  var value = document.getElementById("addr2").value.trim();

  if (value !== "" && (value.length < 2 || value.length > 30)) {
    showError("addr2-error", "2 to 30 characters if used.");
    return false;
  }

  clearError("addr2-error");
  return true;
}

function validateCity() {
  var value = document.getElementById("city").value.trim();

  if (value.length < 2 || value.length > 30) {
    showError("city-error", "2 to 30 characters required.");
    return false;
  }

  clearError("city-error");
  return true;
}

function validateState() {
  var value = document.getElementById("state").value;

  if (value === "") {
    showError("state-error", "Select a state.");
    return false;
  }

  clearError("state-error");
  return true;
}

function validateZip() {
  var zipField = document.getElementById("zip");
  zipField.value = zipField.value.replace(/\D/g, "");
  var value = zipField.value.trim();

  if (!/^\d{5}$/.test(value)) {
    showError("zip-error", "Enter 5 digits only.");
    return false;
  }

  clearError("zip-error");
  return true;
}

function validateEmail() {
  var field = document.getElementById("email");
  field.value = field.value.toLowerCase();
  var value = field.value.trim();

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) {
    showError("email-error", "Invalid email format.");
    return false;
  }

  clearError("email-error");
  return true;
}

function validatePhone() {
  var value = document.getElementById("phone").value.trim();

  if (!/^\d{3}-\d{3}-\d{4}$/.test(value)) {
    showError("phone-error", "Use 000-000-0000 format.");
    return false;
  }

  clearError("phone-error");
  return true;
}

function validateTextArea() {
  var value = document.getElementById("symptoms").value;

  if (value.includes("<") || value.includes(">")) {
    showError("symptoms-error", "Do not use HTML-style characters.");
    return false;
  }

  clearError("symptoms-error");
  return true;
}

function validateUserID() {
  var field = document.getElementById("userid");
  field.value = field.value.toLowerCase();
  var value = field.value.trim();

  if (!/^[a-z][a-z0-9_-]{4,19}$/.test(value)) {
    showError("userid-error", "5 to 20 characters, start with a letter, no spaces.");
    return false;
  }

  clearError("userid-error");
  return true;
}

function validatePassword() {
  var password = document.getElementById("passid").value;
  var userid = document.getElementById("userid").value.toLowerCase();

  if (password.length < 8) {
    showError("passid-error", "Must be at least 8 characters.");
    return false;
  }

  if (!/[A-Z]/.test(password)) {
    showError("passid-error", "Must include uppercase.");
    return false;
  }

  if (!/[a-z]/.test(password)) {
    showError("passid-error", "Must include lowercase.");
    return false;
  }

  if (!/[0-9]/.test(password)) {
    showError("passid-error", "Must include number.");
    return false;
  }

  if (userid !== "" && password.toLowerCase() === userid) {
    showError("passid-error", "Password cannot equal user ID.");
    return false;
  }

  clearError("passid-error");
  return true;
}

function validatePasswordMatch() {
  var p1 = document.getElementById("passid").value;
  var p2 = document.getElementById("passid2").value;

  if (p2 === "" || p1 !== p2) {
    showError("passid2-error", "Passwords do not match.");
    return false;
  }

  clearError("passid2-error");
  return true;
}

function runValidation() {
  var formHasError = false;

  if (!validateUserID()) formHasError = true;
  if (!validatePassword()) formHasError = true;
  if (!validatePasswordMatch()) formHasError = true;
  if (!validateFirstName()) formHasError = true;
  if (!validateMI()) formHasError = true;
  if (!validateLastName()) formHasError = true;
  if (!validateDOB()) formHasError = true;
  if (!validateSSN()) formHasError = true;
  if (!validateAddress1()) formHasError = true;
  if (!validateAddress2()) formHasError = true;
  if (!validateCity()) formHasError = true;
  if (!validateState()) formHasError = true;
  if (!validateZip()) formHasError = true;
  if (!validateEmail()) formHasError = true;
  if (!validatePhone()) formHasError = true;
  if (!validateTextArea()) formHasError = true;

  if (formHasError) {
    hideSubmitButton();
    alert("Please fix the errors before submitting.");
    return false;
  }

  saveRememberedUser();
  showSubmitButton();
  alert("Validation passed. You may now submit the form.");
  return true;
}

function clearFormMessages() {
  var errors = document.getElementsByClassName("error");

  for (var i = 0; i < errors.length; i++) {
    errors[i].textContent = "";
  }

  document.getElementById("sliderValue").textContent = "5";
  hideSubmitButton();
}

function finalSubmitCheck() {
  var formHasError = false;

  if (!validateUserID()) formHasError = true;
  if (!validatePassword()) formHasError = true;
  if (!validatePasswordMatch()) formHasError = true;
  if (!validateFirstName()) formHasError = true;
  if (!validateMI()) formHasError = true;
  if (!validateLastName()) formHasError = true;
  if (!validateDOB()) formHasError = true;
  if (!validateSSN()) formHasError = true;
  if (!validateAddress1()) formHasError = true;
  if (!validateAddress2()) formHasError = true;
  if (!validateCity()) formHasError = true;
  if (!validateState()) formHasError = true;
  if (!validateZip()) formHasError = true;
  if (!validateEmail()) formHasError = true;
  if (!validatePhone()) formHasError = true;
  if (!validateTextArea()) formHasError = true;

  if (formHasError) {
    hideSubmitButton();
    alert("Please correct the errors before submitting.");
    return false;
  }

  saveRememberedUser();
  return true;
}