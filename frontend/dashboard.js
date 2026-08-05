// ============================================================
// V-RENT USER DASHBOARD — Complete Logic
// Privacy-first registration (username + password only)
// All data is stored in localStorage
// ============================================================

// --- Dashboard State ---
let currentUser = null;
let dashboardData = null;
let chartsInitialized = false;
let bookingTrendsChart = null;
let vehiclePrefsChart = null;

// --- Keys for localStorage ---
const KEYS = {
  USERS: 'vrent_users',
  CURRENT_USER: 'vrent_current_user',
  BOOKINGS: 'vrent_bookings',
  WISHLIST: 'vrent_wishlist',
  SAVED_VEHICLES: 'vrent_saved_vehicles',
  SEARCHES: 'vrent_searches',
  NOTIFICATIONS: 'vrent_notifications',
  DASHBOARD: 'vrent_dashboard_data'
};

// --- Vehicle Catalog (shared with catalog.js for reference) ---
const DASHBOARD_VEHICLES = [
  { id: 1, name: 'Swift', brand: 'Maruti Suzuki', type: 'Hatchback', price: 1800, rating: 4.6, image: '🚗' },
  { id: 2, name: 'Baleno', brand: 'Maruti Suzuki', type: 'Hatchback', price: 2000, rating: 4.7, image: '🚗' },
  { id: 3, name: 'City', brand: 'Honda', type: 'Sedan', price: 2600, rating: 4.8, image: '🚙' },
  { id: 4, name: 'Creta', brand: 'Hyundai', type: 'SUV', price: 3200, rating: 4.5, image: '🛻' },
  { id: 5, name: 'Thar', brand: 'Mahindra', type: 'SUV', price: 4200, rating: 4.9, image: '🛻' },
  { id: 6, name: 'XUV700', brand: 'Mahindra', type: 'SUV', price: 4100, rating: 4.8, image: '🛻' },
  { id: 7, name: 'Innova Hycross', brand: 'Toyota', type: 'Luxury', price: 5000, rating: 4.9, image: '🏎️' },
  { id: 8, name: 'Fortuner', brand: 'Toyota', type: 'Luxury', price: 6200, rating: 4.8, image: '🏎️' },
  { id: 9, name: 'Nexon', brand: 'Tata', type: 'SUV', price: 2400, rating: 4.4, image: '🛻' },
  { id: 10, name: 'Harrier', brand: 'Tata', type: 'SUV', price: 3400, rating: 4.6, image: '🛻' },
  { id: 11, name: '3 Series', brand: 'BMW', type: 'Luxury', price: 7800, rating: 4.9, image: '🏎️' },
  { id: 12, name: 'A4', brand: 'Audi', type: 'Luxury', price: 7600, rating: 4.8, image: '🏎️' },
  { id: 13, name: 'C-Class', brand: 'Mercedes-Benz', type: 'Luxury', price: 8100, rating: 4.9, image: '🏎️' },
  { id: 14, name: 'Classic 350', brand: 'Royal Enfield', type: 'Bike', price: 1200, rating: 4.7, image: '🏍️' },
  { id: 15, name: 'Himalayan', brand: 'Royal Enfield', type: 'Bike', price: 1500, rating: 4.8, image: '🏍️' },
  { id: 16, name: 'Duke 390', brand: 'KTM', type: 'Bike', price: 1800, rating: 4.7, image: '🏍️' },
  { id: 17, name: 'Apache RTR 310', brand: 'TVS', type: 'Bike', price: 1700, rating: 4.6, image: '🏍️' },
  { id: 18, name: 'R15', brand: 'Yamaha', type: 'Bike', price: 1600, rating: 4.8, image: '🏍️' }
];

const VEHICLE_TYPES = ['Hatchback', 'Sedan', 'SUV', 'Luxury', 'Bike'];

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

function getUsers() { return getData(KEYS.USERS, {}); }
function saveUsers(users) { setData(KEYS.USERS, users); }

function getCurrentUser() { return getData(KEYS.CURRENT_USER); }
function saveCurrentUser(user) { setData(KEYS.CURRENT_USER, user); }

function getBookings(username) {
  const allBookings = getData(KEYS.BOOKINGS, {});
  return allBookings[username] || [];
}
function saveBookings(username, bookings) {
  const allBookings = getData(KEYS.BOOKINGS, {});
  allBookings[username] = bookings;
  setData(KEYS.BOOKINGS, allBookings);
}

function getWishlist(username) {
  const allWishlists = getData(KEYS.WISHLIST, {});
  return allWishlists[username] || [];
}
function saveWishlist(username, list) {
  const allWishlists = getData(KEYS.WISHLIST, {});
  allWishlists[username] = list;
  setData(KEYS.WISHLIST, allWishlists);
}

function getSavedVehicles(username) {
  const allSaved = getData(KEYS.SAVED_VEHICLES, {});
  return allSaved[username] || [];
}
function saveSavedVehicles(username, list) {
  const allSaved = getData(KEYS.SAVED_VEHICLES, {});
  allSaved[username] = list;
  setData(KEYS.SAVED_VEHICLES, allSaved);
}

function getSearches(username) {
  const allSearches = getData(KEYS.SEARCHES, {});
  return allSearches[username] || [];
}
function saveSearches(username, list) {
  const allSearches = getData(KEYS.SEARCHES, {});
  allSearches[username] = list;
  setData(KEYS.SEARCHES, allSearches);
}

