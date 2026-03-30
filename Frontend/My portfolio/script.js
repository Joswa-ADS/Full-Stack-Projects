/* =========================================================
   ADMIN LOGIN CONTROL
   ========================================================= */

const ADMIN_USERNAME = "Joswasriram";
const ADMIN_PASSWORD = "pablo";

// Admin login section control
let control_of_adminlogin_section = document.getElementById("admin-login");

// Show admin login section
function show_admin_login() {
  control_of_adminlogin_section.style.display = "block";
}

// Admin login form submit
let control_of_admin_form = document.getElementById("admin-form");

control_of_admin_form.addEventListener("submit", function (e) {
  e.preventDefault();

  let username = document.getElementById("input_user").value.trim();
  let password = document.getElementById("input_pass").value.trim();

  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    alert("Login successful!");

    control_of_adminlogin_section.style.display = "none";
    document.getElementById("user-responses").style.display = "block";

    fetchUserResponses();
  } else {
    alert("Access Denied!");
  }
});

/* =========================================================
   USER RESPONSE STORAGE (CONTACT FORM)
   ========================================================= */

let control_of_contactme_form = document.getElementById("contact-form");

control_of_contactme_form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = document.getElementById("input_name").value.trim();
  let email = document.getElementById("input_email").value.trim();
  let message = document.getElementById("input_msg").value.trim();
  let date = new Date().toLocaleString();

  let response = { name, email, message, date };

  let database_list = JSON.parse(localStorage.getItem("tempDB")) || [];
  database_list.push(response);

  localStorage.setItem("tempDB", JSON.stringify(database_list));

  this.reset();
  document.getElementById("confirm-response").style.color = "green";
  document.getElementById("confirm-response").innerText =
    "Thank you for your message, will get back to you soon!";
});

/* =========================================================
   FETCH USER RESPONSES (ADMIN ONLY)
   ========================================================= */

function fetchUserResponses() {
  let control_of_userResponses = document.getElementById("user-messages");
  control_of_userResponses.innerHTML = "";

  let database_list = JSON.parse(localStorage.getItem("tempDB")) || [];

  database_list.forEach((response, index) => {
    let div = document.createElement("div");

    div.innerHTML = `
      <p><b>Name:</b> ${response.name}</p>
      <p><b>Email:</b> ${response.email}</p>
      <p><b>Message:</b> ${response.message}</p>
      <p><b>Date:</b> ${response.date}</p>
      <hr>
    `;

    control_of_userResponses.appendChild(div);
  });
}

/* =========================================================
   TOGGLE THEME (ORIGINAL + ICON CHANGE ADDED)
   ========================================================= */

let control_of_toggleTheme = document.getElementById("toggle-theme");

/* ORIGINAL FUNCTIONALITY — NOT REMOVED */
control_of_toggleTheme.addEventListener("click", function () {
  document.body.classList.toggle("dark-theme");
  updateThemeIcon(); // ✅ ADDED
});

/* ================= ICON CHANGE ONLY (ADDED) ================= */

function updateThemeIcon() {
  if (document.body.classList.contains("dark-theme")) {
    control_of_toggleTheme.innerText = "☀️";
  } else {
    control_of_toggleTheme.innerText = "🌙";
  }
}

/* Set correct icon on page load */
updateThemeIcon();
