var emailInput = document.getElementById("email");
var passwordInput = document.getElementById("password");
var confirmPasswordInput = document.getElementById("confirmPassword");
var submitBtn = document.getElementById("btn-login");

// Add event listener to submit button
if (submitBtn) {
    submitBtn.addEventListener("click", function() {
        // Check if this is login or signup form
        if (confirmPasswordInput) {
            // This is signup form
            handleSignup();
        } else {
            // This is login form
            handleLogin();
        }
    });
}

// Handle Signup
function handleSignup() {
    let valid = true;

    if (!validationEmail()) {
        valid = false;
    }
    if (!validPassword()) {
        valid = false;
    }
    if (!validConfirmPassword()) {
        valid = false;
    }

    if(valid){
        savaData();
        alert("Account created successfully! Redirecting to home...");
        reset();
        setupUI();
        window.location.href = "index.html";
    }
}

// Handle Login
function handleLogin() {
    let valid = true;

    if (!validationEmail()) {
        valid = false;
    }
    if (!validPassword()) {
        valid = false;
    }

    if(valid){
        // Check if email/password match stored credentials
        var savedEmail = localStorage.getItem("email");
        var savedPassword = localStorage.getItem("password");
        
        if (emailInput.value === savedEmail && passwordInput.value === savedPassword) {
            alert("Login successful! Redirecting to home...");
            setupUI();
            window.location.href = "index.html";
        } else {
            alert("Invalid email or password!");
            emailInput.style.border = "2px solid red";
            passwordInput.style.border = "2px solid red";
        }
    }
}

function validationEmail(){
    var emailReg = /^[\w-\.]+@([\w-]+\.)+[\w-]{2,4}$/;
    if (!emailReg.test(emailInput.value)) {
        emailInput.style.border = "2px solid red";
        var invalidEmailEl = document.getElementById("invalidEmail");
        if (invalidEmailEl) {
            invalidEmailEl.style.display = "block";
        }
        return false;
    } else {
        emailInput.style.border = "2px solid #3a3a3d";
        var invalidEmailEl = document.getElementById("invalidEmail");
        if (invalidEmailEl) {
            invalidEmailEl.style.display = "none";
        }
        return true;
    }
}

function validPassword(){
    if (passwordInput.value.length < 8) {
        passwordInput.style.border = "2px solid red";
        var invalidPassEl = document.getElementById("invalidPass");
        if (invalidPassEl) {
            invalidPassEl.style.display = "block";
        }
        return false;
    } else {
        passwordInput.style.border = "2px solid #3a3a3d";
        var invalidPassEl = document.getElementById("invalidPass");
        if (invalidPassEl) {
            invalidPassEl.style.display = "none";
        }
        return true;
    }
}

function validConfirmPassword() {
    if (confirmPasswordInput) {
        var password = passwordInput.value;
        var confirmPassword = confirmPasswordInput.value;
        if (password !== confirmPassword) {
            confirmPasswordInput.style.border = "2px solid red";
            var invalidConfirmEl = document.getElementById("invalidConfirmPass");
            if (invalidConfirmEl) {
                invalidConfirmEl.style.display = "block";
            }
            return false;
        } else {
            confirmPasswordInput.style.border = "2px solid #3a3a3d";
            var invalidConfirmEl = document.getElementById("invalidConfirmPass");
            if (invalidConfirmEl) {
                invalidConfirmEl.style.display = "none";
            }
            return true;
        }
    }
    return true;
}

function reset(){
    if (emailInput) emailInput.value = "";
    if (passwordInput) passwordInput.value = "";
    if (confirmPasswordInput) confirmPasswordInput.value = "";
    
    if (emailInput) emailInput.style.border = "1px solid rgba(17, 17, 17, 0.55)";
    if (passwordInput) passwordInput.style.border = "1px solid rgba(17, 17, 17, 0.55)";
    if (confirmPasswordInput) confirmPasswordInput.style.border = "1px solid rgba(17, 17, 17, 0.55)";
}

function savaData(){
     var savedEmail = localStorage.getItem("email");
     var savedPassword = localStorage.getItem("password");
     var finalEmail = savedEmail ? savedEmail : emailInput.value;
     var finalPassword = savedPassword ? savedPassword : passwordInput.value;
     localStorage.setItem("email", finalEmail);
     localStorage.setItem("password", finalPassword);
}