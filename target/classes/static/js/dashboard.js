const API_BASE = '/api';

function getToken() {
    return localStorage.getItem('foodlink_token');
}

function getRole() {
    return localStorage.getItem('foodlink_role');
}

function getUserName() {
    return localStorage.getItem('foodlink_name');
}

function logout() {
    localStorage.removeItem('foodlink_token');
    localStorage.removeItem('foodlink_role');
    localStorage.removeItem('foodlink_name');
    window.location.href = '/login.html';
}

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.backgroundColor = isError ? '#c92a2a' : '#222';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function initDashboard(expectedRole) {
    const token = getToken();
    const role = getRole();
    const name = getUserName();

    if (!token || !role || role !== expectedRole) {
        window.location.href = '/login.html';
        return;
    }

    const nameLabel = document.getElementById('userNameLabel');
    if (nameLabel) {
        nameLabel.textContent = name ? `${name} · ${role}` : role;
    }

    if (role === 'DONOR') {
        loadDonations();
    } else if (role === 'NGO') {
        loadAvailableDonations();
        loadNgoRequests();
    } else if (role === 'ADMIN') {
        loadAdminData();
    }
}