function getNotifications(username) {
  const allNotifs = getData(KEYS.NOTIFICATIONS, {});
  return allNotifs[username] || [];
}
function saveNotifications(username, list) {
  const allNotifs = getData(KEYS.NOTIFICATIONS, {});
  allNotifs[username] = list;
  setData(KEYS.NOTIFICATIONS, allNotifs);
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

  const icons = {
    success: '✓',
    error: '✕',
    info: 'ℹ',
    warning: '⚠'
  };

  const toast = document.createElement('div');
  toast.className = `pointer-events-auto glass-strong rounded-2xl border px-5 py-3.5 shadow-2xl flex items-center gap-3 animate-slideUp ${colors[type] || colors.info}`;
  toast.style.animation = 'slideUp 0.4s ease forwards';
  toast.innerHTML = `
    <span class="flex h-7 w-7 items-center justify-center rounded-full bg-white/10 text-sm font-bold">${icons[type] || icons.info}</span>
    <span class="text-sm font-medium flex-1">${message}</span>
    <button onclick="this.closest('[id]')?.remove() || this.parentElement.remove()" class="opacity-50 hover:opacity-100 transition text-lg leading-none">&times;</button>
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
const styleSheet = document.createElement('style');
styleSheet.textContent = `
  @keyframes slideUp {
    from { opacity: 0; transform: translateX(100px) translateY(10px); }
    to { opacity: 1; transform: translateX(0) translateY(0); }
  }
`;
document.head.appendChild(styleSheet);

// ============================================================
// AUTH SYSTEM
// ============================================================

function checkAuth() {
  currentUser = getCurrentUser();
  if (currentUser && getUsers()[currentUser.username]) {
    showDashboard();
    refreshDashboard();
    checkBookingStatusUpdates();
    return true;
  }
  showAuth();
  return false;
}

function showAuth() {
  document.getElementById('authContainer').classList.remove('hidden');
  document.getElementById('dashboardContainer').classList.add('hidden');
}

function showDashboard() {
  document.getElementById('authContainer').classList.add('hidden');
  document.getElementById('dashboardContainer').classList.remove('hidden');
  updateSidebarUser();
  updateTopBar();
}

function switchAuthTab(tab) {
  const loginTab = document.getElementById('loginTab');
  const registerTab = document.getElementById('registerTab');
  const loginForm = document.getElementById('loginForm');
  const registerForm = document.getElementById('registerForm');
  
  if (tab === 'login') {
    loginTab.className = 'flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20';
    registerTab.className = 'flex-1 rounded-xl py-2.5 text-sm font-semibold text-slate-400 transition-all duration-300';
    loginForm.classList.remove('hidden');
    registerForm.classList.add('hidden');
    document.getElementById('loginError').classList.add('hidden');
  } else {
    registerTab.className = 'flex-1 rounded-xl py-2.5 text-sm font-semibold transition-all duration-300 bg-gradient-to-r from-blue-500 to-cyan-400 text-white shadow-lg shadow-blue-500/20';
    loginTab.className = 'flex-1 rounded-xl py-2.5 text-sm font-semibold text-slate-400 transition-all duration-300';
    registerForm.classList.remove('hidden');
    loginForm.classList.add('hidden');
    document.getElementById('registerStatus').textContent = '';
  }
}

// --- Register ---
function handleRegister(e) {
  e.preventDefault();
  
  const username = document.getElementById('registerUsername').value.trim();
  const password = document.getElementById('registerPassword').value;
  const confirmPassword = document.getElementById('registerConfirmPassword').value;
  const statusEl = document.getElementById('registerStatus');
  
  // Validation
  if (!username || username.length < 3) {
    statusEl.textContent = 'Username must be at least 3 characters.';
    statusEl.className = 'text-center text-sm text-rose-400';
    return;
  }
  
  if (!password || password.length < 6) {
    statusEl.textContent = 'Password must be at least 6 characters.';
    statusEl.className = 'text-center text-sm text-rose-400';
    return;
  }
  
  if (password !== confirmPassword) {
    statusEl.textContent = 'Passwords do not match.';
    statusEl.className = 'text-center text-sm text-rose-400';
    return;
  }
  
  const users = getUsers();
  
  if (users[username]) {
    statusEl.textContent = 'Username already exists. Please choose another.';
    statusEl.className = 'text-center text-sm text-rose-400';
    return;
  }
  
  // Create user — privacy first: no email, no phone
  const user = {
    username,
    password, // In production, use bcrypt hashing
    displayName: username,
    membership: 'Standard',
    createdAt: new Date().toISOString(),
    preferences: {
      emailNotifications: true,
      smsAlerts: false
    }
  };
  
  users[username] = user;
  saveUsers(users);
  currentUser = user;
  saveCurrentUser(user);
  
  statusEl.textContent = 'Account created successfully! Redirecting...';
  statusEl.className = 'text-center text-sm text-emerald-400 font-medium';
  
  // Seed welcome notification
  const notifs = getNotifications(username);
  notifs.unshift({
    id: Date.now(),
    type: 'welcome',
    title: 'Welcome to V-Rent!',
    message: 'Your privacy-first account has been created. Start exploring premium vehicles!',
    time: new Date().toISOString(),
    read: false
  });
  saveNotifications(username, notifs);
  
  setTimeout(() => {
    showDashboard();
    refreshDashboard();
    showToast('Welcome to V-Rent, ' + username + '!', 'success');
  }, 800);
}

// --- Login ---
function handleLogin(e) {
  e.preventDefault();
  
  const username = document.getElementById('loginUsername').value.trim();
  const password = document.getElementById('loginPassword').value;
  const errorEl = document.getElementById('loginError');
  
  const users = getUsers();
  const user = users[username];
  
  if (!user || user.password !== password) {
    errorEl.textContent = 'Invalid username or password.';
    errorEl.classList.remove('hidden');
    return;
  }
  
  errorEl.classList.add('hidden');
  currentUser = user;
  saveCurrentUser(user);
  
  showDashboard();
  refreshDashboard();
  showToast('Welcome back, ' + username + '!', 'success');
}

// --- Logout ---
function logout() {
  currentUser = null;
  localStorage.removeItem(KEYS.CURRENT_USER);
  showAuth();
  
  // Destroy charts
  if (bookingTrendsChart) { bookingTrendsChart.destroy(); bookingTrendsChart = null; }
  if (vehiclePrefsChart) { vehiclePrefsChart.destroy(); vehiclePrefsChart = null; }
  chartsInitialized = false;
  
  showToast('Logged out successfully.', 'info');
}

// --- Delete Account ---
function deleteAccount() {
  if (!currentUser) return;
  
  if (!confirm('Are you sure you want to delete your account? This action cannot be undone.')) return;
  if (!confirm('All your data including bookings, wishlist, and history will be permanently removed. Continue?')) return;
  
  const username = currentUser.username;
  const users = getUsers();
  delete users[username];
  saveUsers(users);
  
  // Clean up user data
  const allBookings = getData(KEYS.BOOKINGS, {});
  delete allBookings[username];
  setData(KEYS.BOOKINGS, allBookings);
  
  const allWishlists = getData(KEYS.WISHLIST, {});
  delete allWishlists[username];
  setData(KEYS.WISHLIST, allWishlists);
  
  const allSaved = getData(KEYS.SAVED_VEHICLES, {});
  delete allSaved[username];
  setData(KEYS.SAVED_VEHICLES, allSaved);
  
  const allSearches = getData(KEYS.SEARCHES, {});
  delete allSearches[username];
  setData(KEYS.SEARCHES, allSearches);
  
  const allNotifs = getData(KEYS.NOTIFICATIONS, {});
  delete allNotifs[username];
  setData(KEYS.NOTIFICATIONS, allNotifs);
  
  logout();
  showToast('Account deleted successfully.', 'info');
}

// ============================================================
// SIDEBAR / NAVIGATION
// ============================================================

function navigateTo(section) {
  // Hide all sections
  document.querySelectorAll('.dashboard-section').forEach(el => el.classList.add('hidden'));
  
  // Show target section
  const targetSection = document.getElementById(`section-${section}`);
  if (targetSection) {
    targetSection.classList.remove('hidden');
    // Re-trigger animation
    targetSection.style.animation = 'none';
    targetSection.offsetHeight; // trigger reflow
    targetSection.style.animation = '';
  }
  
  // Update sidebar links
  document.querySelectorAll('.sidebar-link').forEach(link => {
    link.classList.remove('active');
    if (link.dataset.section === section) {
      link.classList.add('active');
    }
  });
  
  // Update header
  const titles = {
    overview: ['Overview', 'Your dashboard at a glance'],
    profile: ['Profile', 'Manage your account information'],
    upcoming: ['Upcoming Bookings', 'Your scheduled rides'],
    history: ['Booking History', 'Past rental records'],
    wishlist: ['Wishlist', 'Vehicles you love'],
    saved: ['Saved Vehicles', 'Quick-access vehicle collection'],
    membership: ['Membership', 'Your membership & upgrade options'],
    notifications: ['Notifications', 'Stay updated with alerts'],
    settings: ['Settings', 'Account and preference management'],
    recommendations: ['Recommendations', 'Personalized vehicle suggestions'],
    searches: ['Recent Searches', 'Your search history']
  };
  
  const [title, subtitle] = titles[section] || ['Section', ''];
  document.getElementById('currentSectionTitle').textContent = title;
  document.getElementById('currentSectionSubtitle').textContent = subtitle;
  
  // Close sidebar on mobile
  if (window.innerWidth < 1024) {
    toggleSidebar(false);
  }
  
  // Refresh section data if needed
  if (section === 'overview') refreshOverview();
  if (section === 'profile') refreshProfile();
  if (section === 'upcoming') refreshUpcomingBookings();
  if (section === 'history') refreshBookingHistory();
  if (section === 'wishlist') refreshWishlist();
  if (section === 'saved') refreshSavedVehicles();
  if (section === 'membership') refreshMembership();
  if (section === 'notifications') refreshNotifications();
  if (section === 'recommendations') refreshRecommendations();
  if (section === 'searches') refreshRecentSearches();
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

function updateSidebarUser() {
  if (!currentUser) return;
  document.getElementById('sidebarAvatar').textContent = currentUser.displayName.charAt(0).toUpperCase();
  document.getElementById('sidebarUsername').textContent = currentUser.displayName;
  document.getElementById('sidebarMembership').textContent = `${currentUser.membership} Member`;
}

function updateTopBar() {
  if (!currentUser) return;
  document.getElementById('topBarUsername').textContent = currentUser.displayName;
  document.getElementById('topBarMembership').textContent = currentUser.membership;
  
  // Update notification badge
  const notifs = getNotifications(currentUser.username);
  const unread = notifs.filter(n => !n.read).length;
  const notifCount = document.getElementById('notifCount');
  const topNotifBadge = document.getElementById('topNotifBadge');
  
  if (unread > 0) {
    notifCount.textContent = unread;
    notifCount.classList.remove('hidden');
    topNotifBadge.textContent = unread > 99 ? '99+' : unread;
    topNotifBadge.classList.remove('hidden');
  } else {
    notifCount.classList.add('hidden');
    topNotifBadge.classList.add('hidden');
  }
}

// ============================================================
// OVERVIEW SECTION
// ============================================================

function refreshOverview() {
  if (!currentUser) return;
  
  const username = currentUser.username;
  const bookings = getBookings(username);
  const wishlist = getWishlist(username);
  const totalBookings = bookings.length;
  const totalSpent = bookings.reduce((sum, b) => sum + (b.totalCost || b.price || 0), 0);
  const membershipTier = currentUser.membership || 'Standard';
  
  // Stats cards
  document.getElementById('statTotalBookings').textContent = totalBookings;
  document.getElementById('statTotalSpent').textContent = `₹${totalSpent.toLocaleString()}`;
  document.getElementById('statMembership').textContent = membershipTier;
  document.getElementById('statWishlist').textContent = wishlist.length;
  
  // Membership next tier hint
  const tierThresholds = { 'Standard': 5, 'VIP': 15, 'Premium': 999 };
  const nextTier = membershipTier === 'Standard' ? 'VIP' : membershipTier === 'VIP' ? 'Premium' : null;
  const target = tierThresholds[membershipTier] || 5;
  if (nextTier) {
    document.getElementById('statMembershipNext').textContent = `Next tier: ${nextTier} (${totalBookings}/${target} bookings)`;
  } else {
    document.getElementById('statMembershipNext').textContent = 'You\'re at the top tier!';
  }
  
  // Booking change (compare last 30 days)
  const thirtyDaysAgo = Date.now() - 30 * 24 * 60 * 60 * 1000;
  const previousThirtyDays = thirtyDaysAgo - 30 * 24 * 60 * 60 * 1000;
  const recentBookings = bookings.filter(b => new Date(b.createdAt || b.bookingDate).getTime() >= thirtyDaysAgo).length;
  const previousBookings = bookings.filter(b => {
    const t = new Date(b.createdAt || b.bookingDate).getTime();
    return t >= previousThirtyDays && t < thirtyDaysAgo;
  }).length;
  const change = previousBookings > 0 ? Math.round(((recentBookings - previousBookings) / previousBookings) * 100) : recentBookings > 0 ? 100 : 0;
  const changeEl = document.getElementById('statBookingsChange');
  changeEl.textContent = `${change >= 0 ? '+' : ''}${change}%`;
  changeEl.className = change >= 0 ? 'text-emerald-400 font-medium' : 'text-rose-400 font-medium';
  
  // Recent activity
  refreshRecentActivity(bookings);
  
  // Charts
  initCharts(bookings);
}

function refreshRecentActivity(bookings) {
  const list = document.getElementById('recentActivityList');
  const recent = [...bookings].sort((a, b) => new Date(b.createdAt || b.bookingDate).getTime() - new Date(a.createdAt || a.bookingDate).getTime()).slice(0, 5);
  
  if (recent.length === 0) {
    list.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-4 text-center text-sm text-slate-500">No recent activity yet. Start by booking a vehicle!</div>';
    return;
  }
  
  list.innerHTML = recent.map(b => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === b.vehicleId || v.id === b.car_id);
    const vehicleName = vehicle ? vehicle.name : 'Vehicle';
    const type = vehicle ? vehicle.type : '';
const status = b.status || b.approvalStatus || 'Completed';
    const statusColor = status === 'Pending' ? 'text-amber-300 bg-amber-500/10 border-amber-500/20' : status === 'Confirmed' ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20' : status === 'Rejected' ? 'text-rose-300 bg-rose-500/10 border-rose-500/20' : status === 'Upcoming' ? 'text-cyan-300 bg-cyan-500/10 border-cyan-500/20' : status === 'Completed' ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20' : 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    
    const date = b.bookingDate || b.pickup_date || b.createdAt;
    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Recently';
    
    return `
      <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4">
        <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-lg">${vehicle ? DASHBOARD_VEHICLES.find(v => v.id === b.vehicleId || v.id === b.car_id)?.image || '🚗' : '🚗'}</div>
        <div class="flex-1">
          <p class="text-sm font-semibold text-white">${vehicleName} ${type ? '• ' + type : ''}</p>
          <p class="text-xs text-slate-500">${formattedDate}</p>
        </div>
        <span class="rounded-full border px-3 py-1 text-xs font-medium ${statusColor}">${status}</span>
      </div>
    `;
  }).join('');
}

// ============================================================
// CHARTS
// ============================================================

function initCharts(bookings) {
  const trendsCanvas = document.getElementById('bookingTrendsChart');
  const prefsCanvas = document.getElementById('vehiclePrefsChart');
  
  if (!trendsCanvas || !prefsCanvas) return;
  
  // Destroy existing charts
  if (bookingTrendsChart) { bookingTrendsChart.destroy(); bookingTrendsChart = null; }
  if (vehiclePrefsChart) { vehiclePrefsChart.destroy(); vehiclePrefsChart = null; }
  
  const isDark = true;
  const textColor = '#94a3b8';
  const gridColor = 'rgba(255,255,255,0.06)';
  
  // --- Booking Trends (Bar Chart) ---
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const monthlyCounts = new Array(12).fill(0);
  
  bookings.forEach(b => {
    const d = new Date(b.createdAt || b.bookingDate || b.pickup_date);
    const month = d.getMonth();
    monthlyCounts[month]++;
  });
  
  bookingTrendsChart = new Chart(trendsCanvas, {
    type: 'bar',
    data: {
      labels: months,
      datasets: [{
        label: 'Bookings',
        data: monthlyCounts,
        backgroundColor: [
          'rgba(96, 165, 250, 0.6)',
          'rgba(52, 211, 153, 0.6)',
          'rgba(139, 92, 246, 0.6)',
          'rgba(251, 191, 36, 0.6)',
          'rgba(244, 114, 182, 0.6)',
          'rgba(34, 211, 238, 0.6)',
          'rgba(248, 113, 113, 0.6)',
          'rgba(96, 165, 250, 0.6)',
          'rgba(52, 211, 153, 0.6)',
          'rgba(139, 92, 246, 0.6)',
          'rgba(251, 191, 36, 0.6)',
          'rgba(244, 114, 182, 0.6)'
        ],
        borderColor: [
          '#60a5fa', '#34d399', '#8b5cf6', '#fbbf24', '#f472b6',
          '#22d3ee', '#f87171', '#60a5fa', '#34d399', '#8b5cf6',
          '#fbbf24', '#f472b6'
        ],
        borderWidth: 2,
        borderRadius: 6,
        borderSkipped: false
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: { display: false }
      },
      scales: {
        y: {
          beginAtZero: true,
          ticks: { color: textColor, stepSize: 1 },
          grid: { color: gridColor }
        },
        x: {
          ticks: { color: textColor },
          grid: { color: gridColor }
        }
      }
    }
  });
  
  // --- Vehicle Preferences (Doughnut Chart) ---
  const typeCounts = {};
  VEHICLE_TYPES.forEach(t => typeCounts[t] = 0);
  
  bookings.forEach(b => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === b.vehicleId || v.id === b.car_id);
    if (vehicle && typeCounts[vehicle.type] !== undefined) {
      typeCounts[vehicle.type]++;
    }
  });
  
  const labels = Object.keys(typeCounts).filter(k => typeCounts[k] > 0);
  const data = labels.map(l => typeCounts[l]);
  
  if (data.length === 0) {
    // Show placeholder — all types with 0
    labels.push('No Data');
    data.push(1);
  }
  
  const colors = [
    'rgba(96, 165, 250, 0.8)',
    'rgba(52, 211, 153, 0.8)',
    'rgba(251, 191, 36, 0.8)',
    'rgba(139, 92, 246, 0.8)',
    'rgba(244, 114, 182, 0.8)'
  ];
  const borderColors = ['#60a5fa', '#34d399', '#fbbf24', '#8b5cf6', '#f472b6'];
  
  vehiclePrefsChart = new Chart(prefsCanvas, {
    type: 'doughnut',
    data: {
      labels: labels,
      datasets: [{
        data: data,
        backgroundColor: colors.slice(0, labels.length),
        borderColor: borderColors.slice(0, labels.length),
        borderWidth: 2,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: textColor,
            padding: 12,
            usePointStyle: true,
            pointStyleWidth: 10
          }
        }
      }
    }
  });
  
  chartsInitialized = true;
}

// ============================================================
// PROFILE SECTION
// ============================================================

function refreshProfile() {
  if (!currentUser) return;
  
  const username = currentUser.username;
  const bookings = getBookings(username);
  const wishlist = getWishlist(username);
  const totalDays = bookings.reduce((sum, b) => sum + (b.rentalDays || b.rental_days || 0), 0);
  const totalSpent = bookings.reduce((sum, b) => sum + (b.totalCost || b.total_cost || b.price || 0), 0);
  
  document.getElementById('profileAvatar').textContent = currentUser.displayName.charAt(0).toUpperCase();
  document.getElementById('profileDisplayName').textContent = currentUser.displayName;
  document.getElementById('profileUsername').textContent = `@${username}`;
  document.getElementById('profileMembershipBadge').textContent = `${currentUser.membership} Member`;
  
  const joinDate = currentUser.createdAt ? new Date(currentUser.createdAt).toLocaleDateString('en-IN', { month: 'long', day: 'numeric', year: 'numeric' }) : 'Today';
  document.getElementById('profileJoinDate').textContent = `Joined ${joinDate}`;
  
  document.getElementById('profileTotalBookings').textContent = bookings.length;
  document.getElementById('profileTotalDays').textContent = totalDays;
  document.getElementById('profileTotalSpent').textContent = `₹${totalSpent.toLocaleString()}`;
  document.getElementById('profileWishlistCount').textContent = wishlist.length;
  
  // Achievements
  refreshAchievements(bookings);
}

function refreshAchievements(bookings) {
  const list = document.getElementById('achievementsList');
  const totalBookings = bookings.length;
  const vehicleTypes = new Set(bookings.map(b => {
    const v = DASHBOARD_VEHICLES.find(ve => ve.id === b.vehicleId || ve.id === b.car_id);
    return v ? v.type : null;
  }).filter(Boolean));
  
  const achievements = [
    {
      icon: totalBookings > 0 ? '✅' : '🌱',
      title: totalBookings > 0 ? 'First Booking Completed!' : 'First Booking',
      desc: totalBookings > 0 ? 'You\'ve completed your first booking!' : 'Complete your first booking',
      unlocked: totalBookings > 0
    },
    {
      icon: currentUser.membership === 'VIP' || currentUser.membership === 'Premium' ? '✅' : '⭐',
      title: currentUser.membership !== 'Standard' ? `${currentUser.membership} Member!` : 'VIP Member',
      desc: currentUser.membership !== 'Standard' ? `You're a ${currentUser.membership} member!` : 'Reach VIP membership tier',
      unlocked: currentUser.membership !== 'Standard'
    },
    {
      icon: vehicleTypes.size >= 3 ? '✅' : '🏆',
      title: vehicleTypes.size >= 3 ? 'Explorer Unlocked!' : 'Explorer',
      desc: vehicleTypes.size >= 3 ? `You've tried ${vehicleTypes.size} vehicle types!` : `Book ${3 - vehicleTypes.size} more vehicle types`,
      unlocked: vehicleTypes.size >= 3
    },
    {
      icon: totalBookings >= 5 ? '✅' : '💪',
      title: totalBookings >= 5 ? 'Frequent Renter!' : 'Frequent Renter',
      desc: totalBookings >= 5 ? `You've made ${totalBookings} bookings!` : `${5 - totalBookings} more bookings to go`,
      unlocked: totalBookings >= 5
    },
    {
      icon: totalBookings >= 10 ? '✅' : '👑',
      title: totalBookings >= 10 ? 'Loyal Member!' : 'Loyal Member',
      desc: totalBookings >= 10 ? 'Double-digit bookings!' : `${10 - totalBookings} more bookings`,
      unlocked: totalBookings >= 10
    }
  ];
  
  list.innerHTML = achievements.map(a => `
    <div class="flex items-center gap-3 rounded-2xl border ${a.unlocked ? 'border-emerald-500/20 bg-emerald-500/5' : 'border-white/10 bg-slate-950/40'} p-3">
      <span class="text-2xl">${a.icon}</span>
      <div>
        <p class="text-sm font-semibold ${a.unlocked ? 'text-emerald-300' : 'text-white'}">${a.title}</p>
        <p class="text-xs text-slate-400">${a.desc}</p>
      </div>
    </div>
  `).join('');
}

