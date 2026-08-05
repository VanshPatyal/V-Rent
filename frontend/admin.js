// ============================================================
// V-RENT ADMIN DASHBOARD — Complete Logic
// Manage vehicles, bookings, users, waitlists, reviews, revenue
// ============================================================

// --- Admin State ---
let adminUser = null;
let chartsInitialized = false;
let miniRevenueChart = null;
let miniBookingStatusChart = null;
let miniVehicleDistChart = null;
let revenueChart = null;
let analyticsRevenueChart = null;
let mostBookedChart = null;
let categoryDistChart = null;

// --- Admin Credentials ---
const ADMIN_CREDENTIALS = {
  username: 'admin',
  password: 'admin123'
};

// --- localStorage Keys ---
const KEYS = {
  ADMIN_SESSION: 'vrent_admin_session',
  VEHICLES: 'vrent_admin_vehicles',
  REVIEWS: 'vrent_admin_reviews',
  NOTIFICATIONS: 'vrent_admin_notifications',
  USERS: 'vrent_users',
  CURRENT_USER: 'vrent_current_user',
  BOOKINGS: 'vrent_bookings',
  WISHLIST: 'vrent_wishlist',
  SAVED_VEHICLES: 'vrent_saved_vehicles',
  SEARCHES: 'vrent_searches',
  USER_NOTIFICATIONS: 'vrent_notifications'
};

// --- Default Admin Vehicles (18 vehicles matching dashboard.js) ---
const DEFAULT_VEHICLES = [
  { id: 1, name: 'Swift', brand: 'Maruti Suzuki', type: 'Hatchback', fuel: 'Petrol', transmission: 'Manual', seats: 5, mileage: '22 km/l', rating: 4.6, price: 1800, status: 'Available' },
  { id: 2, name: 'Baleno', brand: 'Maruti Suzuki', type: 'Hatchback', fuel: 'Petrol', transmission: 'Automatic', seats: 5, mileage: '20 km/l', rating: 4.7, price: 2000, status: 'Available' },
  { id: 3, name: 'City', brand: 'Honda', type: 'Sedan', fuel: 'Petrol', transmission: 'CVT', seats: 5, mileage: '17 km/l', rating: 4.8, price: 2600, status: 'Limited' },
  { id: 4, name: 'Creta', brand: 'Hyundai', type: 'SUV', fuel: 'Diesel', transmission: 'Automatic', seats: 5, mileage: '19 km/l', rating: 4.5, price: 3200, status: 'Available' },
  { id: 5, name: 'Thar', brand: 'Mahindra', type: 'SUV', fuel: 'Diesel', transmission: 'Manual', seats: 4, mileage: '15 km/l', rating: 4.9, price: 4200, status: 'Priority' },
  { id: 6, name: 'XUV700', brand: 'Mahindra', type: 'SUV', fuel: 'Diesel', transmission: 'Automatic', seats: 7, mileage: '16 km/l', rating: 4.8, price: 4100, status: 'Available' },
  { id: 7, name: 'Innova Hycross', brand: 'Toyota', type: 'Luxury', fuel: 'Hybrid', transmission: 'Automatic', seats: 7, mileage: '21 km/l', rating: 4.9, price: 5000, status: 'Available' },
  { id: 8, name: 'Fortuner', brand: 'Toyota', type: 'Luxury', fuel: 'Diesel', transmission: 'Automatic', seats: 7, mileage: '14 km/l', rating: 4.8, price: 6200, status: 'Limited' },
  { id: 9, name: 'Nexon', brand: 'Tata', type: 'SUV', fuel: 'Petrol', transmission: 'Manual', seats: 5, mileage: '17 km/l', rating: 4.4, price: 2400, status: 'Available' },
  { id: 10, name: 'Harrier', brand: 'Tata', type: 'SUV', fuel: 'Diesel', transmission: 'Automatic', seats: 5, mileage: '16 km/l', rating: 4.6, price: 3400, status: 'Available' },
  { id: 11, name: '3 Series', brand: 'BMW', type: 'Luxury', fuel: 'Petrol', transmission: 'Automatic', seats: 5, mileage: '13 km/l', rating: 4.9, price: 7800, status: 'Available' },
  { id: 12, name: 'A4', brand: 'Audi', type: 'Luxury', fuel: 'Diesel', transmission: 'Automatic', seats: 5, mileage: '15 km/l', rating: 4.8, price: 7600, status: 'Priority' },
  { id: 13, name: 'C-Class', brand: 'Mercedes-Benz', type: 'Luxury', fuel: 'Diesel', transmission: 'Automatic', seats: 5, mileage: '14 km/l', rating: 4.9, price: 8100, status: 'Available' },
  { id: 14, name: 'Classic 350', brand: 'Royal Enfield', type: 'Bike', fuel: 'Petrol', transmission: 'Manual', seats: 2, mileage: '35 km/l', rating: 4.7, price: 1200, status: 'Available' },
  { id: 15, name: 'Himalayan', brand: 'Royal Enfield', type: 'Bike', fuel: 'Petrol', transmission: 'Manual', seats: 2, mileage: '30 km/l', rating: 4.8, price: 1500, status: 'Limited' },
  { id: 16, name: 'Duke 390', brand: 'KTM', type: 'Bike', fuel: 'Petrol', transmission: 'Manual', seats: 2, mileage: '28 km/l', rating: 4.7, price: 1800, status: 'Available' },
  { id: 17, name: 'Apache RTR 310', brand: 'TVS', type: 'Bike', fuel: 'Petrol', transmission: 'Manual', seats: 2, mileage: '32 km/l', rating: 4.6, price: 1700, status: 'Available' },
  { id: 18, name: 'R15', brand: 'Yamaha', type: 'Bike', fuel: 'Petrol', transmission: 'Manual', seats: 2, mileage: '40 km/l', rating: 4.8, price: 1600, status: 'Available' }
];

// --- Default Reviews ---
const DEFAULT_REVIEWS = [
  { id: 1, name: 'Aarav K.', role: 'Business Traveler', quote: 'The process felt premium from start to finish. The car arrived spotless and the support team was seamless.', status: 'Published', date: '2026-01-15' },
  { id: 2, name: 'Neha S.', role: 'Weekend Explorer', quote: 'Their SUV collection is fantastic and the concierge service made every detail effortless.', status: 'Published', date: '2026-02-03' },
  { id: 3, name: 'Rohan P.', role: 'Luxury Rental Member', quote: 'Fast booking, polished vehicles, and pricing that actually feels fair for premium rentals.', status: 'Published', date: '2026-02-20' }
];

// ============================================================
// STORAGE HELPERS
// ============================================================

function getData(key, defaultValue = null) {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : defaultValue;
  } catch { return defaultValue; }
}

function setData(key, value) {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
}

// Resolve the canonical booking status from either the `status` or
// `approvalStatus` field. Defaults to 'Pending' so newly created bookings
// (which may only carry `approvalStatus` or none at all) render correctly.
function getBookingStatus(b) {
  return b.status || b.approvalStatus || 'Pending';
}

function isVehicleValid(v) {
  return v && typeof v === 'object'
    && v.id !== undefined && v.id !== null
    && v.name !== undefined && v.name !== null && v.name !== ''
    && v.brand !== undefined && v.brand !== null
    && v.price !== undefined && v.price !== null && !isNaN(Number(v.price))
    && v.rating !== undefined && v.rating !== null && !isNaN(Number(v.rating));
}

function getVehicles() {
  let v = getData(KEYS.VEHICLES);
  // If the stored fleet is missing, not an array, empty, or contains any
  // malformed entry (e.g. missing price/rating/name), reseed the defaults.
  // This prevents rendering errors (e.g. v.price.toLocaleString() throwing)
  // which previously left the Vehicle Fleet table empty.
  if (!v || !Array.isArray(v) || v.length === 0 || !v.every(isVehicleValid)) {
    setData(KEYS.VEHICLES, DEFAULT_VEHICLES);
    return DEFAULT_VEHICLES.slice();
  }
  return v;
}

