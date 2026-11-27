const container = document.querySelector(".container"),
        loginButton = document.querySelector(".login-btn"),
        navBar = document.querySelector(".nav-bar ul"),
        menuBtn = document.querySelector(".menu-button"),
        closeBtn = document.querySelector(".close-button"),
        signupPageButton = document.querySelector(".signup-page-btn"),
        loginPageButton = document.querySelector(".login-page-btn"),
        loginForm = document.querySelector(".login-form"),
        signupForm = document.querySelector(".signup-form"),
        cancelButton = document.querySelectorAll(".cancel-button"),
        keys = document.querySelectorAll(".keys, .space-bar");


menuBtn.addEventListener("click", () => {
    navBar.classList.toggle("show-menu");
});

closeBtn.addEventListener("click", () => {
    navBar.classList.toggle("show-menu");
});

function login() {
    switchDisplays(loginForm, true);
    setTimeout(() => {
        loginForm.classList.add("active");
        signupForm.classList.add("active");
        container.classList.add("blur");
      }, 10);
}

function removeUserAuth() {
    loginForm.style.display = "none";
    loginForm.classList.remove("active");
    signupForm.classList.remove("active");
    container.classList.remove("blur");
    signupForm.style.display = "none";
}

function switchDisplays(target, condition) {
    if(condition === true) {
        target.style.display = "flex";
    } else if ( condition === false) {
        target.style.display = "none";
    }
}

function switchAuthPage(e) {
    if(e.target.classList.contains("signup-page-btn")) {
        switchDisplays(loginForm, false);
        switchDisplays(signupForm, true);
    } else if (e.target.classList.contains("login-page-btn")) {
        switchDisplays(loginForm, true);
        switchDisplays(signupForm, false);
    }
    
}

loginButton.addEventListener("click", login);
cancelButton.forEach(e => e.addEventListener("click", removeUserAuth));
signupPageButton.addEventListener("click", switchAuthPage);
loginPageButton.addEventListener("click", switchAuthPage);