// ============================================================
// BOOKINGS SECTIONS
// ============================================================

function refreshUpcomingBookings() {
  if (!currentUser) return;
  const bookings = getBookings(currentUser.username);
  const upcoming = bookings.filter(b => {
    const status = b.status || b.approvalStatus || '';
    return status === 'Upcoming' || status === 'Pending' || status === 'Confirmed' || status === 'Rejected';
  });
  
  // Sort: Pending first, then Confirmed, then Rejected, then Upcoming
  upcoming.sort((a, b) => {
    const order = { 'Pending': 0, 'Confirmed': 1, 'Upcoming': 2, 'Rejected': 3 };
    const sa = order[a.status] ?? 99;
    const sb = order[b.status] ?? 99;
    return sa - sb || new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
  });
  
  const list = document.getElementById('upcomingBookingsList');
  
  if (upcoming.length === 0) {
    list.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center">
        <span class="text-4xl block mb-3">📅</span>
        <p class="text-slate-400 font-medium">No upcoming bookings</p>
        <p class="text-sm text-slate-500 mt-1">Browse our catalog and book your next ride!</p>
        <a href="catalog.html" class="inline-block mt-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">Browse Vehicles</a>
      </div>
    `;
    return;
  }
  
  list.innerHTML = upcoming.map(b => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === b.vehicleId || v.id === b.car_id);
    const vName = vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle';
    const vImage = vehicle ? vehicle.image : '🚗';
    const pickupDate = b.pickupDate || b.pickup_date || 'TBD';
    const returnDate = b.returnDate || b.return_date || 'TBD';
    const cost = b.totalCost || b.total_cost || b.price || 0;
    const status = b.status || b.approvalStatus || 'Upcoming';
    
    let statusClass = 'border-cyan-500/20 bg-cyan-500/10 text-cyan-300';
    if (status === 'Pending') statusClass = 'border-amber-500/20 bg-amber-500/10 text-amber-300';
    else if (status === 'Confirmed') statusClass = 'border-emerald-500/20 bg-emerald-500/10 text-emerald-300';
    else if (status === 'Rejected') statusClass = 'border-rose-500/20 bg-rose-500/10 text-rose-300';
    
    return `
      <div class="glass-card rounded-2xl p-5 flex flex-col sm:flex-row gap-5">
        <div class="flex h-20 w-20 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-3xl shrink-0">
          ${vImage}
        </div>
        <div class="flex-1">
          <div class="flex items-start justify-between">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.2em] text-blue-400">${vehicle ? vehicle.type : 'Vehicle'}</p>
              <h3 class="text-xl font-bold text-white mt-0.5">${vName}</h3>
            </div>
            <span class="rounded-full border px-3 py-1 text-xs font-semibold ${statusClass}">${status}</span>
          </div>
          <div class="mt-4 grid gap-3 sm:grid-cols-3 text-sm">
            <div class="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p class="text-xs text-slate-500">Pickup</p>
              <p class="mt-1 font-medium text-white">${pickupDate}</p>
            </div>
            <div class="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p class="text-xs text-slate-500">Return</p>
              <p class="mt-1 font-medium text-white">${returnDate}</p>
            </div>
            <div class="rounded-xl border border-white/10 bg-slate-950/40 p-3">
              <p class="text-xs text-slate-500">Total</p>
              <p class="mt-1 font-medium text-cyan-300">₹${cost.toLocaleString()}</p>
            </div>
          </div>
        </div>
      </div>
    `;
  }).join('');
}

function refreshBookingHistory() {
  if (!currentUser) return;
  const bookings = getBookings(currentUser.username);
  // Show all non-upcoming bookings in history. Also show pending/confirmed for visibility.
  const history = bookings.filter(b => {
    const status = (b.status || b.approvalStatus || '').toLowerCase();
    return status !== 'upcoming'; // Everything except pure Upcoming goes to history
  });
  // If no history, show upcoming-only bookings as fallback
  if (history.length === 0 && bookings.length > 0) {
    // Show last 10 bookings
    history.push(...bookings.slice(-10));
  }
  
  const list = document.getElementById('bookingHistoryList');
  
  if (history.length === 0) {
    list.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center">
        <span class="text-4xl block mb-3">📜</span>
        <p class="text-slate-400 font-medium">No booking history yet</p>
        <p class="text-sm text-slate-500 mt-1">Your completed bookings will appear here.</p>
      </div>
    `;
    return;
  }
  
  list.innerHTML = [...history].sort((a, b) => new Date(b.createdAt || b.bookingDate || 0).getTime() - new Date(a.createdAt || a.bookingDate || 0).getTime()).map(b => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === b.vehicleId || v.id === b.car_id);
    const vName = vehicle ? `${vehicle.brand} ${vehicle.name}` : 'Vehicle';
    const vImage = vehicle ? vehicle.image : '🚗';
    const date = b.bookingDate || b.pickup_date || b.createdAt;
    const formattedDate = date ? new Date(date).toLocaleDateString('en-IN', { month: 'short', day: 'numeric', year: 'numeric' }) : 'Unknown';
    const cost = b.totalCost || b.total_cost || b.price || 0;
    const status = b.status || 'Completed';
    const statusColor = status === 'Completed' ? 'text-emerald-300 bg-emerald-500/10 border-emerald-500/20' : 'text-slate-400 bg-slate-500/10 border-slate-500/20';
    
    return `
      <div class="glass-card rounded-2xl p-4 flex items-center gap-4">
        <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-slate-500/20 to-slate-600/20 text-2xl shrink-0">${vImage}</div>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-white">${vName}</p>
          <p class="text-xs text-slate-500">${formattedDate} ${vehicle ? '• ' + vehicle.type : ''}</p>
        </div>
        <div class="text-right">
          <p class="text-sm font-semibold text-cyan-300">₹${cost.toLocaleString()}</p>
          <span class="rounded-full border px-2 py-0.5 text-[10px] font-medium ${statusColor}">${status}</span>
        </div>
      </div>
    `;
  }).join('');
}