// Returns the fleet with active booking state merged in.
// Any vehicle with an active (Pending/Upcoming/Confirmed/Rented) booking is
// shown as "Rented", and any booked vehicle missing from the store is pulled
// in from DEFAULT_VEHICLES so booked vehicles always appear in Vehicle Fleet.
function getVehiclesWithBookingStatus() {
  const vehicles = getVehicles();
  const bookings = getAllBookings();
  const activeStatuses = ['Pending', 'Upcoming', 'Confirmed', 'Rented'];

  const bookedVehicleIds = new Set();
  const activeBookingsByVehicle = {};
  bookings.forEach(b => {
    const vid = b.vehicleId || b.car_id;
    if (vid === undefined || vid === null) return;
    const status = (b.status || b.approvalStatus || 'Pending').toLowerCase();
    const isActive = activeStatuses.some(s => status === s.toLowerCase());
    if (!isActive) return;
    bookedVehicleIds.add(Number(vid));
    if (!activeBookingsByVehicle[vid]) activeBookingsByVehicle[vid] = [];
    activeBookingsByVehicle[vid].push(b);
  });

  // Start from the fleet store, marking any actively-booked vehicle as Rented.
  const merged = vehicles.map(v => {
    if (bookedVehicleIds.has(Number(v.id))) {
      return { ...v, status: 'Rented' };
    }
    return v;
  });

  // Pull in any actively-booked vehicle that is missing from the store.
  const existingIds = new Set(merged.map(v => Number(v.id)));
  bookedVehicleIds.forEach(vid => {
    if (existingIds.has(vid)) return;
    const def = DEFAULT_VEHICLES.find(d => Number(d.id) === vid);
    if (def) {
      merged.push({ ...def, status: 'Rented' });
      existingIds.add(Number(vid));
    }
  });

  return merged;
}

function getActiveBookingsForVehicle(vehicleId) {
  const bookings = getAllBookings();
  const activeStatuses = ['Pending', 'Upcoming', 'Confirmed', 'Rented'];
  return bookings.filter(b => {
    const vid = b.vehicleId || b.car_id;
    if (vid === undefined || vid === null || Number(vid) !== Number(vehicleId)) return false;
    const status = (b.status || b.approvalStatus || 'Pending').toLowerCase();
    return activeStatuses.some(s => status === s.toLowerCase());
  });
}

function saveVehicles(vehicles) { setData(KEYS.VEHICLES, vehicles); }

function getReviews() {
  let r = getData(KEYS.REVIEWS);
  if (!r || !Array.isArray(r) || r.length === 0) {
    setData(KEYS.REVIEWS, DEFAULT_REVIEWS);
    return DEFAULT_REVIEWS;
  }
  return r;
}
function saveReviews(reviews) { setData(KEYS.REVIEWS, reviews); }

function getAdminNotifs() { return getData(KEYS.NOTIFICATIONS, []); }
function saveAdminNotifs(notifs) { setData(KEYS.NOTIFICATIONS, notifs); }

function getUsers() { return getData(KEYS.USERS, {}); }

function getAllBookings() {
  const allBookings = getData(KEYS.BOOKINGS, {});
  const result = [];
  for (const [username, bookings] of Object.entries(allBookings)) {
    if (Array.isArray(bookings)) {
      bookings.forEach(b => {
        result.push({ ...b, username });
      });
    }
  }
  return result;
}

// ============================================================
// TOAST NOTIFICATIONS
// ============================================================

