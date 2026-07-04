const loginForm = document.getElementById("loginForm");

// 👉 Set admin credentials
const ADMIN_EMAIL = "vkharinie@gmail.com";
const ADMIN_PASSWORD = "1c23";

if (loginForm) {
  loginForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const email = document.getElementById("loginEmail").value;
    const password = document.getElementById("loginPassword").value;

    if (!email || !password) {
      alert("Please fill all fields");
      return;
    }

    // 👉 Check if admin
    if (email === ADMIN_EMAIL && password === ADMIN_PASSWORD) {
      localStorage.setItem("isAdminLoggedIn", "true");

      alert("Admin Login successful");
      window.location.href = "dashboard.html";
    } else {
      alert("Access denied! Only admin can login.");
    }
  });
}