function clearHistory() {
  if (!currentUser) return;
  if (!confirm('Clear all booking history?')) return;
  saveBookings(currentUser.username, []);
  refreshBookingHistory();
  showToast('Booking history cleared.', 'info');
}

// ============================================================
// WISHLIST SECTION
// ============================================================

function refreshWishlist() {
  if (!currentUser) return;
  const wishlist = getWishlist(currentUser.username);
  const grid = document.getElementById('wishlistGrid');
  
  if (wishlist.length === 0) {
    grid.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center col-span-full">
        <span class="text-4xl block mb-3">❤️</span>
        <p class="text-slate-400 font-medium">Your wishlist is empty</p>
        <p class="text-sm text-slate-500 mt-1">Save vehicles you love for quick access!</p>
        <a href="catalog.html" class="inline-block mt-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">Browse Vehicles</a>
      </div>
    `;
    return;
  }
  
  grid.innerHTML = wishlist.map(item => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === (item.vehicleId || item.id));
    if (!vehicle) return '';
    
    return `
      <div class="glass-card rounded-2xl p-5 group">
        <div class="flex items-center justify-between mb-4">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-rose-500/20 to-pink-500/20 text-2xl">${vehicle.image}</div>
          <button onclick="removeFromWishlist(${vehicle.id})" class="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-500 hover:text-rose-300 hover:border-rose-400/30 transition opacity-0 group-hover:opacity-100">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
          </button>
        </div>
        <h3 class="text-lg font-semibold text-white">${vehicle.brand} ${vehicle.name}</h3>
        <p class="text-sm text-slate-400">${vehicle.type}</p>
        <div class="mt-4 flex items-center justify-between">
          <p class="text-lg font-bold text-cyan-300">₹${vehicle.price.toLocaleString()}/day</p>
          <span class="flex items-center gap-1 text-sm text-amber-300">★ ${vehicle.rating.toFixed(1)}</span>
        </div>
        <button onclick="bookFromWishlist(${vehicle.id})" class="mt-4 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">
          Book Now
        </button>
      </div>
    `;
  }).filter(Boolean).join('');
}

function removeFromWishlist(vehicleId) {
  if (!currentUser) return;
  let wishlist = getWishlist(currentUser.username);
  wishlist = wishlist.filter(item => (item.vehicleId || item.id) !== vehicleId);
  saveWishlist(currentUser.username, wishlist);
  refreshWishlist();
  showToast('Removed from wishlist.', 'info');
}

function bookFromWishlist(vehicleId) {
  const url = buildCatalogUrl({ book: vehicleId });
  if (window.opener && !window.opener.closed) {
    window.opener.location.href = url;
  }
  window.location.href = url;
}

function clearWishlist() {
  if (!currentUser) return;
  if (!confirm('Clear all wishlist items?')) return;
  saveWishlist(currentUser.username, []);
  refreshWishlist();
  showToast('Wishlist cleared.', 'info');
}

// ============================================================
// SAVED VEHICLES SECTION
// ============================================================

function refreshSavedVehicles() {
  if (!currentUser) return;
  const saved = getSavedVehicles(currentUser.username);
  const grid = document.getElementById('savedVehiclesGrid');
  
  if (saved.length === 0) {
    grid.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center col-span-full">
        <span class="text-4xl block mb-3">🚗</span>
        <p class="text-slate-400 font-medium">No saved vehicles</p>
        <p class="text-sm text-slate-500 mt-1">Vehicles you save for later will show up here.</p>
        <a href="catalog.html" class="inline-block mt-4 rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">Browse Vehicles</a>
      </div>
    `;
    return;
  }
  
  grid.innerHTML = saved.map(item => {
    const vehicle = DASHBOARD_VEHICLES.find(v => v.id === (item.vehicleId || item.id));
    if (!vehicle) return '';
    
    return `
      <div class="glass-card rounded-2xl p-5 group">
        <div class="flex items-center justify-between mb-4">
          <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500/20 to-teal-500/20 text-2xl">${vehicle.image}</div>
          <button onclick="removeSavedVehicle(${vehicle.id})" class="flex h-8 w-8 items-center justify-center rounded-full border border-white/10 text-slate-500 hover:text-rose-300 hover:border-rose-400/30 transition opacity-0 group-hover:opacity-100">
            <svg xmlns="http://www.w3.org/2000/svg" class="h-4 w-4" viewBox="0 0 20 20" fill="currentColor"><path fill-rule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clip-rule="evenodd"/></svg>
          </button>
        </div>
        <h3 class="text-lg font-semibold text-white">${vehicle.brand} ${vehicle.name}</h3>
        <p class="text-sm text-slate-400">${vehicle.type}</p>
        <div class="mt-4 flex items-center justify-between">
          <p class="text-lg font-bold text-cyan-300">₹${vehicle.price.toLocaleString()}/day</p>
          <span class="flex items-center gap-1 text-sm text-amber-300">★ ${vehicle.rating.toFixed(1)}</span>
        </div>
        <button onclick="bookSavedVehicle(${vehicle.id})" class="mt-4 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">
          Book Now
        </button>
      </div>
    `;
  }).filter(Boolean).join('');
}