function showToast(message, type = 'info', duration = 3500) {
  const container = document.getElementById('toastContainer');
  if (!container) return;

  const colors = {
    success: 'border-emerald-500/30 bg-emerald-500/10 text-emerald-300',
    error: 'border-rose-500/30 bg-rose-500/10 text-rose-300',
    info: 'border-blue-500/30 bg-blue-500/10 text-blue-300',
    warning: 'border-amber-500/30 bg-amber-500/10 text-amber-300'
  };
  const icons = { success: '✓', error: '✕', info: 'ℹ', warning: '⚠' };

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto glass-strong rounded-2xl border px-5 py-3.5 shadow-2xl flex items-center gap-3 ${colors[type] || colors.info}`;
  toast.style.animation = 'slideUp 0.4s ease forwards';
  toast.innerHTML = `
    <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm font-bold">${icons[type] || icons.info}</span>
    <span class="text-sm font-medium flex-1">${message}</span>
    <button onclick="this.parentElement.remove()" class="opacity-50 hover:opacity-100 transition text-lg leading-none">&times;</button>
  `;
  container.appendChild(toast);
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100px)';
    toast.style.transition = 'all 0.4s ease';
    setTimeout(() => toast.remove(), 400);
  }, duration);
}

// Add slideUp animation
if (!document.getElementById('adminToastStyle')) {
  const styleSheet = document.createElement('style');
  styleSheet.id = 'adminToastStyle';
  styleSheet.textContent = `
    @keyframes slideUp {
      from { opacity: 0; transform: translateX(100px) translateY(10px); }
      to { opacity: 1; transform: translateX(0) translateY(0); }
    }
  `;
  document.head.appendChild(styleSheet);
}

// ============================================================
// ADMIN AUTH
// ============================================================

function checkAdminAuth() {
  adminUser = getData(KEYS.ADMIN_SESSION);
  if (adminUser && adminUser.username === ADMIN_CREDENTIALS.username) {
    showAdminDashboard();
    refreshAdminDashboard();
    return true;
  }
  showAdminAuth();
  return false;
}

function showAdminAuth() {
  document.getElementById('authContainer').classList.remove('hidden');
  document.getElementById('dashboardContainer').classList.add('hidden');
}

function showAdminDashboard() {
  document.getElementById('authContainer').classList.add('hidden');
  document.getElementById('dashboardContainer').classList.remove('hidden');
  updateAdminSidebar();
  updateAdminTopBar();
}

function handleAdminLogin(e) {
  e.preventDefault();
  const username = document.getElementById('adminUsername').value.trim();
  const password = document.getElementById('adminPassword').value;
  const errorEl = document.getElementById('adminLoginError');

  if (username === ADMIN_CREDENTIALS.username && password === ADMIN_CREDENTIALS.password) {
    errorEl.classList.add('hidden');
    adminUser = { username, role: 'Super Admin', loginTime: new Date().toISOString() };
    setData(KEYS.ADMIN_SESSION, adminUser);
    showAdminDashboard();
    refreshAdminDashboard();
    showToast('Welcome to Admin Dashboard!', 'success');
  } else {
    errorEl.textContent = 'Invalid admin credentials.';
    errorEl.classList.remove('hidden');
  }
}

function adminLogout() {
  adminUser = null;
  localStorage.removeItem(KEYS.ADMIN_SESSION);
  showAdminAuth();
  // Destroy charts
  destroyAllCharts();
  showToast('Logged out successfully.', 'info');
}

function destroyAllCharts() {
  const charts = [miniRevenueChart, miniBookingStatusChart, miniVehicleDistChart, revenueChart, analyticsRevenueChart, mostBookedChart, categoryDistChart];
  charts.forEach((c, i) => { if (c) { c.destroy(); charts[i] = null; } });
  chartsInitialized = false;
}

// ============================================================
// SIDEBAR / NAVIGATION
// ============================================================

function navigateTo(section) {
  document.querySelectorAll('.admin-section').forEach(el => el.classList.add('hidden'));
  const targetSection = document.getElementById(`section-${section}`);
  if (targetSection) {
    targetSection.classList.remove('hidden');
    targetSection.style.animation = 'none';
    targetSection.offsetHeight;
    targetSection.style.animation = '';
  }

  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === section) link.classList.add('active');
  });

  const titles = {
    dashboard: ['Dashboard', 'Admin overview at a glance'],
    vehicles: ['Vehicle Fleet', 'Manage all vehicles'],
    bookings: ['All Bookings', 'Manage all booking records'],
    users: ['Registered Users', 'Manage user accounts'],
    waitlist: ['Priority Waitlist', 'Manage waitlist queue'],
    reviews: ['Customer Reviews', 'Manage testimonials'],
    revenue: ['Revenue Dashboard', 'Financial analytics'],
    analytics: ['Analytics', 'Insights and statistics'],
    notifications: ['Admin Notifications', 'System alerts'],
    settings: ['Settings', 'Admin configuration']
  };
  const [title, subtitle] = titles[section] || ['Section', ''];
  document.getElementById('currentSectionTitle').textContent = title;
  document.getElementById('currentSectionSubtitle').textContent = subtitle;

  if (window.innerWidth < 1024) toggleSidebar(false);

  // Refresh section data
  if (section === 'dashboard') refreshDashboardOverview();
  if (section === 'vehicles') refreshVehiclesTable();
  if (section === 'bookings') refreshBookingsTable();
  if (section === 'users') refreshUsersTable();
  if (section === 'waitlist') refreshWaitlistSection();
  if (section === 'reviews') refreshReviewsTable();
  if (section === 'revenue') refreshRevenueSection();
  if (section === 'analytics') refreshAnalyticsSection();
  if (section === 'notifications') refreshAdminNotifications();
}

function toggleSidebar(forceState) {
  const sidebar = document.getElementById('sidebar');
  const overlay = document.getElementById('sidebarOverlay');
  if (typeof forceState === 'boolean') {
    sidebar.classList.toggle('open', forceState);
    overlay.classList.toggle('hidden', !forceState);
  } else {
    sidebar.classList.toggle('open');
    overlay.classList.toggle('hidden');
  }
}

// ============================================================
// UPDATE UI HELPERS
// ============================================================

function updateAdminSidebar() {
  if (!adminUser) return;
  document.getElementById('sidebarAdminAvatar').textContent = 'A';
  document.getElementById('sidebarAdminName').textContent = 'Admin';
  document.getElementById('sidebarAdminRole').textContent = 'Super Admin';
  const vehicles = getVehiclesWithBookingStatus();
  document.getElementById('vehicleCountBadge').textContent = vehicles.length;
  const bookings = getAllBookings();
  document.getElementById('bookingCountBadge').textContent = bookings.length;
  const users = getUsers();
  document.getElementById('userCountBadge').textContent = Object.keys(users).length;
}

function updateAdminTopBar() {
  if (!adminUser) return;
  document.getElementById('topBarAdminName').textContent = 'Admin';
  const notifs = getAdminNotifs();
  const unread = notifs.filter(n => !n.read).length;
  const notifCount = document.getElementById('adminNotifCount');
  const topBadge = document.getElementById('topAdminNotifBadge');
  if (unread > 0) {
    notifCount.textContent = unread;
    notifCount.classList.remove('hidden');
    topBadge.textContent = unread > 99 ? '99+' : unread;
    topBadge.classList.remove('hidden');
  } else {
    notifCount.classList.add('hidden');
    topBadge.classList.add('hidden');
  }
}

// ============================================================
// DASHBOARD OVERVIEW
// ============================================================

function refreshDashboardOverview() {
  const vehicles = getVehiclesWithBookingStatus();
  const bookings = getAllBookings();
  const users = getUsers();
  const reviews = getReviews();

  const totalVehicles = vehicles.length;
  const available = vehicles.filter(v => v.status === 'Available').length;
  const booked = vehicles.filter(v => v.status === 'Rented' || v.status === 'Limited').length;
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);
  const pending = bookings.filter(b => getBookingStatus(b) === 'Pending').length;

  document.getElementById('statTotalVehicles').textContent = totalVehicles;
  document.getElementById('statAvailableVehicles').textContent = available;
  document.getElementById('statBookedVehicles').textContent = booked;
  document.getElementById('statTotalRevenue').textContent = `₹${totalRevenue.toLocaleString()}`;
  document.getElementById('statPendingRequests').textContent = pending;

  // Update sidebar badges
  document.getElementById('vehicleCountBadge').textContent = totalVehicles;
  document.getElementById('bookingCountBadge').textContent = bookings.length;
  document.getElementById('userCountBadge').textContent = Object.keys(users).length;

  // Latest Bookings
  refreshLatestBookings(bookings);

  // Mini charts
  initMiniCharts(bookings, vehicles);
}

function refreshLatestBookings(bookings) {
  const list = document.getElementById('latestBookingsList');
  const sorted = [...bookings].sort((a, b) => {
    const da = new Date(a.createdAt || a.bookingDate || 0).getTime();
    const db = new Date(b.createdAt || b.bookingDate || 0).getTime();
    return db - da;
  }).slice(0, 8);

  if (sorted.length === 0) {
    list.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-4 text-center text-sm text-slate-500">No bookings yet.</div>';
    return;
  }

list.innerHTML = sorted.map(b => {
    const vehicle = getVehiclesWithBookingStatus().find(v => v.id === (b.vehicleId || b.car_id));
    const vName = vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle';
    const date = b.bookingDate || b.pickup_date || b.createdAt;
    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '—';
    const status = getBookingStatus(b);
    const statusColors = {
      Pending: 'text-amber-300',
      Confirmed: 'text-emerald-300',
      Upcoming: 'text-cyan-300',
      Completed: 'text-emerald-300',
      Cancelled: 'text-rose-400',
      Rejected: 'text-rose-400',
      Rented: 'text-amber-300'
    };
    const statusColor = statusColors[status] || 'text-slate-400';
    return `
      <div class="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-base">🚗</div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-white truncate">${vName}</p>
          <p class="text-xs text-slate-500">${b.username || 'Guest'} • ${formattedDate}</p>
        </div>
        <span class="text-xs font-medium ${statusColor}">${status}</span>
      </div>
    `;
  }).join('');
}

// ============================================================
// MINI CHARTS (Dashboard Overview)
// ============================================================

function initMiniCharts(bookings, vehicles) {
  const revCanvas = document.getElementById('miniRevenueChart');
  const statusCanvas = document.getElementById('miniBookingStatusChart');
  const distCanvas = document.getElementById('miniVehicleDistChart');
  if (!revCanvas || !statusCanvas || !distCanvas) return;

  if (miniRevenueChart) { miniRevenueChart.destroy(); miniRevenueChart = null; }
  if (miniBookingStatusChart) { miniBookingStatusChart.destroy(); miniBookingStatusChart = null; }
  if (miniVehicleDistChart) { miniVehicleDistChart.destroy(); miniVehicleDistChart = null; }

  const textColor = '#94a3b8';
  const gridColor = 'rgba(255,255,255,0.06)';

  // Mini Revenue (last 7 days)
  const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
  const dayData = days.map(() => Math.floor(Math.random() * 5000) + 1000);
  miniRevenueChart = new Chart(revCanvas, {
    type: 'line',
    data: {
      labels: days,
      datasets: [{
        label: 'Revenue',
        data: dayData,
        borderColor: '#60a5fa',
        backgroundColor: 'rgba(96, 165, 250, 0.1)',
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointBackgroundColor: '#60a5fa',
        borderWidth: 2
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: textColor }, grid: { color: gridColor } },
        x: { ticks: { color: textColor }, grid: { display: false } }
      }
    }
  });

  // Mini Booking Status
  // Count every actual status present so newly-approved ("Confirmed"),
  // rejected, or rented bookings are never dropped from the chart.
  const STATUS_STYLE = {
    Pending:   { bg: 'rgba(251,191,36,0.8)',   border: '#fbbf24' },
    Confirmed: { bg: 'rgba(52,211,153,0.8)',   border: '#34d399' },
    Upcoming:  { bg: 'rgba(96,165,250,0.8)',   border: '#60a5fa' },
    Completed: { bg: 'rgba(34,211,238,0.8)',   border: '#22d3ee' },
    Cancelled: { bg: 'rgba(248,113,113,0.8)',  border: '#f87171' },
    Rejected:  { bg: 'rgba(244,63,94,0.8)',    border: '#f43f5e' },
    Rented:    { bg: 'rgba(250,204,21,0.8)',   border: '#facc15' }
  };
  const statusCounts = {};
  bookings.forEach(b => {
    const status = getBookingStatus(b);
    statusCounts[status] = (statusCounts[status] || 0) + 1;
  });
  const statusLabels = Object.keys(statusCounts).filter(k => statusCounts[k] > 0);
  const statusData = statusLabels.map(l => statusCounts[l]);
  const statusBg = statusLabels.map(l => (STATUS_STYLE[l] || { bg: 'rgba(148,163,184,0.8)' }).bg);
  const statusBorder = statusLabels.map(l => (STATUS_STYLE[l] || { border: '#94a3b8' }).border);
  if (statusData.length === 0) { statusLabels.push('No Data'); statusData.push(1); statusBg.push('rgba(148,163,184,0.8)'); statusBorder.push('#94a3b8'); }
  miniBookingStatusChart = new Chart(statusCanvas, {
    type: 'doughnut',
    data: {
      labels: statusLabels,
      datasets: [{
        data: statusData,
        backgroundColor: statusBg,
        borderColor: statusBorder,
        borderWidth: 2
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '70%',
      plugins: {
        legend: { position: 'bottom', labels: { color: textColor, padding: 8, usePointStyle: true, pointStyleWidth: 8, font: { size: 10 } } }
      }
    }
  });

  // Mini Vehicle Distribution by Type
  const typeCounts = {};
  vehicles.forEach(v => { typeCounts[v.type] = (typeCounts[v.type] || 0) + 1; });
  const typeLabels = Object.keys(typeCounts);
  const typeData = typeLabels.map(l => typeCounts[l]);
  const typeColors = ['rgba(96,165,250,0.8)', 'rgba(52,211,153,0.8)', 'rgba(251,191,36,0.8)', 'rgba(139,92,246,0.8)', 'rgba(244,114,182,0.8)'];
  miniVehicleDistChart = new Chart(distCanvas, {
    type: 'bar',
    data: {
      labels: typeLabels,
      datasets: [{
        label: 'Count',
        data: typeData,
        backgroundColor: typeColors.slice(0, typeLabels.length),
        borderRadius: 4,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: textColor, stepSize: 1 }, grid: { color: gridColor } },
        x: { ticks: { color: textColor }, grid: { display: false } }
      }
    }
  });
}

// ============================================================
// VEHICLES MANAGEMENT (CRUD)
// ============================================================

let vehicleFilterState = { search: '', type: 'All', status: 'All' };

function filterVehiclesTable() {
  vehicleFilterState.search = document.getElementById('vehicleSearchInput').value.toLowerCase();
  vehicleFilterState.type = document.getElementById('vehicleTypeFilter').value;
  vehicleFilterState.status = document.getElementById('vehicleStatusFilter').value;
  refreshVehiclesTable();
}

function refreshVehiclesTable() {
  const tbody = document.getElementById('vehiclesTableBody');
  let vehicles;
  try {
    vehicles = getVehiclesWithBookingStatus();
  } catch (e) {
    console.error('Vehicle fleet read failed; reseeding defaults.', e);
    setData(KEYS.VEHICLES, DEFAULT_VEHICLES);
    vehicles = DEFAULT_VEHICLES.slice();
  }
  const { search, type, status } = vehicleFilterState;

  if (search) vehicles = vehicles.filter(v => (v.name || '').toLowerCase().includes(search) || (v.brand || '').toLowerCase().includes(search));
  if (type !== 'All') vehicles = vehicles.filter(v => v.type === type);
  if (status !== 'All') vehicles = vehicles.filter(v => v.status === status);

  if (vehicles.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center py-8 text-slate-500">No vehicles found.</td></tr>';
    return;
  }

  const rows = [];
  vehicles.forEach(v => {
    try {
      const statusClass = v.status === 'Available' ? 'status-available' : v.status === 'Rented' ? 'status-rented' : v.status === 'Limited' ? 'status-limited' : 'status-priority';
      const activeBookings = getActiveBookingsForVehicle(v.id);
      const bookedUsers = activeBookings.length > 0
        ? activeBookings.map(b => b.username || 'Guest').join(', ')
        : '';
      rows.push(`
        <tr>
          <td class="text-slate-500 font-mono">#${v.id}</td>
          <td class="font-semibold text-white">${v.name || 'Vehicle'}</td>
          <td>${v.brand || '—'}</td>
          <td><span class="text-xs text-slate-400">${v.type || '—'}</span></td>
          <td class="text-cyan-300 font-semibold">₹${Number(v.price || 0).toLocaleString()}</td>
          <td>
            <span class="status-badge ${statusClass}">${v.status || 'Available'}</span>
            ${bookedUsers ? `<span class="mt-1 block text-[11px] text-amber-300/80">Booked by: ${bookedUsers}</span>` : ''}
          </td>
          <td><span class="text-amber-300">★ ${Number(v.rating || 0).toFixed(1)}</span></td>
          <td>
            <div class="flex gap-2">
              <button onclick="editVehicle(${v.id})" class="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 transition">Edit</button>
              <button onclick="deleteVehicle(${v.id})" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Delete</button>
            </div>
          </td>
        </tr>
      `);
    } catch (rowErr) {
      // Skip a single bad row instead of blanking the entire fleet.
      console.warn('Skipping invalid fleet row:', v, rowErr);
    }
  });

  tbody.innerHTML = rows.join('') || '<tr><td colspan="8" class="text-center py-8 text-slate-500">No vehicles found.</td></tr>';

  try {
    document.getElementById('vehicleCountBadge').textContent = getVehiclesWithBookingStatus().length;
  } catch (e) {}
}

function openVehicleModal(vehicleData = null) {
  const modal = document.getElementById('vehicleModal');
  const title = document.getElementById('vehicleModalTitle');
  const form = document.getElementById('vehicleForm');
  form.reset();

  if (vehicleData) {
    title.textContent = 'Edit Vehicle';
    document.getElementById('vehicleFormId').value = vehicleData.id;
    document.getElementById('vfName').value = vehicleData.name;
    document.getElementById('vfBrand').value = vehicleData.brand;
    document.getElementById('vfType').value = vehicleData.type;
    document.getElementById('vfPrice').value = vehicleData.price;
    document.getElementById('vfStatus').value = vehicleData.status;
    document.getElementById('vfRating').value = vehicleData.rating;
    document.getElementById('vfFuel').value = vehicleData.fuel || 'Petrol';
    document.getElementById('vfTransmission').value = vehicleData.transmission || 'Manual';
    document.getElementById('vfSeats').value = vehicleData.seats || 5;
    document.getElementById('vfMileage').value = vehicleData.mileage || '';
  } else {
    title.textContent = 'Add Vehicle';
    document.getElementById('vehicleFormId').value = '';
    document.getElementById('vfStatus').value = 'Available';
    document.getElementById('vfType').value = 'Hatchback';
    document.getElementById('vfRating').value = '4.5';
    document.getElementById('vfFuel').value = 'Petrol';
    document.getElementById('vfTransmission').value = 'Manual';
    document.getElementById('vfSeats').value = '5';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeVehicleModal() {
  document.getElementById('vehicleModal').classList.add('hidden');
  document.getElementById('vehicleModal').classList.remove('flex');
}

function handleVehicleForm(e) {
  e.preventDefault();
  const id = document.getElementById('vehicleFormId').value;
  const data = {
    name: document.getElementById('vfName').value.trim(),
    brand: document.getElementById('vfBrand').value.trim(),
    type: document.getElementById('vfType').value,
    price: parseInt(document.getElementById('vfPrice').value),
    status: document.getElementById('vfStatus').value,
    rating: parseFloat(document.getElementById('vfRating').value) || 4.5,
    fuel: document.getElementById('vfFuel').value,
    transmission: document.getElementById('vfTransmission').value,
    seats: parseInt(document.getElementById('vfSeats').value) || 5,
    mileage: document.getElementById('vfMileage').value.trim() || '—'
  };

  if (!data.name || !data.brand || !data.price) {
    showToast('Please fill in all required fields.', 'error');
    return;
  }

  let vehicles = getVehicles();
  if (id) {
    // Edit existing
    const idx = vehicles.findIndex(v => v.id === parseInt(id));
    if (idx !== -1) {
      vehicles[idx] = { ...vehicles[idx], ...data };
      showToast(`"${data.name}" updated successfully!`, 'success');
    }
  } else {
    // Add new
    const newId = vehicles.length > 0 ? Math.max(...vehicles.map(v => v.id)) + 1 : 1;
    vehicles.push({ id: newId, ...data });
    showToast(`"${data.name}" added to fleet!`, 'success');
    // Add admin notification
    addAdminNotif('vehicle', 'Vehicle Added', `${data.name} has been added to the fleet.`);
  }

  saveVehicles(vehicles);
  closeVehicleModal();
  refreshVehiclesTable();
  refreshDashboardOverview();
  updateAdminSidebar();
}

function editVehicle(id) {
  const vehicles = getVehicles();
  const vehicle = vehicles.find(v => v.id === id);
  if (vehicle) openVehicleModal(vehicle);
}

function deleteVehicle(id) {
  if (!confirm('Are you sure you want to delete this vehicle?')) return;
  let vehicles = getVehicles();
  const vehicle = vehicles.find(v => v.id === id);
  vehicles = vehicles.filter(v => v.id !== id);
  saveVehicles(vehicles);
  refreshVehiclesTable();
  refreshDashboardOverview();
  updateAdminSidebar();
  if (vehicle) {
    showToast(`"${vehicle.name}" deleted.`, 'info');
    addAdminNotif('vehicle', 'Vehicle Removed', `${vehicle.name} has been removed from the fleet.`);
  }
}

// ============================================================
// BOOKINGS MANAGEMENT
// ============================================================

function refreshBookingsTable() {
  const bookings = getAllBookings();
  const tbody = document.getElementById('bookingsTableBody');

  if (bookings.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8" class="text-center py-8 text-slate-500">No bookings found.</td></tr>';
    return;
  }

  const sorted = [...bookings].sort((a, b) => {
    const da = new Date(a.createdAt || a.bookingDate || 0).getTime();
    const db = new Date(b.createdAt || b.bookingDate || 0).getTime();
    return db - da;
  });

tbody.innerHTML = sorted.map((b, i) => {
    const vehicle = getVehiclesWithBookingStatus().find(v => v.id === (b.vehicleId || b.car_id));
    const vName = vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle';
    const status = getBookingStatus(b);
    const statusColor = status === 'Pending' || status === 'Rented' ? 'status-rented'
      : status === 'Confirmed' || status === 'Completed' ? 'status-available'
      : status === 'Rejected' || status === 'Cancelled' ? 'status-limited'
      : status === 'Upcoming' ? 'status-priority'
      : 'status-priority';
    const pickup = b.pickupDate || b.pickup_date || '—';
    const ret = b.returnDate || b.return_date || '—';
    const cost = b.totalCost || b.total_cost || b.price || 0;

    // For pending bookings, show Approve/Reject buttons
    let actionButtons = '';
    if (status === 'Pending') {
      actionButtons = `
        <button onclick="approveBooking('${b.username}', ${b.id || i})" class="rounded-lg border border-emerald-500/30 px-3 py-1.5 text-xs text-emerald-300 hover:bg-emerald-500/10 transition">Approve</button>
        <button onclick="rejectBooking('${b.username}', ${b.id || i})" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Reject</button>
      `;
    } else {
      actionButtons = `<button onclick="deleteBooking('${b.username}', ${b.id || i})" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Delete</button>`;
    }

    return `
      <tr>
        <td class="text-slate-500 font-mono">#${i + 1}</td>
        <td class="font-semibold text-white">${b.username || 'Guest'}</td>
        <td>${vName}</td>
        <td class="text-xs">${pickup}</td>
        <td class="text-xs">${ret}</td>
        <td class="text-cyan-300 font-semibold">₹${cost.toLocaleString()}</td>
        <td><span class="status-badge ${statusColor}">${status}</span></td>
        <td>
          <div class="flex gap-2">${actionButtons}</div>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('bookingCountBadge').textContent = bookings.length;
}

