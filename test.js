<!DOCTYPE html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>J&T Express</title>
<style>
:root {
  --primary: #7e0404;
  --primary-dark: #6e0303;
  --white: #fff;
  --black: #000;
}

/* ===== RESET ===== */
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
  font-family: Arial;
}

/* ===== NAVBAR ===== */
.navbar {
  position: sticky;
  top: 0;
  z-index: 9999;
  background: var(--primary);
  padding: 12px 40px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  transition: 0.3s ease;
}

/* Khi cuộn ↓ */
.navbar.sticky-active {
  background-color: var(--primary-dark);
  box-shadow: 0 3px 10px rgba(0,0,0,0.25);
}

/* LOGO */
.logo {
  font-size: 25px;
  font-weight: bold;
  color: var(--white);
}

/* Desktop menu */
.nav-links {
  display: flex;
  gap: 25px;
}

.nav-links a {
  color: var(--white);
  text-decoration: none;
  font-size: 18px;
}

/* ===== MOBILE MENU SLIDE ===== */
.menu-toggle {
  display: none;
  font-size: 30px;
  color: var(--white);
  cursor: pointer;
}

/* Menu mobile */
#navMenu {
  position: fixed;
  left: -100%;
  top: 0;
  width: 70%;
  height: 100vh;
  background: var(--primary);
  padding-top: 80px;
  display: flex;
  flex-direction: column;
  gap: 25px;
  padding-left: 30px;
  transition: 0.4s ease;
}

#navMenu.show {
  left: 0;
}

/* ===== RESPONSIVE ===== */
@media (max-width: 768px) {
  .nav-links {
    display: none;
  }
  .menu-toggle {
    display: block;
  }
}

/* ===== MODAL (trượt ngang + fade) ===== */
.auth-modal {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: rgba(0,0,0,0.4);
  display: flex;
  align-items: center;
  justify-content: center;
  
  opacity: 0;
  visibility: hidden;
  transition: 0.3s ease;
}

.auth-modal.show {
  opacity: 1;
  visibility: visible;
}

.auth-box {
  width: 350px;
  background: var(--white);
  padding: 25px;
  border-radius: 8px;

  transform: translateX(80px);
  opacity: 0;
  transition: 0.35s ease;
}

.auth-modal.show .auth-box {
  transform: translateX(0);
  opacity: 1;
}

/* Nút đóng */
.close-btn {
  background: var(--primary);
  color: white;
  padding: 8px 15px;
  border-radius: 6px;
  display: inline-block;
  margin-top: 20px;
  cursor: pointer;
}
</style>
</head>

<body>

<!-- ===== NAVBAR ===== -->
<nav class="navbar">
  <div class="logo">J&T Express</div>

  <div class="nav-links">
    <a href="#">Trang chủ</a>
    <a href="#">Giới thiệu</a>
    <a href="#">Dịch vụ</a>
    <a href="#" id="loginBtn">Đăng nhập</a>
    <a href="#" id="signupBtn">Đăng ký</a>
  </div>

  <div class="menu-toggle" id="menuToggle">☰</div>
</nav>

<!-- MENU MOBILE -->
<div id="navMenu">
  <a href="#">Trang chủ</a>
  <a href="#">Giới thiệu</a>
  <a href="#">Dịch vụ</a>
  <a href="#" id="loginBtnMobile">Đăng nhập</a>
  <a href="#" id="signupBtnMobile">Đăng ký</a>
</div>

<!-- ===== MODAL ===== -->
<div class="auth-modal" id="authModal">
  <div class="auth-box">
    <h2 id="authTitle">Đăng Nhập</h2>
    <p>Nội dung form Ngọc đặt ở đây...</p>

    <div class="close-btn" id="closeModal">Đóng</div>
  </div>
</div>

<script>
// ========== MOBILE MENU ==========
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("show");
});

// ========== MODAL ==========
const authModal = document.getElementById("authModal");
const authTitle = document.getElementById("authTitle");
const closeModal = document.getElementById("closeModal");

function openModal(type) {
  authTitle.textContent = type === "login" ? "Đăng Nhập" : "Đăng Ký";
  authModal.classList.add("show");
  navMenu.classList.remove("show"); // đóng mobile menu
}

document.getElementById("loginBtn").onclick = () => openModal("login");
document.getElementById("signupBtn").onclick = () => openModal("signup");

document.getElementById("loginBtnMobile").onclick = () => openModal("login");
document.getElementById("signupBtnMobile").onclick = () => openModal("signup");

closeModal.addEventListener("click", () => {
  authModal.classList.remove("show");
});

// ========== STICKY NAVBAR ==========
window.addEventListener("scroll", () => {
  const navbar = document.querySelector(".navbar");
  if (window.scrollY > 10) {
    navbar.classList.add("sticky-active");
  } else {
    navbar.classList.remove("sticky-active");
  }
});
</script>

</body>
</html>
 