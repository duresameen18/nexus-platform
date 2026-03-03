// Check if user is logged in
window.onload = function() {
    const isLoggedIn = localStorage.getItem('isLoggedIn');
    if (!isLoggedIn && !window.location.pathname.includes('index.html') && window.location.pathname !== '/') {
        window.location.href = '../index.html';
    }
    
    // Set role badge
    const role = localStorage.getItem('userRole') || 'investor';
    const roleBadge = document.getElementById('roleBadge');
    if (roleBadge) {
        if (role === 'investor') {
            roleBadge.textContent = '💼 Investor';
        } else {
            roleBadge.textContent = '🚀 Entrepreneur';
        }
    }
}

function logout() {
    localStorage.removeItem('isLoggedIn');
    localStorage.removeItem('userRole');
    window.location.href = 'index.html';
}