function deleteBooking(username, bookingId) {
  if (!confirm('Delete this booking?')) return;
  const allBookings = getData(KEYS.BOOKINGS, {});
  if (allBookings[username]) {
    allBookings[username] = allBookings[username].filter((b, i) => (b.id || i) !== bookingId);
    setData(KEYS.BOOKINGS, allBookings);
  }
  refreshBookingsTable();
  refreshDashboardOverview();
  showToast('Booking deleted.', 'info');
}

// ============================================================
// BOOKING APPROVAL / REJECTION
// ============================================================

function setBookingStatus(username, bookingId, newStatus) {
  const allBookings = getData(KEYS.BOOKINGS, {});
  if (!allBookings[username]) return false;

  const idx = allBookings[username].findIndex((b, i) => (b.id || i) === bookingId);
  if (idx === -1) return false;

  allBookings[username][idx].status = newStatus;
  allBookings[username][idx].approvalStatus = newStatus;
  setData(KEYS.BOOKINGS, allBookings);

  // Notify the user via their notification list
  const allNotifs = getData(KEYS.USER_NOTIFICATIONS, {});
  if (!allNotifs[username]) allNotifs[username] = [];
  const vehicle = allBookings[username][idx].vehicleName || 'your vehicle';
  allNotifs[username].unshift({
    id: Date.now(),
    type: 'booking',
    title: newStatus === 'Confirmed' ? 'Booking Confirmed! 🎉' : 'Booking Rejected',
    message: newStatus === 'Confirmed'
      ? `Great news! Your booking for ${vehicle} has been approved by the admin.`
      : `Unfortunately, your booking for ${vehicle} was rejected by the admin.`,
    time: new Date().toISOString(),
    read: false
  });
  setData(KEYS.USER_NOTIFICATIONS, allNotifs);

  return true;
}

