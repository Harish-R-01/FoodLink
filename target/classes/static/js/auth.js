const API_BASE = '/api';

function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    if (!toast) return;
    toast.textContent = message;
    toast.style.backgroundColor = isError ? '#c92a2a' : '#222';
    toast.classList.add('show');
    setTimeout(() => toast.classList.remove('show'), 2500);
}

function saveAuth(token, role, name) {
    localStorage.setItem('foodlink_token', token);
    localStorage.setItem('foodlink_role', role);
    localStorage.setItem('foodlink_name', name);
}

function redirectByRole(role) {
    if (role === 'DONOR') {
        window.location.href = '/donor-dashboard.html';
    } else if (role === 'NGO') {
        window.location.href = '/ngo-dashboard.html';
    } else if (role === 'ADMIN') {
        window.location.href = '/admin-dashboard.html';
    } else {
        window.location.href = '/login.html';
    }
}

async function handleLogin(e) {
    e.preventDefault();
    const email = document.getElementById('email').value.trim();
    const password = document.getElementById('password').value;
    const role = document.getElementById('role').value;

    try {
        const res = await fetch(`${API_BASE}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ email, password })
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || 'Invalid email or password');
        }
        const data = await res.json();
        if (data.role !== role && role !== 'ADMIN') {
            showToast('Selected role does not match your account', true);
            return;
        }
        saveAuth(data.token, data.role, data.name);
        redirectByRole(data.role);
    } catch (err) {
        showToast(err.message, true);
    }
}

async function handleRegister(e) {
    e.preventDefault();
    const payload = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        password: document.getElementById('password').value,
        role: document.getElementById('role').value,
        phone: document.getElementById('phone').value.trim(),
        addressLine: document.getElementById('addressLine').value.trim(),
        city: document.getElementById('city').value.trim(),
        state: document.getElementById('state').value.trim(),
        pincode: document.getElementById('pincode').value.trim()
    };

    try {
        const res = await fetch(`${API_BASE}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        });
        if (!res.ok) {
            const err = await res.json().catch(() => ({}));
            throw new Error(err.message || 'Registration failed');
        }
        const data = await res.json();
        saveAuth(data.token, data.role, data.name);
        showToast('Registration successful. Redirecting...');
        setTimeout(() => redirectByRole(data.role), 800);
    } catch (err) {
        showToast(err.message, true);
    }
}

document.addEventListener('DOMContentLoaded', () => {
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', handleLogin);
    }

    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', handleRegister);
    }
});