function removeSavedVehicle(vehicleId) {
  if (!currentUser) return;
  let saved = getSavedVehicles(currentUser.username);
  saved = saved.filter(item => (item.vehicleId || item.id) !== vehicleId);
  saveSavedVehicles(currentUser.username, saved);
  refreshSavedVehicles();
  showToast('Removed from saved vehicles.', 'info');
}

function bookSavedVehicle(vehicleId) {
  window.location.href = `catalog.html?book=${vehicleId}`;
}

function clearSavedVehicles() {
  if (!currentUser) return;
  if (!confirm('Clear all saved vehicles?')) return;
  saveSavedVehicles(currentUser.username, []);
  refreshSavedVehicles();
  showToast('Saved vehicles cleared.', 'info');
}

// ============================================================
// MEMBERSHIP SECTION
// ============================================================

function refreshMembership() {
  if (!currentUser) return;
  
  const tier = currentUser.membership || 'Standard';
  const bookings = getBookings(currentUser.username);
  const monthlyBookings = bookings.filter(b => {
    const d = new Date(b.createdAt || b.bookingDate || b.pickup_date);
    const now = new Date();
    return d.getMonth() === now.getMonth() && d.getFullYear() === now.getFullYear();
  }).length;
  
  document.getElementById('membershipCurrentTier').textContent = tier;
  document.getElementById('membershipMonthlyBookings').textContent = monthlyBookings;
  
  const descriptions = {
    'Standard': 'Enjoy basic access to our vehicle fleet.',
    'VIP': 'Elevated experience with priority support and waitlist benefits.',
    'Premium': 'The ultimate experience with concierge service and exclusive discounts.'
  };
  document.getElementById('membershipDescription').textContent = descriptions[tier] || descriptions['Standard'];
  
  // Update icons
  const icons = { 'Standard': '⭐', 'VIP': '🌟', 'Premium': '👑' };
  document.getElementById('membershipIcon').textContent = icons[tier] || '⭐';
  
  // Update upgrade buttons
  const vipBtn = document.getElementById('upgradeToVipBtn');
  const premiumBtn = document.getElementById('upgradeToPremiumBtn');
  
  if (tier === 'VIP') {
    vipBtn.textContent = 'Current Plan';
    vipBtn.disabled = true;
    vipBtn.className = 'mt-4 w-full rounded-full bg-slate-800/80 px-4 py-2 text-sm font-semibold text-white cursor-not-allowed';
    premiumBtn.textContent = 'Upgrade to Premium';
    premiumBtn.disabled = false;
    premiumBtn.className = 'mt-4 w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/20 hover:opacity-90 transition';
  } else if (tier === 'Premium') {
    vipBtn.textContent = 'VIP';
    vipBtn.disabled = true;
    vipBtn.className = 'mt-4 w-full rounded-full bg-slate-800/80 px-4 py-2 text-sm font-semibold text-white cursor-not-allowed';
    premiumBtn.textContent = 'Current Plan';
    premiumBtn.disabled = true;
    premiumBtn.className = 'mt-4 w-full rounded-full bg-slate-800/80 px-4 py-2 text-sm font-semibold text-white cursor-not-allowed';
  } else {
    vipBtn.textContent = 'Upgrade to VIP';
    vipBtn.disabled = false;
    vipBtn.className = 'mt-4 w-full rounded-full bg-gradient-to-r from-fuchsia-500 to-purple-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-fuchsia-500/20 hover:opacity-90 transition';
    premiumBtn.textContent = 'Upgrade to Premium';
    premiumBtn.disabled = false;
    premiumBtn.className = 'mt-4 w-full rounded-full bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-amber-500/20 hover:opacity-90 transition';
  }
}