function approveBooking(username, bookingId) {
  const vehicle = findBookingVehicleName(username, bookingId);
  if (!confirm(`Approve this booking for ${vehicle || 'the vehicle'}?`)) return;

  const updated = setBookingStatus(username, bookingId, 'Confirmed');
  if (updated) {
    refreshBookingsTable();
    refreshDashboardOverview();
    showToast('Booking approved!', 'success');
    addAdminNotif('booking', 'Booking Approved', `${username}'s booking for ${vehicle || 'a vehicle'} was approved.`);
  } else {
    showToast('Could not find the booking.', 'error');
  }
}

function rejectBooking(username, bookingId) {
  const vehicle = findBookingVehicleName(username, bookingId);
  if (!confirm(`Reject this booking for ${vehicle || 'the vehicle'}?`)) return;

  const updated = setBookingStatus(username, bookingId, 'Rejected');
  if (updated) {
    refreshBookingsTable();
    refreshDashboardOverview();
    showToast('Booking rejected.', 'info');
    addAdminNotif('booking', 'Booking Rejected', `${username}'s booking for ${vehicle || 'a vehicle'} was rejected.`);
  } else {
    showToast('Could not find the booking.', 'error');
  }
}

function findBookingVehicleName(username, bookingId) {
  const allBookings = getData(KEYS.BOOKINGS, {});
  const bookings = allBookings[username] || [];
  const b = bookings.find((item, i) => (item.id || i) === bookingId);
  return b ? (b.vehicleName || 'a vehicle') : 'a vehicle';
}

