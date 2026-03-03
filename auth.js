let selectedRole = 'investor';
let password = '';

function selectRole(role) {
    selectedRole = role;
    document.getElementById('investorBtn').classList.remove('active');
    document.getElementById('entrepreneurBtn').classList.remove('active');
    if (role === 'investor') {
        document.getElementById('investorBtn').classList.add('active');
    } else {
        document.getElementById('entrepreneurBtn').classList.add('active');
    }
}

function togglePassword() {
    const input = document.getElementById('password');
    const icon = document.getElementById('eyeIcon');
    if (input.type === 'password') {
        input.type = 'text';
        icon.className = 'fas fa-eye-slash';
    } else {
        input.type = 'password';
        icon.className = 'fas fa-eye';
    }
}

function checkPasswordStrength(pwd) {
    password = pwd;
    const strength = document.getElementById('passwordStrength');
    const bar = document.getElementById('strengthBar');
    const text = document.getElementById('strengthText');
    
    if (pwd.length === 0) {
        strength.style.display = 'none';
        return;
    }
    
    strength.style.display = 'flex';
    
    if (pwd.length < 6) {
        bar.style.width = '33%';
        bar.style.background = '#ff4444';
        text.textContent = 'Weak';
        text.style.color = '#ff4444';
    } else if (pwd.length < 10) {
        bar.style.width = '66%';
        bar.style.background = '#ffaa00';
        text.textContent = 'Medium';
        text.style.color = '#ffaa00';
    } else {
        bar.style.width = '100%';
        bar.style.background = '#00cc00';
        text.textContent = 'Strong';
        text.style.color = '#00cc00';
    }
}

function showOTP() {
    const email = document.getElementById('email').value;
    const pwd = document.getElementById('password').value;
    
    if (!email || !pwd) {
        alert('Please fill in all fields');
        return;
    }
    
    if (pwd.length < 6) {
        alert('Password must be at least 6 characters');
        return;
    }
    
    document.getElementById('loginForm').style.display = 'none';
    document.getElementById('otpForm').style.display = 'block';
}

function backToLogin() {
    document.getElementById('loginForm').style.display = 'block';
    document.getElementById('otpForm').style.display = 'none';
}

function verifyOTP() {
    const otp = document.getElementById('otpInput').value;
    
    if (otp === '123456') {
        localStorage.setItem('userRole', selectedRole);
        localStorage.setItem('isLoggedIn', 'true');
        window.location.href = 'dashboard.html';
    } else {
        alert('Invalid OTP! Please use: 123456');
    }
}