function upgradeMembership(tier) {
  if (!currentUser) return;
  
  const costs = { 'VIP': 999, 'Premium': 2499 };
  const cost = costs[tier] || 0;
  
  if (!confirm(`Upgrade to ${tier} for ₹${cost}/month?`)) return;
  
  const users = getUsers();
  users[currentUser.username].membership = tier;
  saveUsers(users);
  currentUser.membership = tier;
  saveCurrentUser(currentUser);
  
  // Add notification
  const notifs = getNotifications(currentUser.username);
  notifs.unshift({
    id: Date.now(),
    type: 'membership',
    title: `Upgraded to ${tier}!`,
    message: `Congratulations! You're now a ${tier} member. Enjoy your exclusive benefits.`,
    time: new Date().toISOString(),
    read: false
  });
  saveNotifications(currentUser.username, notifs);
  
  refreshMembership();
  updateSidebarUser();
  updateTopBar();
  showToast(`Upgraded to ${tier} successfully! 🎉`, 'success');
}

// ============================================================
// NOTIFICATIONS SECTION
// ============================================================

function refreshNotifications() {
  if (!currentUser) return;
  const notifs = getNotifications(currentUser.username);
  const list = document.getElementById('notificationsList');
  
  if (notifs.length === 0) {
    list.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center">
        <span class="text-4xl block mb-3">🔔</span>
        <p class="text-slate-400 font-medium">No notifications yet</p>
        <p class="text-sm text-slate-500 mt-1">We'll notify you about bookings, promotions, and updates.</p>
      </div>
    `;
    return;
  }
  
  const typeIcons = {
    'welcome': '👋',
    'booking': '📋',
    'membership': '⭐',
    'promo': '🏷️',
    'reminder': '⏰',
    'system': '🔧'
  };
  
  list.innerHTML = [...notifs].sort((a, b) => new Date(b.time).getTime() - new Date(a.time).getTime()).map(n => {
    const timeAgo = getTimeAgo(n.time);
    const icon = typeIcons[n.type] || '🔔';
    const readClass = n.read ? 'opacity-60' : 'border-l-2 border-l-blue-400';
    
    return `
      <div class="glass-card rounded-2xl p-4 flex items-start gap-4 ${readClass} ${n.read ? '' : 'bg-blue-500/5'}" onclick="markNotifRead(${n.id})">
        <span class="text-2xl shrink-0 mt-1">${icon}</span>
        <div class="flex-1 min-w-0">
          <p class="text-sm font-semibold text-white">${n.title}</p>
          <p class="text-xs text-slate-400 mt-0.5">${n.message}</p>
          <p class="text-[10px] text-slate-600 mt-2">${timeAgo}</p>
        </div>
        <button onclick="event.stopPropagation(); deleteNotif(${n.id})" class="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 text-slate-500 hover:text-rose-300 transition shrink-0">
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

function markNotifRead(notifId) {
  if (!currentUser) return;
  let notifs = getNotifications(currentUser.username);
  notifs = notifs.map(n => n.id === notifId ? { ...n, read: true } : n);
  saveNotifications(currentUser.username, notifs);
  refreshNotifications();
  updateTopBar();
}

function deleteNotif(notifId) {
  if (!currentUser) return;
  let notifs = getNotifications(currentUser.username);
  notifs = notifs.filter(n => n.id !== notifId);
  saveNotifications(currentUser.username, notifs);
  refreshNotifications();
  updateTopBar();
}

function markAllNotifsRead() {
  if (!currentUser) return;
  let notifs = getNotifications(currentUser.username);
  notifs = notifs.map(n => ({ ...n, read: true }));
  saveNotifications(currentUser.username, notifs);
  refreshNotifications();
  updateTopBar();
  showToast('All notifications marked as read.', 'info');
}

// ============================================================
// SETTINGS SECTION
// ============================================================

function updateDisplayName() {
  if (!currentUser) return;
  const newName = document.getElementById('settingsDisplayName').value.trim();
  
  if (!newName || newName.length < 2) {
    showToast('Display name must be at least 2 characters.', 'error');
    return;
  }
  
  const users = getUsers();
  users[currentUser.username].displayName = newName;
  saveUsers(users);
  currentUser.displayName = newName;
  saveCurrentUser(currentUser);
  
  updateSidebarUser();
  updateTopBar();
  document.getElementById('settingsDisplayName').value = '';
  showToast('Display name updated!', 'success');
}

function changePassword() {
  if (!currentUser) return;
  
  const currentPw = document.getElementById('settingsCurrentPassword').value;
  const newPw = document.getElementById('settingsNewPassword').value;
  
  if (!currentPw || !newPw) {
    showToast('Please fill in both password fields.', 'error');
    return;
  }
  
  if (currentPw !== currentUser.password) {
    showToast('Current password is incorrect.', 'error');
    return;
  }
  
  if (newPw.length < 6) {
    showToast('New password must be at least 6 characters.', 'error');
    return;
  }
  
  const users = getUsers();
  users[currentUser.username].password = newPw;
  saveUsers(users);
  currentUser.password = newPw;
  saveCurrentUser(currentUser);
  
  document.getElementById('settingsCurrentPassword').value = '';
  document.getElementById('settingsNewPassword').value = '';
  showToast('Password changed successfully!', 'success');
}

// ============================================================
// RECOMMENDATIONS SECTION
// ============================================================

function refreshRecommendations() {
  if (!currentUser) return;
  const grid = document.getElementById('recommendationsGrid');
  const bookings = getBookings(currentUser.username);
  const wishlist = getWishlist(currentUser.username);
  
  if (bookings.length === 0 && wishlist.length === 0) {
    grid.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center col-span-full">
        <span class="text-4xl block mb-3">💡</span>
        <p class="text-slate-400 font-medium">Book a vehicle to get recommendations</p>
        <p class="text-sm text-slate-500 mt-1">We'll analyze your preferences and suggest the perfect rides.</p>
      </div>
    `;
    return;
  }
  
  // Gather preferred vehicle types from bookings and wishlist
  const preferredTypes = {};
  const excludeIds = new Set();
  
  bookings.forEach(b => {
    const v = DASHBOARD_VEHICLES.find(ve => ve.id === b.vehicleId || ve.id === b.car_id);
    if (v) {
      preferredTypes[v.type] = (preferredTypes[v.type] || 0) + 1;
      excludeIds.add(v.id);
    }
  });
  
  wishlist.forEach(item => {
    const v = DASHBOARD_VEHICLES.find(ve => ve.id === (item.vehicleId || item.id));
    if (v) {
      preferredTypes[v.type] = (preferredTypes[v.type] || 0) + 1;
      excludeIds.add(v.id);
    }
  });
  
  // Sort types by frequency
  const sortedTypes = Object.entries(preferredTypes).sort((a, b) => b[1] - a[1]);
  const topType = sortedTypes.length > 0 ? sortedTypes[0][0] : null;
  
  // Find recommended vehicles (same type, not booked/wishlisted)
  let recommended = DASHBOARD_VEHICLES.filter(v => !excludeIds.has(v.id));
  
  if (topType) {
    // Prioritize same type
    recommended.sort((a, b) => {
      const aMatch = a.type === topType ? -1 : 1;
      const bMatch = b.type === topType ? -1 : 1;
      return aMatch - bMatch || b.rating - a.rating;
    });
  } else {
    recommended.sort((a, b) => b.rating - a.rating);
  }
  
  recommended = recommended.slice(0, 6);
  
  if (recommended.length === 0) {
    grid.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center col-span-full">
        <span class="text-4xl block mb-3">💡</span>
        <p class="text-slate-400 font-medium">You've seen all our vehicles!</p>
        <p class="text-sm text-slate-500 mt-1">Check back later for new additions to our fleet.</p>
      </div>
    `;
    return;
  }
  
  grid.innerHTML = recommended.map(v => `
    <div class="glass-card rounded-2xl p-5">
      <div class="flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/20 text-2xl mb-4">${v.image}</div>
      <h3 class="text-lg font-semibold text-white">${v.brand} ${v.name}</h3>
      <p class="text-sm text-slate-400">${v.type}</p>
      ${topType && v.type === topType ? '<span class="inline-block mt-2 rounded-full bg-blue-500/10 border border-blue-500/20 px-2 py-0.5 text-[10px] font-medium text-blue-300">Recommended for you</span>' : ''}
      <div class="mt-4 flex items-center justify-between">
        <p class="text-lg font-bold text-cyan-300">₹${v.price.toLocaleString()}/day</p>
        <span class="flex items-center gap-1 text-sm text-amber-300">★ ${v.rating.toFixed(1)}</span>
      </div>
      <button onclick="bookRecommended(${v.id})" class="mt-4 w-full rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 py-2.5 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 hover:opacity-90 transition">
        View & Book
      </button>
    </div>
  `).join('');
}

function buildCatalogUrl(params = {}) {
  const query = new URLSearchParams(params);
  if (currentUser) {
    query.set('user', currentUser.username);
    query.set('name', currentUser.displayName || currentUser.username);
  }
  const queryString = query.toString();
  return `catalog.html${queryString ? `?${queryString}` : ''}`;
}

function bookRecommended(vehicleId) {
  window.location.href = buildCatalogUrl({ book: vehicleId });
}

// ============================================================
// RECENT SEARCHES SECTION
// ============================================================

function refreshRecentSearches() {
  if (!currentUser) return;
  const searches = getSearches(currentUser.username);
  const list = document.getElementById('recentSearchesList');
  
  if (searches.length === 0) {
    list.innerHTML = `
      <div class="rounded-2xl border border-dashed border-white/10 bg-slate-950/40 p-8 text-center">
        <span class="text-4xl block mb-3">🔍</span>
        <p class="text-slate-400 font-medium">No recent searches</p>
        <p class="text-sm text-slate-500 mt-1">Your vehicle searches will appear here for quick access.</p>
      </div>
    `;
    return;
  }
  
  list.innerHTML = [...searches].reverse().map((s, i) => `
    <div class="flex items-center gap-4 rounded-2xl border border-white/10 bg-slate-950/40 p-4 ${i === 0 ? 'border-blue-400/20 bg-blue-500/5' : ''}">
      <div class="flex h-10 w-10 items-center justify-center rounded-xl bg-slate-800/80 text-slate-400 text-lg">🔍</div>
      <div class="flex-1">
        <p class="text-sm font-medium text-white">${s.query || 'Search'}</p>
        <p class="text-xs text-slate-500">${s.type || 'All types'} • ${new Date(s.time || Date.now()).toLocaleDateString('en-IN', { month: 'short', day: 'numeric' })}</p>
      </div>
      <button onclick="repeatSearch('${s.query || ''}', '${s.type || 'All'}')" class="rounded-full border border-white/10 px-3 py-1.5 text-xs text-slate-400 hover:text-white transition">Search again</button>
    </div>
  `).join('');
}

function repeatSearch(query, type) {
  window.location.href = buildCatalogUrl({ search: query, type });
}

function clearRecentSearches() {
  if (!currentUser) return;
  if (!confirm('Clear all recent searches?')) return;
  saveSearches(currentUser.username, []);
  refreshRecentSearches();
  showToast('Search history cleared.', 'info');
}

// ============================================================
// GLOBAL DASHBOARD REFRESH
// ============================================================

function refreshDashboard() {
  if (!currentUser) return;
  updateSidebarUser();
  updateTopBar();
  refreshOverview();
}

// ============================================================
// INTEGRATION: Save bookings from other pages into dashboard
// This function is called by app.js / catalog.js when a booking is made
// ============================================================

function saveBookingFromExternal(bookingData) {
  if (!currentUser) return;
  
  const bookings = getBookings(currentUser.username);
  const newBooking = {
    ...bookingData,
    id: Date.now(),
    createdAt: new Date().toISOString(),
    status: bookingData.status || 'Upcoming'
  };
  
  bookings.push(newBooking);
  saveBookings(currentUser.username, bookings);
  
  // Add notification
  const notifs = getNotifications(currentUser.username);
  notifs.unshift({
    id: Date.now(),
    type: 'booking',
    title: 'New Booking Confirmed!',
    message: `Your booking for ${bookingData.vehicleName || 'a vehicle'} has been confirmed.`,
    time: new Date().toISOString(),
    read: false
  });
  saveNotifications(currentUser.username, notifs);
  
  // Update membership based on booking count
  updateMembershipByBookings();
  
  refreshDashboard();
  updateTopBar();
}

function updateMembershipByBookings() {
  if (!currentUser) return;
  const bookings = getBookings(currentUser.username);
  const count = bookings.length;
  
  let newTier = 'Standard';
  if (count >= 15) newTier = 'Premium';
  else if (count >= 5) newTier = 'VIP';
  
  if (currentUser.membership !== newTier) {
    const users = getUsers();
    users[currentUser.username].membership = newTier;
    saveUsers(users);
    currentUser.membership = newTier;
    saveCurrentUser(currentUser);
    
    // Add notification for auto-upgrade
    if (count >= 5 || count >= 15) {
      const notifs = getNotifications(currentUser.username);
      notifs.unshift({
        id: Date.now(),
        type: 'membership',
        title: `Auto-Upgraded to ${newTier}!`,
        message: `Congratulations! Based on your booking activity, you've been upgraded to ${newTier}.`,
        time: new Date().toISOString(),
        read: false
      });
      saveNotifications(currentUser.username, notifs);
    }
  }
}

// ============================================================
// INITIALIZATION
// ============================================================

// ============================================================
// BOOKING STATUS POPUP (cross-tab sync from admin)
// ============================================================

function closeBookingStatusPopup() {
  const popup = document.getElementById('bookingStatusPopup');
  if (!popup) return;
  popup.classList.add('hidden');
  popup.classList.remove('flex');
}

function showBookingStatusPopup(status, vehicleName) {
  const popup = document.getElementById('bookingStatusPopup');
  if (!popup) return;

  const icon = document.getElementById('statusPopupIcon');
  const title = document.getElementById('statusPopupTitle');
  const message = document.getElementById('statusPopupMessage');
  const vehicle = document.getElementById('statusPopupVehicle');

  if (status === 'Confirmed') {
    if (icon) { icon.textContent = '✅'; icon.className = 'mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-emerald-500/15 text-3xl mb-4'; }
    if (title) title.textContent = 'Booking Confirmed!';
    if (message) message.textContent = 'Great news! Your booking has been approved by the admin. You can proceed with your pickup.';
  } else if (status === 'Rejected') {
    if (icon) { icon.textContent = '❌'; icon.className = 'mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-rose-500/15 text-3xl mb-4'; }
    if (title) title.textContent = 'Booking Rejected';
    if (message) message.textContent = 'Unfortunately, your booking request was rejected by the admin. Please contact support for more details.';
  } else {
    if (icon) { icon.textContent = '⏳'; icon.className = 'mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-amber-500/15 text-3xl mb-4'; }
    if (title) title.textContent = 'Booking Awaiting Approval';
    if (message) message.textContent = 'Your booking request has been submitted and is awaiting admin approval.';
  }

  if (vehicle) vehicle.textContent = vehicleName ? `Vehicle: ${vehicleName}` : '';

  popup.classList.remove('hidden');
  popup.classList.add('flex');
}

function checkBookingStatusUpdates() {
  if (!currentUser || !currentUser.username) return;

  try {
    const allBookings = getData(KEYS.BOOKINGS, {});
    const userBookings = allBookings[currentUser.username] || [];
    const latest = [...userBookings].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())[0];

    if (!latest) return;

    if ((latest.status === 'Confirmed' || latest.status === 'Rejected') && !latest.popupShown) {
      showBookingStatusPopup(latest.status, latest.vehicleName);

      const idx = userBookings.findIndex(b => b.id === latest.id);
      if (idx !== -1) {
        userBookings[idx].popupShown = true;
        allBookings[currentUser.username] = userBookings;
        setData(KEYS.BOOKINGS, allBookings);
      }
    }
  } catch (e) {
    console.log('Status check skipped:', e);
  }
}

// Listen for booking status changes from admin tab (cross-tab sync)
window.addEventListener('storage', (event) => {
  if (event.key === KEYS.BOOKINGS) {
    checkBookingStatusUpdates();
  }
});

function initDashboard() {
  // Auth tab switching
  document.getElementById('loginTab').addEventListener('click', () => switchAuthTab('login'));
  document.getElementById('registerTab').addEventListener('click', () => switchAuthTab('register'));
  
  // Forms
  document.getElementById('loginForm').addEventListener('submit', handleLogin);
  document.getElementById('registerForm').addEventListener('submit', handleRegister);
  
  // Check auth
  checkAuth();
  
  // Handle sidebar width on resize
  window.addEventListener('resize', () => {
    if (window.innerWidth >= 1024) {
      document.getElementById('sidebar').classList.remove('open');
      document.getElementById('sidebarOverlay').classList.add('hidden');
    }
  });
}

// Start when DOM is ready
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', initDashboard);
} else {
  initDashboard();
}