// ============================================================
// USERS MANAGEMENT
// ============================================================

function refreshUsersTable() {
  const users = getUsers();
  const tbody = document.getElementById('usersTableBody');
  const entries = Object.entries(users);

  if (entries.length === 0) {
    tbody.innerHTML = '<tr><td colspan="7" class="text-center py-8 text-slate-500">No registered users.</td></tr>';
    return;
  }

  const allBookings = getData(KEYS.BOOKINGS, {});

  tbody.innerHTML = entries.map(([username, user]) => {
    const userBookings = allBookings[username] || [];
    const totalSpent = userBookings.reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);
    const joinDate = user.createdAt ? new Date(user.createdAt).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : '—';
    return `
      <tr>
        <td class="font-semibold text-white">${username}</td>
        <td>${user.displayName || username}</td>
        <td><span class="status-badge ${user.membership === 'Premium' ? 'status-priority' : user.membership === 'VIP' ? 'status-rented' : 'status-available'}">${user.membership || 'Standard'}</span></td>
        <td class="text-xs text-slate-400">${joinDate}</td>
        <td class="text-center">${userBookings.length}</td>
        <td class="text-cyan-300">₹${totalSpent.toLocaleString()}</td>
        <td>
          <button onclick="deleteUser('${username}')" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Delete</button>
        </td>
      </tr>
    `;
  }).join('');

  document.getElementById('userCountBadge').textContent = entries.length;
}

function deleteUser(username) {
  if (!confirm(`Delete user "${username}" and all their data?`)) return;
  let users = getUsers();
  delete users[username];
  setData(KEYS.USERS, users);
  // Clean up user data
  ['bookings', 'wishlist', 'saved_vehicles', 'searches', 'notifications'].forEach(key => {
    const data = getData(`vrent_${key}`, {});
    delete data[username];
    setData(`vrent_${key}`, data);
  });
  refreshUsersTable();
  refreshDashboardOverview();
  updateAdminSidebar();
  showToast(`User "${username}" deleted.`, 'info');
}

// ============================================================
// WAITLIST MANAGEMENT
// ============================================================

function refreshWaitlistSection() {
  // Simulate waitlist from bookings with "Priority" vehicles
  const bookings = getAllBookings();
  const vehicles = getVehicles();
  const priorityVehicles = vehicles.filter(v => v.status === 'Priority');
  const waitlistEntries = bookings.filter(b => {
    const v = vehicles.find(v => v.id === (b.vehicleId || b.car_id));
    return v && v.status === 'Priority';
  });

  document.getElementById('waitlistTotalCount').textContent = waitlistEntries.length;
  document.getElementById('waitlistVipCount').textContent = waitlistEntries.filter(b => {
    const users = getUsers();
    const u = users[b.username];
    return u && (u.membership === 'VIP' || u.membership === 'Premium');
  }).length;
  document.getElementById('waitlistAvgTime').textContent = waitlistEntries.length > 0 ? `${Math.floor(Math.random() * 60) + 30}m` : '0m';

  const queue = document.getElementById('waitlistQueue');
  if (waitlistEntries.length === 0) {
    queue.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-6 text-center text-sm text-slate-500">No waitlist entries.</div>';
    return;
  }

  queue.innerHTML = waitlistEntries.map((b, i) => {
    const vehicle = vehicles.find(v => v.id === (b.vehicleId || b.car_id));
    const users = getUsers();
    const u = users[b.username];
    const priority = u && u.membership === 'Premium' ? 'Premium' : u && u.membership === 'VIP' ? 'VIP' : 'Standard';
    const priorityClass = priority === 'Premium' ? 'status-priority' : priority === 'VIP' ? 'status-rented' : 'status-available';
    const date = b.createdAt || b.bookingDate;
    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '—';
    return `
      <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-800/80 text-sm font-semibold text-white">${i + 1}</div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-white">${b.username || 'Guest'}</p>
          <p class="text-xs text-slate-400">${vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle'} • ${formattedDate}</p>
        </div>
        <span class="status-badge ${priorityClass}">${priority}</span>
        <button onclick="removeWaitlistEntry('${b.username}', ${b.id || i})" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Remove</button>
      </div>
    `;
  }).join('');
}

function removeWaitlistEntry(username, bookingId) {
  if (!confirm('Remove this entry from waitlist?')) return;
  showToast('Waitlist entry removed.', 'info');
  refreshWaitlistSection();
}

function clearWaitlist() {
  if (!confirm('Clear entire waitlist?')) return;
  showToast('Waitlist cleared.', 'info');
  refreshWaitlistSection();
}

// ============================================================
// REVIEWS MANAGEMENT (CRUD)
// ============================================================

function refreshReviewsTable() {
  const reviews = getReviews();
  const tbody = document.getElementById('reviewsTableBody');

  if (reviews.length === 0) {
    tbody.innerHTML = '<tr><td colspan="6" class="text-center py-8 text-slate-500">No reviews found.</td></tr>';
    return;
  }

  tbody.innerHTML = reviews.map(r => {
    const statusClass = r.status === 'Published' ? 'status-available' : r.status === 'Pending' ? 'status-rented' : 'status-limited';
    return `
      <tr>
        <td class="font-semibold text-white">${r.name}</td>
        <td class="text-xs text-slate-400">${r.role}</td>
        <td class="max-w-xs truncate text-slate-300">"${r.quote}"</td>
        <td><span class="status-badge ${statusClass}">${r.status}</span></td>
        <td class="text-xs text-slate-400">${r.date || '—'}</td>
        <td>
          <div class="flex gap-2">
            <button onclick="editReview(${r.id})" class="rounded-lg border border-white/10 px-3 py-1.5 text-xs text-slate-300 hover:text-white hover:bg-white/5 transition">Edit</button>
            <button onclick="deleteReview(${r.id})" class="rounded-lg border border-rose-500/30 px-3 py-1.5 text-xs text-rose-300 hover:bg-rose-500/10 transition">Delete</button>
          </div>
        </td>
      </tr>
    `;
  }).join('');
}

