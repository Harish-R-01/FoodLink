const AUTH_HEADERS = () => ({
    'Content-Type': 'application/json',
    'Authorization': 'Bearer ' + (localStorage.getItem('foodlink_token') || '')
});

function isUrgent(expiryISO) {
    if (!expiryISO) return false;
    const expiry = new Date(expiryISO);
    const now = new Date();
    const diffMinutes = (expiry - now) / (1000 * 60);
    return diffMinutes <= 90 && diffMinutes > 0;
}

function formatDateTime(iso) {
    if (!iso) return '-';
    const d = new Date(iso);
    return d.toLocaleString('en-IN', {
        day: '2-digit',
        month: 'short',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/* =========================
   DONOR FLOWS
========================= */

async function loadDonations() {
    try {
        const res = await fetch('/api/donor/donations', { headers: AUTH_HEADERS() });
        if (!res.ok) throw new Error('Failed to load donations');
        const data = await res.json();
        renderDonorSummary(data);
        renderDonationCards('donationCards', 'noDonations', data, false);
    } catch (err) {
        showToast(err.message, true);
    }
}

function renderDonorSummary(donations) {
    const el = document.getElementById('donorSummary');
    if (!el) return;

    const now = new Date();
    const active = donations.filter(d =>
        (d.status === 'AVAILABLE' || d.status === 'ACCEPTED') &&
        (!d.expiryTime || new Date(d.expiryTime) > now)
    ).length;

    const completed = donations.filter(d => d.status === 'COMPLETED').length;

    el.innerHTML = `
        <div class="summary-card">
            <div class="summary-label">Total donations</div>
            <div class="summary-value">${donations.length}</div>
        </div>
        <div class="summary-card">
            <div class="summary-label">Active today</div>
            <div class="summary-value">${active}</div>
        </div>
        <div class="summary-card">
            <div class="summary-label">Completed</div>
            <div class="summary-value">${completed}</div>
        </div>
    `;
}

function toggleNewDonation() {
    const drawer = document.getElementById('newDonationDrawer');
    if (!drawer) return;
    drawer.style.display = drawer.style.display === 'none' ? 'block' : 'none';
}

document.addEventListener('DOMContentLoaded', () => {
    const donationForm = document.getElementById('donationForm');
    if (!donationForm) return;

    donationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const payload = {
            foodName: foodName.value.trim(),
            quantity: quantity.value.trim(),
            expiryTime: expiryTime.value,
            veg: veg.value === 'true',
            pickupPincode: pickupPincode.value.trim(),
            pickupAddressLine: pickupAddress.value.trim(),
            pickupCity: pickupCity.value.trim(),
            pickupState: pickupState.value.trim(),
            notes: notes.value.trim()
        };

        try {
            const res = await fetch('/api/donor/donations', {
                method: 'POST',
                headers: AUTH_HEADERS(),
                body: JSON.stringify(payload)
            });
            if (!res.ok) throw new Error('Failed to create donation');

            showToast('Donation created successfully');
            donationForm.reset();
            toggleNewDonation();
            loadDonations();
        } catch (err) {
            showToast(err.message, true);
        }
    });
});

/* =========================
   NGO FLOWS
========================= */

async function loadAvailableDonations() {
    try {
        const res = await fetch('/api/ngo/donations/available', { headers: AUTH_HEADERS() });
        if (!res.ok) throw new Error('Failed to load available donations');
        const data = await res.json();
        renderNgoSummary(data);
        renderDonationCards('availableDonations', 'noAvailable', data, true);
    } catch (err) {
        showToast(err.message, true);
    }
}

async function acceptDonation(id) {
    if (!confirm('Accept this donation and plan pickup?')) return;

    try {
        const res = await fetch(`/api/ngo/donations/${id}/accept`, {
            method: 'POST',
            headers: AUTH_HEADERS()
        });
        if (!res.ok) throw new Error('Failed to accept donation');

        showToast('Donation accepted');
        loadAvailableDonations();
        loadNgoRequests();
    } catch (err) {
        showToast(err.message, true);
    }
}

async function loadNgoRequests() {
    try {
        const res = await fetch('/api/ngo/requests', { headers: AUTH_HEADERS() });
        if (!res.ok) throw new Error('Failed to load requests');
        const data = await res.json();
        renderNgoRequests(data);
    } catch (err) {
        showToast(err.message, true);
    }
}

async function completeRequest(id) {
    if (!confirm('Mark this pickup as completed?')) return;

    try {
        const res = await fetch(`/api/ngo/requests/${id}/complete`, {
            method: 'POST',
            headers: AUTH_HEADERS()
        });
        if (!res.ok) throw new Error('Failed to complete request');

        showToast('Pickup completed');
        loadNgoRequests();
    } catch (err) {
        showToast(err.message, true);
    }
}

function renderNgoSummary(donations) {
    const el = document.getElementById('ngoSummary');
    if (!el) return;

    const urgent = donations.filter(d => isUrgent(d.expiryTime)).length;

    el.innerHTML = `
        <div class="summary-card">
            <div class="summary-label">Available donations</div>
            <div class="summary-value">${donations.length}</div>
        </div>
        <div class="summary-card">
            <div class="summary-label">Urgent (≤ 90 mins)</div>
            <div class="summary-value text-danger">${urgent}</div>
        </div>
    `;
}

function renderNgoRequests(requests) {
    const container = document.getElementById('ngoRequests');
    const empty = document.getElementById('noRequests');
    if (!container || !empty) return;

    container.innerHTML = '';
    if (!requests.length) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    requests.forEach(r => {
        const card = document.createElement('div');
        card.className = 'donation-card';
        card.innerHTML = `
            <div class="donation-card-header">
                <div>
                    <div class="donation-title">${r.donationFoodName}</div>
                    <div class="donation-meta">Request #${r.id}</div>
                </div>
                <span class="badge ${r.status === 'COMPLETED' ? 'badge-completed' : 'badge-accepted'}">
                    ${r.status}
                </span>
            </div>
            <div class="donation-meta">Requested: ${formatDateTime(r.requestedAt)}</div>
            <div class="donation-footer">
                ${r.status !== 'COMPLETED'
                ? `<button class="btn-sm btn-outline" onclick="completeRequest(${r.id})">Mark completed</button>`
                : '<span class="muted">Delivered</span>'}
            </div>
        `;
        container.appendChild(card);
    });
}

/* =========================
   COMMON CARD RENDERER
========================= */

function renderDonationCards(containerId, emptyId, donations, allowAccept) {
    const container = document.getElementById(containerId);
    const empty = document.getElementById(emptyId);
    if (!container || !empty) return;

    container.innerHTML = '';
    if (!donations.length) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    donations.forEach(d => {
        const now = new Date();
        const expiry = d.expiryTime ? new Date(d.expiryTime) : null;

        let displayStatus = d.status;
        let isExpired = false;

        if (d.status === 'AVAILABLE' && expiry && now > expiry) {
            displayStatus = 'EXPIRED';
            isExpired = true;
        }

        const urgent = isUrgent(d.expiryTime);

        const card = document.createElement('div');
        card.className = `donation-card ${isExpired ? 'expired-card' : ''}`;

        card.innerHTML = `
            <div class="donation-card-header">
                <div>
                    <div class="donation-title">${d.foodName}</div>
                    <div class="donation-meta">By ${d.donorName || 'You'}</div>
                </div>
                <div class="pill-row">
                    <span class="badge badge-${displayStatus.toLowerCase()}">${displayStatus}</span>
                    <span class="badge ${d.veg ? 'badge-veg' : 'badge-nonveg'}">
                        ${d.veg ? 'Veg' : 'Non-veg'}
                    </span>
                    ${urgent ? '<span class="badge badge-urgent">Urgent</span>' : ''}
                </div>
            </div>
            <div class="donation-meta">Quantity: ${d.quantity}</div>
            <div class="donation-meta">
                Pickup: ${d.pickupAddressLine || '-'}, ${d.pickupCity || ''} ${d.pickupPincode || ''}
            </div>
            <div class="donation-meta">Safe till: ${formatDateTime(d.expiryTime)}</div>
            ${d.notes ? `<div class="donation-meta"><b>Note:</b> ${d.notes}</div>` : ''}
            <div class="donation-footer">
                <div class="muted">${d.createdAt ? 'Created ' + formatDateTime(d.createdAt) : ''}</div>
                ${allowAccept && displayStatus === 'AVAILABLE'
                ? `<button class="btn-sm btn-outline" onclick="acceptDonation(${d.id})">Accept</button>`
                : ''}
            </div>
        `;

        container.appendChild(card);
    });
}

/* =========================
   ADMIN FLOWS
========================= */

async function loadAdminData() {
    try {
        const [usersRes, donationsRes] = await Promise.all([
            fetch('/api/admin/users', { headers: AUTH_HEADERS() }),
            fetch('/api/admin/donations', { headers: AUTH_HEADERS() })
        ]);

        if (!usersRes.ok || !donationsRes.ok) throw new Error('Failed to load admin data');

        const users = await usersRes.json();
        const donations = await donationsRes.json();

        renderAdminSummary(users, donations);
        renderAdminUsers(users);
        renderDonationCards('adminDonations', 'noAdminDonations', donations, false);
    } catch (err) {
        showToast(err.message, true);
    }
}

function renderAdminSummary(users, donations) {
    const el = document.getElementById('adminSummary');
    if (!el) return;

    const donors = users.filter(u => u.role?.name === 'DONOR').length;
    const ngos = users.filter(u => u.role?.name === 'NGO').length;

    el.innerHTML = `
        <div class="summary-card">
            <div class="summary-label">Total users</div>
            <div class="summary-value">${users.length}</div>
            <div class="summary-meta">Donors: ${donors}, NGOs: ${ngos}</div>
        </div>
        <div class="summary-card">
            <div class="summary-label">Total donations</div>
            <div class="summary-value">${donations.length}</div>
        </div>
    `;
}

function renderAdminUsers(users) {
    const container = document.getElementById('adminUsers');
    const empty = document.getElementById('noUsers');
    if (!container || !empty) return;

    container.innerHTML = '';
    if (!users.length) {
        empty.style.display = 'block';
        return;
    }

    empty.style.display = 'none';

    users.forEach(u => {
        const card = document.createElement('div');
        card.className = 'donation-card';
        card.innerHTML = `
            <div class="donation-card-header">
                <div>
                    <div class="donation-title">${u.name}</div>
                    <div class="donation-meta">${u.email}</div>
                </div>
                <span class="badge badge-available">${u.role?.name || 'N/A'}</span>
            </div>
            <div class="donation-meta">${u.city || ''} ${u.pincode || ''}</div>
        `;
        container.appendChild(card);
    });
}