function openReviewModal(reviewData = null) {
  const modal = document.getElementById('reviewModal');
  const title = document.getElementById('reviewModalTitle');
  const form = document.getElementById('reviewForm');
  form.reset();

  if (reviewData) {
    title.textContent = 'Edit Review';
    document.getElementById('reviewFormId').value = reviewData.id;
    document.getElementById('rfName').value = reviewData.name;
    document.getElementById('rfRole').value = reviewData.role;
    document.getElementById('rfQuote').value = reviewData.quote;
    document.getElementById('rfStatus').value = reviewData.status;
  } else {
    title.textContent = 'Add Review';
    document.getElementById('reviewFormId').value = '';
    document.getElementById('rfStatus').value = 'Published';
  }

  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeReviewModal() {
  document.getElementById('reviewModal').classList.add('hidden');
  document.getElementById('reviewModal').classList.remove('flex');
}

function handleReviewForm(e) {
  e.preventDefault();
  const id = document.getElementById('reviewFormId').value;
  const data = {
    name: document.getElementById('rfName').value.trim(),
    role: document.getElementById('rfRole').value.trim(),
    quote: document.getElementById('rfQuote').value.trim(),
    status: document.getElementById('rfStatus').value
  };

  if (!data.name || !data.quote) {
    showToast('Please fill in required fields.', 'error');
    return;
  }

  let reviews = getReviews();
  if (id) {
    const idx = reviews.findIndex(r => r.id === parseInt(id));
    if (idx !== -1) {
      reviews[idx] = { ...reviews[idx], ...data };
      showToast('Review updated!', 'success');
    }
  } else {
    const newId = reviews.length > 0 ? Math.max(...reviews.map(r => r.id)) + 1 : 1;
    reviews.push({ id: newId, ...data, date: new Date().toISOString().split('T')[0] });
    showToast('Review added!', 'success');
  }

  saveReviews(reviews);
  closeReviewModal();
  refreshReviewsTable();
}

function editReview(id) {
  const reviews = getReviews();
  const review = reviews.find(r => r.id === id);
  if (review) openReviewModal(review);
}

function deleteReview(id) {
  if (!confirm('Delete this review?')) return;
  let reviews = getReviews().filter(r => r.id !== id);
  saveReviews(reviews);
  refreshReviewsTable();
  showToast('Review deleted.', 'info');
}

// ============================================================
// REVENUE SECTION
// ============================================================

function refreshRevenueSection() {
  const bookings = getAllBookings();
  const totalRevenue = bookings.reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);
  const now = new Date();
  const monthlyRevenue = bookings.filter(b => {
    const d = new Date(b.createdAt || b.bookingDate || 0);
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);
  const avgBooking = bookings.length > 0 ? Math.round(totalRevenue / bookings.length) : 0;
  const pending = bookings.filter(b => {
    const status = getBookingStatus(b);
    return status === 'Pending' || status === 'Upcoming';
  }).reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);

  document.getElementById('revTotalRevenue').textContent = `₹${totalRevenue.toLocaleString()}`;
  document.getElementById('revMonthlyRevenue').textContent = `₹${monthlyRevenue.toLocaleString()}`;
  document.getElementById('revAvgBooking').textContent = `₹${avgBooking.toLocaleString()}`;
  document.getElementById('revPending').textContent = `₹${pending.toLocaleString()}`;

  initRevenueChart(bookings);
}

function initRevenueChart(bookings) {
  const canvas = document.getElementById('revenueChart');
  if (!canvas) return;
  if (revenueChart) { revenueChart.destroy(); revenueChart = null; }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData = new Array(12).fill(0);
  bookings.forEach(b => {
    const d = new Date(b.createdAt || b.bookingDate || 0);
    const month = d.getMonth();
    monthlyData[month] += (b.totalCost || b.total_cost || b.price || 0);
  });

  revenueChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Revenue (₹)',
        data: monthlyData,
        backgroundColor: 'rgba(96, 165, 250, 0.6)',
        borderColor: '#60a5fa',
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        y: { beginAtZero: true, ticks: { color: '#94a3b8', callback: v => '₹' + v.toLocaleString() }, grid: { color: 'rgba(255,255,255,0.06)' } },
        x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
      }
    }
  });
}

// ============================================================
// ANALYTICS SECTION
// ============================================================

function refreshAnalyticsSection() {
  const bookings = getAllBookings();
  const vehicles = getVehiclesWithBookingStatus();

  // 1. Monthly Revenue Chart (Line)
  initAnalyticsRevenueChart(bookings);

  // 2. Most Booked Vehicles Chart (Bar)
  initMostBookedChart(bookings, vehicles);

  // 3. Vehicle Category Distribution (Doughnut)
  initCategoryDistChart(vehicles);

  // 4. Latest Bookings
  refreshLatestBookingsAnalytics(bookings);
}

function initAnalyticsRevenueChart(bookings) {
  const canvas = document.getElementById('analyticsRevenueChart');
  if (!canvas) return;
  if (analyticsRevenueChart) { analyticsRevenueChart.destroy(); analyticsRevenueChart = null; }

  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyData = new Array(12).fill(0);
  bookings.forEach(b => {
    const d = new Date(b.createdAt || b.bookingDate || 0);
    monthlyData[d.getMonth()] += (b.totalCost || b.total_cost || b.price || 0);
  });

  analyticsRevenueChart = new Chart(canvas, {
    type: 'line',
    data: {
      labels: months,
      datasets: [{
        label: 'Monthly Revenue',
        data: monthlyData,
        borderColor: '#8b5cf6',
        backgroundColor: 'rgba(139, 92, 246, 0.1)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#8b5cf6',
        pointRadius: 4,
        pointHoverRadius: 6,
        borderWidth: 3
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: {
        legend: { labels: { color: '#94a3b8' } }
      },
      scales: {
        y: { beginAtZero: true, ticks: { color: '#94a3b8', callback: v => '₹' + v.toLocaleString() }, grid: { color: 'rgba(255,255,255,0.06)' } },
        x: { ticks: { color: '#94a3b8' }, grid: { display: false } }
      }
    }
  });
}

function initMostBookedChart(bookings, vehicles) {
  const canvas = document.getElementById('mostBookedChart');
  if (!canvas) return;
  if (mostBookedChart) { mostBookedChart.destroy(); mostBookedChart = null; }

  const bookingCounts = {};
  bookings.forEach(b => {
    const vid = b.vehicleId || b.car_id;
    bookingCounts[vid] = (bookingCounts[vid] || 0) + 1;
  });

  const sorted = Object.entries(bookingCounts).sort((a, b) => b[1] - a[1]).slice(0, 8);
  const labels = sorted.map(([vid]) => {
    const v = vehicles.find(v => v.id === parseInt(vid));
    return v ? `${v.brand} ${v.name}` : `Vehicle #${vid}`;
  });
  const data = sorted.map(([, count]) => count);

  if (labels.length === 0) { labels.push('No Data'); data.push(1); }

  mostBookedChart = new Chart(canvas, {
    type: 'bar',
    data: {
      labels,
      datasets: [{
        label: 'Bookings',
        data,
        backgroundColor: ['rgba(251,191,36,0.7)', 'rgba(96,165,250,0.7)', 'rgba(52,211,153,0.7)', 'rgba(244,114,182,0.7)', 'rgba(139,92,246,0.7)', 'rgba(251,191,36,0.7)', 'rgba(34,211,238,0.7)', 'rgba(248,113,113,0.7)'],
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      indexAxis: 'y',
      plugins: { legend: { display: false } },
      scales: {
        y: { ticks: { color: '#94a3b8', font: { size: 10 } }, grid: { display: false } },
        x: { beginAtZero: true, ticks: { color: '#94a3b8', stepSize: 1 }, grid: { color: 'rgba(255,255,255,0.06)' } }
      }
    }
  });
}

function initCategoryDistChart(vehicles) {
  const canvas = document.getElementById('categoryDistChart');
  if (!canvas) return;
  if (categoryDistChart) { categoryDistChart.destroy(); categoryDistChart = null; }

  const typeCounts = {};
  vehicles.forEach(v => { typeCounts[v.type] = (typeCounts[v.type] || 0) + 1; });
  const labels = Object.keys(typeCounts);
  const data = labels.map(l => typeCounts[l]);
  const colors = ['rgba(96,165,250,0.8)', 'rgba(52,211,153,0.8)', 'rgba(251,191,36,0.8)', 'rgba(139,92,246,0.8)', 'rgba(244,114,182,0.8)'];
  const borderColors = ['#60a5fa', '#34d399', '#fbbf24', '#8b5cf6', '#f472b6'];

  categoryDistChart = new Chart(canvas, {
    type: 'doughnut',
    data: {
      labels,
      datasets: [{
        data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: borderColors.slice(0, labels.length),
        borderWidth: 2,
        hoverOffset: 10
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      cutout: '60%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: { color: '#94a3b8', padding: 12, usePointStyle: true, pointStyleWidth: 10 }
        }
      }
    }
  });
}

function refreshLatestBookingsAnalytics(bookings) {
  const list = document.getElementById('latestBookingsAnalytics');
  const sorted = [...bookings].sort((a, b) => {
    const da = new Date(a.createdAt || a.bookingDate || 0).getTime();
    const db = new Date(b.createdAt || b.bookingDate || 0).getTime();
    return db - da;
  }).slice(0, 10);

  if (sorted.length === 0) {
    list.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-4 text-center text-sm text-slate-500">No bookings yet.</div>';
    return;
  }

list.innerHTML = sorted.map(b => {
    const vehicle = getVehiclesWithBookingStatus().find(v => v.id === (b.vehicleId || b.car_id));
    const vName = vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle';
    const date = b.bookingDate || b.pickup_date || b.createdAt;
    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }) : '—';
    const cost = b.totalCost || b.total_cost || b.price || 0;
    return `
      <div class="flex items-center gap-3 rounded-2xl border border-white/10 bg-slate-950/40 p-3">
        <div class="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-500/20 text-base">🚗</div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-white truncate">${vName}</p>
          <p class="text-xs text-slate-500">${b.username || 'Guest'} • ${formattedDate}</p>
        </div>
        <span class="text-xs font-semibold text-cyan-300">₹${cost.toLocaleString()}</span>
      </div>
    `;
  }).join('');
}

// ============================================================
// ADMIN NOTIFICATIONS
// ============================================================

function addAdminNotif(type, title, message) {
  const notifs = getAdminNotifs();
  notifs.unshift({
    id: Date.now(),
    type: type || 'system',
    title: title || 'Notification',
    message: message || '',
    time: new Date().toISOString(),
    read: false
  });
  saveAdminNotifs(notifs);
  updateAdminTopBar();
}

function refreshAdminNotifications() {
  const notifs = getAdminNotifs();
  const list = document.getElementById('adminNotificationsList');

  if (notifs.length === 0) {
    list.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center"><span class="text-4xl block mb-3">🔔</span><p class="text-slate-400 font-medium">No notifications yet</p></div>';
    return;
  }

  const typeIcons = { vehicle: '🚗', booking: '📋', user: '👤', review: '⭐', system: '🔧', warning: '⚠️' };

  list.innerHTML = [...notifs].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).map(n => {
    const timeAgo = getTimeAgo(n.time);
    const icon = typeIcons[n.type] || '🔔';
    const readClass = n.read ? 'opacity-60' : 'border-l-2 border-l-purple-400';
    return `
      <div class="glass-card rounded-2xl p-4 flex items-start gap-4 ${readClass} ${n.read ? '' : 'bg-purple-500/5'}" onclick="adminMarkNotifRead(${n.id})">
        <span class="text-2xl shrink-0 mt-1">${icon}</span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-white">${n.title}</p>
          <p class="text-xs text-slate-400 mt-0.5">${n.message}</p>
          <p class="text-[10px] text-slate-600 mt-2">${timeAgo}</p>
        </div>
        <button onclick="event.stopPropagation(); adminDeleteNotif(${n.id})" class="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-500 hover:text-rose-300 transition shrink-0">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-3.5 w-3.5" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
        </button>
      </div>
    `;
  }).join('');
}

function getTimeAgo(time) {
  const diff = Date.now() - new Date(time).getTime();
  const mins = Math.floor(diff / 60000);
  if (mins < 1) return 'Just now';
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 7) return `${days}d ago`;
  const weeks = Math.floor(days / 7);
  return `${weeks}w ago`;
}

function adminMarkNotifRead(notifId) {
  let notifs = getAdminNotifs();
  notifs = notifs.map(n => n.id === notifId ? { ...n, read: true } : n);
  saveAdminNotifs(notifs);
  refreshAdminNotifications();
  updateAdminTopBar();
}

function adminDeleteNotif(notifId) {
  let notifs = getAdminNotifs().filter(n => n.id !== notifId);
  saveAdminNotifs(notifs);
  refreshAdminNotifications();
  updateAdminTopBar();
}

function adminMarkAllNotifsRead() {
  let notifs = getAdminNotifs().map(n => ({ ...n, read: true }));
  saveAdminNotifs(notifs);
  refreshAdminNotifications();
  updateAdminTopBar();
  showToast('All notifications marked as read.', 'info');
}

function clearAdminNotifs() {
  if (!confirm('Clear all admin notifications?')) return;
  saveAdminNotifs([]);
  refreshAdminNotifications();
  updateAdminTopBar();
  showToast('Notifications cleared.', 'info');
}

// ============================================================
// SETTINGS
// ============================================================

function changeAdminPassword() {
  const currentPw = document.getElementById('settingsCurrentAdminPw').value;
  const newPw = document.getElementById('settingsNewAdminPw').value;

  if (!currentPw || !newPw) {
    showToast('Please fill in both password fields.', 'error');
    return;
  }
  if (currentPw !== ADMIN_CREDENTIALS.password) {
    showToast('Current password is incorrect.', 'error');
    return;
  }
  if (newPw.length < 6) {
    showToast('New password must be at least 6 characters.', 'error');
    return;
  }

  ADMIN_CREDENTIALS.password = newPw;
  document.getElementById('settingsCurrentAdminPw').value = '';
  document.getElementById('settingsNewAdminPw').value = '';
  showToast('Admin password changed successfully!', 'success');
  addAdminNotif('system', 'Password Changed', 'Admin password was updated.');
}

function resetAllData() {
  if (!confirm('Are you sure you want to reset ALL data? This cannot be undone.')) return;
  if (!confirm('This will delete all vehicles, bookings, users, reviews, and notifications. Continue?')) return;

  localStorage.removeItem(KEYS.VEHICLES);
  localStorage.removeItem(KEYS.REVIEWS);
  localStorage.removeItem(KEYS.NOTIFICATIONS);
  localStorage.removeItem(KEYS.USERS);
  localStorage.removeItem(KEYS.BOOKINGS);
  localStorage.removeItem(KEYS.WISHLIST);
  localStorage.removeItem(KEYS.SAVED_VEHICLES);
  localStorage.removeItem(KEYS.SEARCHES);
  localStorage.removeItem(KEYS.USER_NOTIFICATIONS);

  // Re-initialize defaults
  setData(KEYS.VEHICLES, DEFAULT_VEHICLES);
  setData(KEYS.REVIEWS, DEFAULT_REVIEWS);

  showToast('All data has been reset.', 'warning');
  refreshAdminDashboard();
  addAdminNotif('warning', 'Data Reset', 'All application data was reset by admin.');
}

// ============================================================
// GLOBAL DASHBOARD REFRESH
// ============================================================

function refreshAdminDashboard() {
  if (!adminUser) return;
  updateAdminSidebar();
  updateAdminTopBar();
  refreshDashboardOverview();
}

// ============================================================
// INITIALIZATION
// ============================================================

function initAdminDashboard() {
  // Admin login form
  document.getElementById('adminLoginForm').addEventListener('submit', handleAdminLogin);

  // Vehicle form
  document.getElementById('vehicleForm').addEventListener('submit', handleVehicleForm);

  // Review form
  document.getElementById('reviewForm').addEventListener('submit', handleReviewForm);

  // Check auth
  checkAdminAuth();

  // Handle sidebar width on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.add('hidden');
    }
  });

  // Seed admin notifications on first load
  const notifs = getAdminNotifs();
  if (notifs.length === 0) {
    addAdminNotif('system', 'Admin Dashboard Ready', 'V-Rent Admin Dashboard is now active and monitoring.');
    addAdminNotif('vehicle', 'Fleet Loaded', `${getVehicles().length} vehicles are available in the fleet.`);
  }
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initAdminDashboard);
} else {
  initAdminDashboard();
}
