const vehicles = [
  {
    id: 1,
    name: 'Swift',
    brand: 'Maruti Suzuki',
    type: 'Hatchback',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    mileage: '22 km/l',
    rating: 4.6,
    price: 1800,
    availability: 'Available',
    accentFrom: '#f59e0b',
    accentTo: '#fb923c',
    image: 'assets/vehicles/1.avif'
  },
  {
    id: 2,
    name: 'Baleno',
    brand: 'Maruti Suzuki',
    type: 'Hatchback',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    mileage: '20 km/l',
    rating: 4.7,
    price: 2000,
    availability: 'Available',
    accentFrom: '#3b82f6',
    accentTo: '#38bdf8',
    image: 'assets/vehicles/2.avif'
  },
  {
    id: 3,
    name: 'City',
    brand: 'Honda',
    type: 'Sedan',
    fuel: 'Petrol',
    transmission: 'CVT',
    seats: 5,
    mileage: '17 km/l',
    rating: 4.8,
    price: 2600,
    availability: 'Limited',
    accentFrom: '#0f766e',
    accentTo: '#34d399',
    image: 'assets/vehicles/3.avif'
  },
  {
    id: 4,
    name: 'Creta',
    brand: 'Hyundai',
    type: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    mileage: '19 km/l',
    rating: 4.5,
    price: 3200,
    availability: 'Available',
    accentFrom: '#8b5cf6',
    accentTo: '#a78bfa',
    image: 'assets/vehicles/4.avif'
  },
  {
    id: 5,
    name: 'Thar',
    brand: 'Mahindra',
    type: 'SUV',
    fuel: 'Diesel',
    transmission: 'Manual',
    seats: 4,
    mileage: '15 km/l',
    rating: 4.9,
    price: 4200,
    availability: 'Priority',
    accentFrom: '#ef4444',
    accentTo: '#f97316',
    image: 'assets/vehicles/5.avif'
  },
  {
    id: 6,
    name: 'XUV700',
    brand: 'Mahindra',
    type: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    mileage: '16 km/l',
    rating: 4.8,
    price: 4100,
    availability: 'Available',
    accentFrom: '#2563eb',
    accentTo: '#06b6d4',
    image: 'assets/vehicles/6.avif'
  },
  {
    id: 7,
    name: 'Innova Hycross',
    brand: 'Toyota',
    type: 'Luxury',
    fuel: 'Hybrid',
    transmission: 'Automatic',
    seats: 7,
    mileage: '21 km/l',
    rating: 4.9,
    price: 5000,
    availability: 'Available',
    accentFrom: '#6366f1',
    accentTo: '#14b8a6',
    image: 'assets/vehicles/7.avif'
  },
  {
    id: 8,
    name: 'Fortuner',
    brand: 'Toyota',
    type: 'Luxury',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 7,
    mileage: '14 km/l',
    rating: 4.8,
    price: 6200,
    availability: 'Limited',
    accentFrom: '#0f172a',
    accentTo: '#64748b',
    image: 'assets/vehicles/8.avif'
  },
  {
    id: 9,
    name: 'Nexon',
    brand: 'Tata',
    type: 'SUV',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 5,
    mileage: '17 km/l',
    rating: 4.4,
    price: 2400,
    availability: 'Available',
    accentFrom: '#14b8a6',
    accentTo: '#2dd4bf',
    image: 'assets/vehicles/9.avif'
  },
  {
    id: 10,
    name: 'Harrier',
    brand: 'Tata',
    type: 'SUV',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    mileage: '16 km/l',
    rating: 4.6,
    price: 3400,
    availability: 'Available',
    accentFrom: '#4f46e5',
    accentTo: '#818cf8',
    image: 'assets/vehicles/10.avif'
  },
  {
    id: 11,
    name: '3 Series',
    brand: 'BMW',
    type: 'Luxury',
    fuel: 'Petrol',
    transmission: 'Automatic',
    seats: 5,
    mileage: '13 km/l',
    rating: 4.9,
    price: 7800,
    availability: 'Available',
    accentFrom: '#1d4ed8',
    accentTo: '#60a5fa',
    image: 'assets/vehicles/11.avif'
  },
  {
    id: 12,
    name: 'A4',
    brand: 'Audi',
    type: 'Luxury',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    mileage: '15 km/l',
    rating: 4.8,
    price: 7600,
    availability: 'Priority',
    accentFrom: '#7c3aed',
    accentTo: '#c084fc',
    image: 'assets/vehicles/12.avif'
  },
  {
    id: 13,
    name: 'C-Class',
    brand: 'Mercedes-Benz',
    type: 'Luxury',
    fuel: 'Diesel',
    transmission: 'Automatic',
    seats: 5,
    mileage: '14 km/l',
    rating: 4.9,
    price: 8100,
    availability: 'Available',
    accentFrom: '#f43f5e',
    accentTo: '#fb7185',
    image: 'assets/vehicles/13.avif'
  },
  {
    id: 14,
    name: 'Classic 350',
    brand: 'Royal Enfield',
    type: 'Bike',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    mileage: '35 km/l',
    rating: 4.7,
    price: 1200,
    availability: 'Available',
    accentFrom: '#b45309',
    accentTo: '#f59e0b',
    image: 'assets/vehicles/14.avif'
  },
  {
    id: 15,
    name: 'Himalayan',
    brand: 'Royal Enfield',
    type: 'Bike',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    mileage: '30 km/l',
    rating: 4.8,
    price: 1500,
    availability: 'Limited',
    accentFrom: '#475569',
    accentTo: '#94a3b8',
    image: 'assets/vehicles/15.avif'
  },
  {
    id: 16,
    name: 'Duke 390',
    brand: 'KTM',
    type: 'Bike',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    mileage: '28 km/l',
    rating: 4.7,
    price: 1800,
    availability: 'Available',
    accentFrom: '#dc2626',
    accentTo: '#f87171',
    image: 'assets/vehicles/16.avif'
  },
  {
    id: 17,
    name: 'Apache RTR 310',
    brand: 'TVS',
    type: 'Bike',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    mileage: '32 km/l',
    rating: 4.6,
    price: 1700,
    availability: 'Available',
    accentFrom: '#0ea5e9',
    accentTo: '#38bdf8',
    image: 'assets/vehicles/17.avif'
  },
  {
    id: 18,
    name: 'R15',
    brand: 'Yamaha',
    type: 'Bike',
    fuel: 'Petrol',
    transmission: 'Manual',
    seats: 2,
    mileage: '40 km/l',
    rating: 4.8,
    price: 1600,
    availability: 'Available',
    accentFrom: '#1f2937',
    accentTo: '#6b7280',
    image: 'assets/vehicles/18.avif'
  }
];

const API_BASE_URLS = ['http://127.0.0.1:18080', 'http://127.0.0.1:8001'];
const ASSET_CACHE_BUST = Date.now();
let initialQueryBookId = null;
let initialQueryUser = null;
let initialQueryName = null;

const state = {
  type: 'All',
  brand: 'All',
  fuel: 'All',
  transmission: 'All',
  price: 'All',
  availability: 'All',
  sort: 'price-low',
  search: ''
};

const vehicleTypes = ['All', 'Hatchback', 'Sedan', 'SUV', 'Luxury', 'Bike'];
const brands = ['All', ...new Set(vehicles.map((vehicle) => vehicle.brand))];
const fuels = ['All', ...new Set(vehicles.map((vehicle) => vehicle.fuel))];
const transmissions = ['All', ...new Set(vehicles.map((vehicle) => vehicle.transmission))];
const availabilities = ['All', 'Available', 'Limited', 'Priority'];
const priceRanges = [
  { value: 'All', label: 'Any price' },
  { value: 'under-2500', label: 'Under ₹2500' },
  { value: '2500-4000', label: '₹2500 - ₹4000' },
  { value: '4000-6000', label: '₹4000 - ₹6000' },
  { value: '6000-plus', label: '₹6000+' }
];

function getCurrentUser() {
  try {
    const storedUser = JSON.parse(localStorage.getItem('vrent_current_user'));
    if (storedUser && storedUser.username) return storedUser;
  } catch {}
  if (initialQueryUser) {
    return {
      username: initialQueryUser,
      displayName: initialQueryName || initialQueryUser
    };
  }
  return null;
}

function handleLogout() {
  localStorage.removeItem('vrent_current_user');
  window.location.reload();
}

function getQueryParams() {
  return new URLSearchParams(window.location.search);
}

async function fetchApi(path, options = {}) {
  let lastError = null;
  for (const base of API_BASE_URLS) {
    try {
      const response = await fetch(`${base}${path}`, options);
      return response;
    } catch (error) {
      lastError = error;
    }
  }
  throw lastError || new Error('Unable to reach booking API');
}

function initializeQueryState() {
  const params = getQueryParams();
  const search = params.get('search')?.trim();
  const type = params.get('type');
  const bookId = params.get('book');
  const user = params.get('user')?.trim();
  const name = params.get('name')?.trim();

  if (search) {
    state.search = search;
  }

  if (type && vehicleTypes.includes(type)) {
    state.type = type;
  }

  if (bookId && !Number.isNaN(Number(bookId))) {
    initialQueryBookId = Number(bookId);
  }

  if (user) {
    initialQueryUser = user;
    initialQueryName = name || user;
  }
}

function openBookingIfRequested() {
  if (!initialQueryBookId) return;
  const vehicle = vehicles.find((item) => item.id === initialQueryBookId);
  if (vehicle) {
    openBookingModal(vehicle.id, vehicle.name);
    initialQueryBookId = null;

    const params = getQueryParams();
    params.delete('book');
    params.delete('user');
    params.delete('name');
    const newSearch = params.toString();
    const newUrl = window.location.pathname + (newSearch ? `?${newSearch}` : '');
    window.history.replaceState({}, '', newUrl);
  }
}

function escapeXml(value) {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createVehicleImage(name, brand, accentFrom, accentTo, type) {
  const isBike = type === 'Bike';
  const vehicleArt = isBike ? `
      <g transform="translate(0, -20)">
        <circle cx="320" cy="450" r="52" fill="rgba(2,6,23,0.85)" stroke="rgba(255,255,255,0.35)" stroke-width="6"/>
        <circle cx="640" cy="450" r="52" fill="rgba(2,6,23,0.85)" stroke="rgba(255,255,255,0.35)" stroke-width="6"/>
        <circle cx="320" cy="450" r="22" fill="rgba(255,255,255,0.25)"/>
        <circle cx="640" cy="450" r="22" fill="rgba(255,255,255,0.25)"/>
        <path d="M320 450 L400 330 L555 300 L640 450" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="540" y="270" width="120" height="50" rx="16" fill="rgba(255,255,255,0.95)"/>
        <path d="M400 330 L470 320 L520 300" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="14" stroke-linecap="round"/>
        <circle cx="555" cy="300" r="12" fill="rgba(255,255,255,0.9)"/>
        <path d="M430 330 L415 300 L400 285" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="12" stroke-linecap="round"/>
      </g>` : `
      <g transform="translate(0, -10)">
        <path d="M150 380 L215 300 L600 300 L700 380 L760 380 L760 430 L150 430 Z" fill="rgba(2,6,23,0.85)" stroke="rgba(255,255,255,0.35)" stroke-width="6"/>
        <path d="M215 300 L300 250 L560 250 L600 300" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="16" stroke-linecap="round" stroke-linejoin="round"/>
        <rect x="300" y="250" width="180" height="70" rx="14" fill="rgba(255,255,255,0.95)"/>
        <circle cx="270" cy="430" r="52" fill="rgba(2,6,23,0.85)" stroke="rgba(255,255,255,0.35)" stroke-width="6"/>
        <circle cx="640" cy="430" r="52" fill="rgba(2,6,23,0.85)" stroke="rgba(255,255,255,0.35)" stroke-width="6"/>
        <circle cx="270" cy="430" r="22" fill="rgba(255,255,255,0.25)"/>
        <circle cx="640" cy="430" r="22" fill="rgba(255,255,255,0.25)"/>
        <circle cx="360" cy="285" r="8" fill="rgba(2,6,23,0.6)"/>
        <path d="M700 380 L760 380 L760 330 L730 330 Z" fill="rgba(255,255,255,0.9)"/>
      </g>`;
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="900" height="600" viewBox="0 0 900 600">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accentFrom}" />
          <stop offset="100%" stop-color="${accentTo}" />
        </linearGradient>
      </defs>
      <rect width="900" height="600" rx="36" fill="url(#g)" />
      <circle cx="700" cy="150" r="180" fill="rgba(255,255,255,0.14)" />
      <circle cx="120" cy="520" r="140" fill="rgba(255,255,255,0.10)" />
      <rect x="60" y="60" width="780" height="480" rx="28" fill="rgba(2,6,23,0.35)" stroke="rgba(255,255,255,0.18)" stroke-width="2"/>
      <text x="90" y="140" font-family="Inter, Arial, sans-serif" font-size="44" font-weight="800" fill="white">${escapeXml(name)}</text>
      <text x="90" y="185" font-family="Inter, Arial, sans-serif" font-size="24" font-weight="500" fill="rgba(255,255,255,0.9)">${escapeXml(brand)}</text>
      <rect x="90" y="205" width="200" height="8" rx="4" fill="rgba(255,255,255,0.85)" />
      ${vehicleArt}
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

function renderNav() {
  const currentUser = getCurrentUser();
  const isLoggedIn = currentUser && currentUser.username;
  const authButtons = isLoggedIn
    ? `
      <span class="rounded-full border border-white/10 px-4 py-2 text-sm text-slate-200">Hi, ${escapeXml(currentUser.displayName || currentUser.username)}</span>
      <a href="dashboard.html" class="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:text-white">Dashboard</a>
      <button type="button" data-logout-button class="rounded-full bg-rose-500/15 px-4 py-2 text-sm font-semibold text-rose-300 transition hover:bg-rose-500/25">Logout</button>
    `
    : `
      <a href="dashboard.html" class="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:text-white">Login</a>
      <a href="dashboard.html" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">Register</a>
    `;

  const mobileAuthButtons = isLoggedIn
    ? `
      <span class="rounded-full border border-white/10 px-3 py-2 text-sm text-slate-200">Hi, ${escapeXml(currentUser.displayName || currentUser.username)}</span>
      <a href="dashboard.html" class="rounded-full border border-white/10 px-3 py-2 text-center text-white">Dashboard</a>
      <button type="button" data-logout-button class="rounded-full bg-rose-500/15 px-3 py-2 text-center text-sm font-semibold text-rose-300">Logout</button>
    `
    : `
      <a href="dashboard.html" class="rounded-full border border-white/10 px-3 py-2 text-center text-white">Login</a>
      <a href="dashboard.html" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-3 py-2 text-center font-semibold text-white">Register</a>
    `;

  return `
    <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#catalog" class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-lg font-black text-white shadow-lg shadow-blue-500/30">V</div>
          <div>
            <p class="text-lg font-semibold tracking-[0.25em] text-white">V-RENT</p>
            <p class="text-xs uppercase tracking-[0.35em] text-slate-400">Vehicle Catalog</p>
          </div>
        </a>
        <nav class="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#catalog" class="transition hover:text-white">Catalog</a>
          <a href="#filters" class="transition hover:text-white">Filters</a>
          <a href="admin.html" class="transition hover:text-purple-300">Admin</a>
          <a href="dashboard.html" class="transition hover:text-white">Dashboard</a>
          <a href="#contact" class="transition hover:text-white">Contact</a>
        </nav>
        <div class="hidden items-center gap-3 md:flex">
          ${authButtons}
        </div>
        <button id="menuButton" class="rounded-full border border-white/10 p-2 text-slate-200 md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <div id="mobileNav" class="hidden border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
        <div class="flex flex-col gap-3 text-sm font-medium text-slate-300">
          <a href="#catalog" class="transition hover:text-white">Catalog</a>
          <a href="#filters" class="transition hover:text-white">Filters</a>
          <a href="admin.html" class="transition hover:text-purple-300">Admin</a>
          <a href="dashboard.html" class="transition hover:text-white">Dashboard</a>
          <a href="#contact" class="transition hover:text-white">Contact</a>
          ${mobileAuthButtons}
        </div>
      </div>
    </header>
  `;
}

function renderFilterSelect(id, label, options, value) {
  return `
    <label class="rounded-2xl border border-white/10 bg-slate-950/70 p-3 text-sm text-slate-300">
<span class="mb-2 block text-[11px] font-semibold uppercase tracking-[0.25em] text-slate-500">${label}</span>
      <select id="${id}" data-filter="${id.replace('-filter', '')}" class="w-full bg-slate-900 text-sm text-white outline-none">
        ${options.map((option) => {
          const optionValue = typeof option === 'string' ? option : option.value;
          const optionLabel = typeof option === 'string' ? option : option.label;
          const selected = optionValue === value ? 'selected' : '';
          return `<option value="${optionValue}" ${selected} class="bg-slate-900 text-white">${optionLabel}</option>`;
        }).join('')}
      </select>
    </label>
  `;
}

function renderFilterBar() {
  return `
    <section id="filters" class="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
      <div class="rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-soft backdrop-blur-xl">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Filters</p>
            <h2 class="text-2xl font-semibold text-white">Find the right ride quickly</h2>
          </div>
          <p class="text-sm text-slate-400">Refine by type, brand, fuel, transmission, price, and availability.</p>
        </div>
        <div class="mt-6 grid gap-4 md:grid-cols-2 xl:grid-cols-6">
          ${renderFilterSelect('type-filter', 'Vehicle Type', vehicleTypes.map((item) => item), state.type)}
          ${renderFilterSelect('brand-filter', 'Brand', brands, state.brand)}
          ${renderFilterSelect('fuel-filter', 'Fuel', fuels, state.fuel)}
          ${renderFilterSelect('transmission-filter', 'Transmission', transmissions, state.transmission)}
          ${renderFilterSelect('price-filter', 'Price', priceRanges, state.price)}
          ${renderFilterSelect('availability-filter', 'Availability', availabilities, state.availability)}
        </div>
        <div class="mt-4 flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 sm:flex-row sm:items-center sm:justify-between">
          <p class="text-sm text-slate-400">Showing <span id="resultCount" class="font-semibold text-white">0</span> vehicles</p>
          <label class="flex items-center gap-3 text-sm text-slate-300">
<span class="text-slate-500">Sort</span>
            <select id="sort-filter" data-filter="sort" class="rounded-full border border-white/10 bg-slate-900 px-3 py-2 text-sm text-white outline-none">
              <option value="price-low" class="bg-slate-900 text-white" ${state.sort === 'price-low' ? 'selected' : ''}>Price Low to High</option>
              <option value="price-high" class="bg-slate-900 text-white" ${state.sort === 'price-high' ? 'selected' : ''}>Price High to Low</option>
              <option value="newest" class="bg-slate-900 text-white" ${state.sort === 'newest' ? 'selected' : ''}>Newest</option>
              <option value="rating" class="bg-slate-900 text-white" ${state.sort === 'rating' ? 'selected' : ''}>Highest Rated</option>
            </select>
          </label>
        </div>
      </div>
    </section>
  `;
}

function getFilteredVehicles() {
  let list = vehicles.filter((vehicle) => {
    const typeMatch = state.type === 'All' || vehicle.type === state.type;
    const brandMatch = state.brand === 'All' || vehicle.brand === state.brand;
    const fuelMatch = state.fuel === 'All' || vehicle.fuel === state.fuel;
    const transmissionMatch = state.transmission === 'All' || vehicle.transmission === state.transmission;
    const availabilityMatch = state.availability === 'All' || vehicle.availability === state.availability;
    let priceMatch = true;

    if (state.price === 'under-2500') priceMatch = vehicle.price < 2500;
    if (state.price === '2500-4000') priceMatch = vehicle.price >= 2500 && vehicle.price <= 4000;
    if (state.price === '4000-6000') priceMatch = vehicle.price > 4000 && vehicle.price <= 6000;
    if (state.price === '6000-plus') priceMatch = vehicle.price > 6000;

    return typeMatch && brandMatch && fuelMatch && transmissionMatch && availabilityMatch && priceMatch;
  });

  const searchTerm = state.search.trim().toLowerCase();
  const searchMatch = (vehicle) => {
    if (!searchTerm) return true;
    return vehicle.name.toLowerCase().includes(searchTerm) || vehicle.brand.toLowerCase().includes(searchTerm);
  };

  list = list.filter((vehicle) => searchMatch(vehicle));

  if (state.sort === 'price-high') list = [...list].sort((a, b) => b.price - a.price);
  if (state.sort === 'newest') list = [...list].sort((a, b) => b.id - a.id);
  if (state.sort === 'rating') list = [...list].sort((a, b) => b.rating - a.rating);
  if (state.sort === 'price-low') list = [...list].sort((a, b) => a.price - b.price);

  return list;
}

function renderVehicleCards(list) {
  if (!list.length) {
    return `
      <div class="col-span-full rounded-[2rem] border border-dashed border-white/10 bg-slate-900/60 p-10 text-center text-slate-400">
        No vehicles match the selected filters. Try broadening your search.
      </div>
    `;
  }

  return list.map((vehicle) => {
    const availabilityClass = {
      Available: 'bg-emerald-500/15 text-emerald-300',
      Limited: 'bg-amber-500/15 text-amber-300',
      Priority: 'bg-blue-500/15 text-blue-200'
    }[vehicle.availability] || 'bg-slate-800/80 text-slate-300';

    return `
      <article class="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 shadow-soft transition duration-300 hover:-translate-y-1 hover:border-blue-400/30 hover:shadow-2xl">
<div class="relative h-48 overflow-hidden">
<img src="${vehicle.image}${vehicle.image.includes('?') ? '&' : '?'}v=${ASSET_CACHE_BUST}" alt="${vehicle.name}" loading="lazy" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
          <div class="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent"></div>
          <span class="absolute left-4 top-4 rounded-full border border-white/10 bg-slate-950/70 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-slate-100">${vehicle.type}</span>
          <span class="absolute right-4 top-4 rounded-full ${availabilityClass} px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em]">${vehicle.availability}</span>
        </div>
        <div class="p-6">
          <div class="flex items-start justify-between gap-3">
            <div>
              <p class="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">${vehicle.brand}</p>
              <h3 class="mt-1 text-xl font-semibold text-white">${vehicle.name}</h3>
            </div>
            <div class="rounded-full bg-slate-800/80 px-3 py-1 text-sm font-semibold text-amber-300">★ ${vehicle.rating.toFixed(1)}</div>
          </div>
          <div class="mt-4 grid grid-cols-2 gap-3 text-sm text-slate-300">
            <div><p class="text-slate-500">Fuel</p><p class="mt-1 font-medium">${vehicle.fuel}</p></div>
            <div><p class="text-slate-500">Transmission</p><p class="mt-1 font-medium">${vehicle.transmission}</p></div>
            <div><p class="text-slate-500">Seats</p><p class="mt-1 font-medium">${vehicle.seats}</p></div>
            <div><p class="text-slate-500">Mileage</p><p class="mt-1 font-medium">${vehicle.mileage}</p></div>
          </div>
          <div class="mt-5 flex items-center justify-between">
            <div>
              <p class="text-sm text-slate-400">Per day</p>
              <p class="text-xl font-semibold text-white">₹${vehicle.price.toLocaleString()}</p>
            </div>
            <button data-id="${vehicle.id}" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90">Book Now</button>
          </div>
        </div>
      </article>
    `;
  }).join('');
}

function renderCatalogHero() {
  return `
    <section id="catalog" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-10">
      <div class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft sm:p-8 lg:p-10">
        <div class="absolute inset-0 bg-[radial-gradient(circle_at_top_left,_rgba(96,165,250,0.25),_transparent_45%)]"></div>
        <div class="relative grid gap-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Vehicle Catalog</p>
            <h1 class="mt-3 text-4xl font-black leading-tight text-white sm:text-5xl">Modern Mobility, Curated for Every Journey</h1>
            <p class="mt-4 max-w-2xl text-lg text-slate-300">Browse over 18 premium Indian vehicles across hatchbacks, sedans, SUVs, luxury cars, and bikes — all ready for premium daily rentals.</p>
            <div class="mt-6 flex flex-wrap gap-3">
              <div class="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">18+ vehicles</div>
              <div class="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Flexible pricing</div>
              <div class="rounded-full border border-white/10 bg-white/10 px-4 py-2 text-sm text-slate-200">Instant booking</div>
            </div>
          </div>
          <div class="rounded-[1.5rem] border border-white/10 bg-slate-950/70 p-5">
            <p class="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Featured this week</p>
            <p class="mt-3 text-2xl font-semibold text-white">BMW 3 Series • Executive comfort</p>
            <p class="mt-2 text-sm leading-7 text-slate-400">A luxury-grade city and highway experience with seamless concierge support and priority availability.</p>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderFooter() {
  return `
    <footer id="contact" class="border-t border-white/10 bg-slate-950/90">
      <div class="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[1.2fr_0.8fr_0.8fr] lg:px-8">
        <div>
          <p class="text-lg font-semibold tracking-[0.25em] text-white">V-RENT</p>
          <p class="mt-4 max-w-md text-sm leading-7 text-slate-400">A premium rental experience powered by transparent pricing, concierge support, and a carefully curated vehicle catalog.</p>
        </div>
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Explore</h3>
<ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li><a href="#catalog" class="transition hover:text-white">Catalog</a></li>
            <li><a href="#filters" class="transition hover:text-white">Filters</a></li>
            <li><a href="admin.html" class="transition hover:text-purple-300">Admin</a></li>
          </ul>
        </div>
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Contact</h3>
          <ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li>hello@vrent.in</li>
            <li>+91 98765 43210</li>
            <li>Delhi • Mumbai • Bengaluru</li>
          </ul>
        </div>
      </div>
      <div class="border-t border-white/10 px-4 py-4 text-center text-sm text-slate-500 sm:px-6 lg:px-8">© 2026 V-Rent. Crafted for premium mobility.</div>
    </footer>
  `;
}

function renderCatalogPage() {
  const filtered = getFilteredVehicles();
  return `
    <div class="min-h-screen bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.16),_transparent_35%),linear-gradient(135deg,_#020617,_#111827)]">
      ${renderNav()}
      <main>
        ${renderCatalogHero()}
        ${renderFilterBar()}
        <section class="mx-auto max-w-7xl px-4 pb-12 sm:px-6 lg:px-8">
          <div class="mt-2 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            ${renderVehicleCards(filtered)}
          </div>
        </section>
      </main>
      ${renderFooter()}
    </div>
  `;
}

function renderApp() {
  const app = document.getElementById('app');
  if (!app) return;
  app.innerHTML = renderCatalogPage();
  const count = document.getElementById('resultCount');
  if (count) count.textContent = getFilteredVehicles().length;
  attachCatalogEvents();
  attachModalEvents();
  openBookingIfRequested();
}

function attachCatalogEvents() {
  const menuButton = document.getElementById('menuButton');
  const mobileNav = document.getElementById('mobileNav');
  menuButton?.addEventListener('click', () => mobileNav?.classList.toggle('hidden'));

  document.querySelectorAll('[data-filter]').forEach((element) => {
    element.addEventListener('change', (event) => {
      const filterName = event.target?.dataset.filter;
      if (!filterName) return;
      state[filterName] = event.target.value;
      renderApp();
    });
  });

  document.querySelectorAll('[data-logout-button]').forEach((button) => {
    button.addEventListener('click', handleLogout);
  });

const main = document.querySelector('main');
  main?.addEventListener('click', (event) => {
    const button = event.target?.closest?.('button[data-id]');
    if (!button) return;
    const vehicle = vehicles.find((item) => item.id === Number(button.dataset.id));
    if (vehicle) openBookingModal(vehicle.id, vehicle.name);
  });
}

let currentBookingVehicle = null;

function formatDateForInput(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

function setBookingDefaults() {
  const pickupDate = document.getElementById('pickupDate');
  const returnDate = document.getElementById('returnDate');
  const pickupTime = document.getElementById('pickupTime');
  const returnTime = document.getElementById('returnTime');
  const membershipTier = document.getElementById('membershipTier');
  const pickupCity = document.getElementById('pickupCity');
  const pickupLocation = document.getElementById('pickupLocation');
  const fullName = document.getElementById('fullName');
  const mobileNumber = document.getElementById('mobileNumber');
  const emailAddress = document.getElementById('emailAddress');
  const licenseNumber = document.getElementById('licenseNumber');
  const emergencyContact = document.getElementById('emergencyContact');
  const specialRequests = document.getElementById('specialRequests');

  if (pickupDate) pickupDate.value = formatDateForInput(new Date());
  if (returnDate) {
    const returnDay = new Date();
    returnDay.setDate(returnDay.getDate() + 3);
    returnDate.value = formatDateForInput(returnDay);
  }
  if (pickupTime) pickupTime.value = '10:00';
  if (returnTime) returnTime.value = '18:00';
  if (membershipTier) membershipTier.value = 'Standard';
  if (pickupCity) pickupCity.value = 'Delhi';
  if (pickupLocation) pickupLocation.value = 'Airport';
  const currentUser = getCurrentUser();
  if (fullName) fullName.value = currentUser?.displayName || '';
  if (mobileNumber) mobileNumber.value = '';
  if (emailAddress) emailAddress.value = '';
  if (licenseNumber) licenseNumber.value = '';
  if (emergencyContact) emergencyContact.value = '';
  if (specialRequests) specialRequests.value = '';
}

function calculateBookingSummary() {
  const vehicle = currentBookingVehicle;
  if (!vehicle) return;

  const pickupDate = document.getElementById('pickupDate')?.value;
  const returnDate = document.getElementById('returnDate')?.value;
  const membershipTier = document.getElementById('membershipTier')?.value || 'Standard';

  const pickupMs = pickupDate ? new Date(`${pickupDate}T00:00:00`).getTime() : Date.now();
  const returnMs = returnDate ? new Date(`${returnDate}T00:00:00`).getTime() : pickupMs;
  const dayDiff = Math.max(1, Math.round((returnMs - pickupMs) / 86400000) + 1);

  const subtotal = vehicle.price * dayDiff;
  const gst = Math.round(subtotal * 0.18);
  const deposit = membershipTier === 'Premium' ? 10000 : membershipTier === 'VIP' ? 7000 : 5000;
  const total = subtotal + gst + deposit;

  const summaryDays = document.getElementById('summaryDays');
  const summarySubtotal = document.getElementById('summarySubtotal');
  const summaryGst = document.getElementById('summaryGst');
  const summaryDeposit = document.getElementById('summaryDeposit');
  const summaryTotal = document.getElementById('summaryTotal');
  const summaryPricePerDay = document.getElementById('summaryPricePerDay');
  const summaryVehicleName = document.getElementById('summaryVehicleName');
  const summaryVehicleMeta = document.getElementById('summaryVehicleMeta');
  const summaryBadge = document.getElementById('summaryBadge');

  if (summaryDays) summaryDays.textContent = `${dayDiff}`;
  if (summarySubtotal) summarySubtotal.textContent = `₹${subtotal.toLocaleString()}`;
  if (summaryGst) summaryGst.textContent = `₹${gst.toLocaleString()}`;
  if (summaryDeposit) summaryDeposit.textContent = `₹${deposit.toLocaleString()}`;
  if (summaryTotal) summaryTotal.textContent = `₹${total.toLocaleString()}`;
  if (summaryPricePerDay) summaryPricePerDay.textContent = `₹${vehicle.price.toLocaleString()}/day`;
  if (summaryVehicleName) summaryVehicleName.textContent = vehicle.name;
  if (summaryVehicleMeta) summaryVehicleMeta.textContent = `${vehicle.brand} • ${vehicle.type}`;
  if (summaryBadge) summaryBadge.textContent = vehicle.availability;
}

function renderStatus(message, type = 'info') {
  const bookingStatus = document.getElementById('bookingStatus');
  if (!bookingStatus) return;

  const tones = {
    info: 'text-slate-400',
    success: 'text-emerald-300',
    error: 'text-amber-300',
    offline: 'text-rose-300'
  };

  bookingStatus.className = `text-sm font-medium ${tones[type] || tones.info}`;
  bookingStatus.innerHTML = message;
}

function getPriorityLabel(priorityValue) {
  if (priorityValue >= 10) return 'Premium';
  if (priorityValue >= 5) return 'VIP';
  return 'Standard';
}

function getPriorityTone(priorityValue) {
  if (priorityValue >= 10) return 'border-amber-400/30 bg-amber-500/10 text-amber-300';
  if (priorityValue >= 5) return 'border-fuchsia-400/30 bg-fuchsia-500/10 text-fuchsia-300';
  return 'border-sky-400/30 bg-sky-500/10 text-sky-300';
}

function getEstimatedWaitTime(waitlistCount, priorityValue = 1) {
  if (!waitlistCount) return 'Instant pickup';
  const baseMinutes = priorityValue >= 10 ? 45 : priorityValue >= 5 ? 70 : 95;
  const minutes = Math.max(25, baseMinutes + waitlistCount * 20);
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  return hours > 0 ? `${hours}h ${mins}m` : `${mins}m`;
}

function renderWaitlistDashboard(data, options = {}) {
  const panel = document.getElementById('waitlistPanel');
  const vehicleName = document.getElementById('waitlistVehicleName');
  const statusBadge = document.getElementById('waitlistStatusBadge');
  const messageBox = document.getElementById('waitlistMessage');
  const waitlistCount = document.getElementById('waitlistCount');
  const waitlistPosition = document.getElementById('waitlistPosition');
  const waitlistEstimatedTime = document.getElementById('waitlistEstimatedTime');
  const waitlistList = document.getElementById('waitlistList');

  if (!panel || !vehicleName || !statusBadge || !messageBox || !waitlistCount || !waitlistPosition || !waitlistEstimatedTime || !waitlistList) return;

  if (!data || data.available) {
    panel.classList.add('hidden');
    return;
  }

  panel.classList.remove('hidden');
  vehicleName.textContent = currentBookingVehicle?.name || 'Selected vehicle';
  statusBadge.textContent = 'Unavailable';
  statusBadge.className = 'rounded-full border border-rose-400/20 bg-rose-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-rose-300';

  const queueEntries = Array.isArray(data.queue) ? data.queue : [];
  const count = data.waitlist_count || queueEntries.length || 0;
  const position = data.position || 0;
  const estimated = data.estimated_waiting_time || getEstimatedWaitTime(count, position > 0 ? 1 : 0);

  waitlistCount.textContent = count;
  waitlistPosition.textContent = position > 0 ? `#${position}` : '—';
  waitlistEstimatedTime.textContent = estimated;
  messageBox.innerHTML = data.message || 'A premium waitlist is active for this vehicle.';

  if (!queueEntries.length) {
    waitlistList.innerHTML = '<div class="rounded-2xl border border-dashed border-white/10 bg-slate-900/70 p-3 text-sm text-slate-400">The queue is empty. Be the first to join.</div>';
    return;
  }

  waitlistList.innerHTML = queueEntries.map((entry, index) => {
    const priorityValue = Number(entry.priority) || 1;
    const label = entry.priority_label || getPriorityLabel(priorityValue);
    const tone = getPriorityTone(priorityValue);
    const pulseClass = options.animateNew && entry.name === options.newName ? 'animate-pulse border-cyan-400/50' : '';

    return `
      <div class="rounded-[1rem] border border-white/10 bg-slate-900/70 p-3 ${pulseClass}">
        <div class="flex items-center justify-between gap-3">
          <div class="flex items-center gap-3">
            <div class="flex h-10 w-10 items-center justify-center rounded-full border border-white/10 bg-slate-950/80 text-sm font-semibold text-white">${index + 1}</div>
            <div>
              <p class="font-semibold text-white">${escapeXml(entry.name || 'Guest')}</p>
              <p class="text-sm text-slate-400">${index === 0 ? 'Lead request' : 'Queued request'}</p>
            </div>
          </div>
          <span class="rounded-full border px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] ${tone}">${label}</span>
        </div>
      </div>
    `;
  }).join('');
}

async function refreshWaitlistDashboard(vehicleId) {
  try {
    const response = await fetchApi(`/waitlist/${vehicleId}`);
    if (!response.ok) throw new Error('waitlist unavailable');
    const data = await response.json();
    renderWaitlistDashboard(data);
  } catch (error) {
    const panel = document.getElementById('waitlistPanel');
    const messageBox = document.getElementById('waitlistMessage');
    if (panel && messageBox) {
      panel.classList.remove('hidden');
      messageBox.innerHTML = 'The waitlist service is temporarily unavailable. Please try again shortly.';
    }
  }
}

function setLoadingState() {
  renderStatus(`<span class="flex items-center gap-2"><span class="h-4 w-4 animate-spin rounded-full border-2 border-cyan-400 border-t-transparent"></span><span>Submitting booking request…</span></span>`, 'info');
}

function readBookingForm() {
  return {
    fullName: document.getElementById('fullName')?.value.trim() || '',
    mobileNumber: document.getElementById('mobileNumber')?.value.trim() || '',
    email: document.getElementById('emailAddress')?.value.trim() || '',
    drivingLicenseNumber: document.getElementById('licenseNumber')?.value.trim() || '',
    emergencyContact: document.getElementById('emergencyContact')?.value.trim() || '',
    pickupCity: document.getElementById('pickupCity')?.value.trim() || '',
    pickupLocation: document.getElementById('pickupLocation')?.value.trim() || '',
    pickupDate: document.getElementById('pickupDate')?.value || '',
    pickupTime: document.getElementById('pickupTime')?.value || '',
    returnDate: document.getElementById('returnDate')?.value || '',
    returnTime: document.getElementById('returnTime')?.value || '',
    specialRequests: document.getElementById('specialRequests')?.value.trim() || '',
    membership: document.getElementById('membershipTier')?.value || 'Standard'
  };
}

function buildBookingPayload() {
  if (!currentBookingVehicle) return null;

  const formValues = readBookingForm();
  const pickupDate = formValues.pickupDate;
  const returnDate = formValues.returnDate;
  const pickupMs = pickupDate ? new Date(`${pickupDate}T00:00:00`).getTime() : Date.now();
  const returnMs = returnDate ? new Date(`${returnDate}T00:00:00`).getTime() : pickupMs;
  const rentalDays = Math.max(1, Math.round((returnMs - pickupMs) / 86400000) + 1);

  const membershipValue = { Standard: 1, VIP: 5, Premium: 10 }[formValues.membership] || 1;
  const subtotal = currentBookingVehicle.price * rentalDays;
  const gst = Math.round(subtotal * 0.18);
  const deposit = formValues.membership === 'Premium' ? 10000 : formValues.membership === 'VIP' ? 7000 : 5000;
  const totalCost = subtotal + gst + deposit;

  return {
    name: formValues.fullName,
    priority: membershipValue,
    car_id: currentBookingVehicle.id,
    full_name: formValues.fullName,
    mobile_number: formValues.mobileNumber,
    email: formValues.email,
    driving_license_number: formValues.drivingLicenseNumber,
    emergency_contact: formValues.emergencyContact,
    pickup_city: formValues.pickupCity,
    pickup_location: formValues.pickupLocation,
    pickup_date: formValues.pickupDate,
    return_date: formValues.returnDate,
    pickup_time: formValues.pickupTime,
    return_time: formValues.returnTime,
    rental_days: rentalDays,
    total_cost: totalCost
  };
}

async function submitBookingRequest(payload) {
  const response = await fetchApi('/book', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(payload)
  });

  const responseText = await response.text();
  if (!response.ok) {
    if (response.status === 400) {
      throw new Error(`Validation Errors: ${responseText || 'Please review the booking details.'}`);
    }
    throw new Error(`Booking Failed: ${responseText || 'The server rejected the request.'}`);
  }

  try {
    return JSON.parse(responseText);
  } catch (error) {
    return { message: responseText };
  }
}

async function submitBooking() {
  const bookingStatus = document.getElementById('bookingStatus');
  if (!bookingStatus) return;

  const formValues = readBookingForm();
  const requiredFields = [formValues.fullName, formValues.mobileNumber, formValues.email, formValues.drivingLicenseNumber, formValues.pickupCity, formValues.pickupLocation, formValues.pickupDate, formValues.returnDate, formValues.pickupTime, formValues.returnTime];

  if (requiredFields.some((value) => !value)) {
    renderStatus('Validation Errors: Please complete all required booking fields.', 'error');
    return;
  }

  setLoadingState();
  const submitButton = document.querySelector('#modalForm button[type="submit"]');
  if (submitButton) submitButton.disabled = true;

try {
    const payload = buildBookingPayload();
    if (!payload) {
      renderStatus('Booking Failed: Please select a vehicle before confirming.', 'error');
      return;
    }

    // Save booking to localStorage FIRST so it always appears in dashboard,
    // regardless of whether the backend API is reachable.
    try {
      const currentUser = getCurrentUser();
      if (currentUser && currentUser.username) {
        const allBookings = JSON.parse(localStorage.getItem('vrent_bookings') || '{}');
        if (!allBookings[currentUser.username]) allBookings[currentUser.username] = [];
        const bookingId = Date.now();
        allBookings[currentUser.username].push({
          id: bookingId,
          createdAt: new Date().toISOString(),
          status: 'Pending',
          approvalStatus: 'Pending',
          vehicleId: currentBookingVehicle?.id,
          vehicleName: currentBookingVehicle?.name,
          car_id: currentBookingVehicle?.id,
          pickupDate: formValues.pickupDate,
          returnDate: formValues.returnDate,
          bookingDate: formValues.pickupDate,
          rentalDays: payload.rental_days,
          totalCost: payload.total_cost,
          price: payload.total_cost
        });
        localStorage.setItem('vrent_bookings', JSON.stringify(allBookings));

        // Add notification that booking is pending approval
        const allNotifs = JSON.parse(localStorage.getItem('vrent_notifications') || '{}');
        if (!allNotifs[currentUser.username]) allNotifs[currentUser.username] = [];
        allNotifs[currentUser.username].unshift({
          id: Date.now(),
          type: 'booking',
          title: 'Booking Awaiting Approval',
          message: `Your booking for ${currentBookingVehicle?.name || 'vehicle'} has been submitted and is awaiting admin approval.`,
          time: new Date().toISOString(),
          read: false
        });
        localStorage.setItem('vrent_notifications', JSON.stringify(allNotifs));
      }
    } catch (e) {
      console.log('Dashboard sync skipped:', e);
    }

    // Now attempt the backend booking submit (non-blocking for history).
    let result = null;
    try {
      result = await submitBookingRequest(payload);
    } catch (backendError) {
      // If backend is offline, still show success from localStorage perspective.
      console.log('Backend submit skipped:', backendError);
    }

    const successMessage = result?.success_message || result?.message || 'Booking request submitted! Awaiting admin approval.';
    renderStatus(successMessage, 'success');
    if (result) renderWaitlistDashboard(result, { animateNew: true, newName: formValues.fullName });
  } catch (error) {
    const message = error?.message || 'Booking Failed: Unexpected issue.';
    if (message.includes('Failed to fetch') || message.includes('NetworkError')) {
      renderStatus('Server Offline: The booking service is unavailable right now.', 'offline');
    } else if (message.includes('Validation Errors')) {
      renderStatus(message, 'error');
    } else {
      renderStatus(message, 'error');
    }
  } finally {
    if (submitButton) submitButton.disabled = false;
  }
}

function openBookingModal(carId, carName) {
  const modal = document.getElementById('bookingModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCarId = document.getElementById('modalCarId');

  const vehicle = vehicles.find((item) => item.id === Number(carId));
  if (!modal || !modalTitle || !modalCarId) return;

  currentBookingVehicle = vehicle || null;
  modalCarId.value = carId;
  modalTitle.textContent = `Reserve ${carName}`;
  renderStatus('Your booking request will be prepared instantly on this page.', 'info');
  setBookingDefaults();
  calculateBookingSummary();
  refreshWaitlistDashboard(vehicle?.id);
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBookingModal() {
    const modal = document.getElementById('bookingModal');
  if (!modal) return;
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

// ============================================================
// BOOKING STATUS POPUP (admin approves/rejects)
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

// Check for unacknowledged approval/rejection updates on page load
function checkBookingStatusUpdates() {
  const currentUser = getCurrentUser();
  if (!currentUser || !currentUser.username) return;

  try {
    const allBookings = JSON.parse(localStorage.getItem('vrent_bookings') || '{}');
    const userBookings = allBookings[currentUser.username] || [];
    const latest = [...userBookings].sort((a, b) => new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime())[0];

    if (!latest) return;

    // Only show popup if there's a confirmed/rejected status that hasn't been acknowledged
    if ((latest.status === 'Confirmed' || latest.status === 'Rejected') && !latest.popupShown) {
      showBookingStatusPopup(latest.status, latest.vehicleName);

      // Mark as shown
      const idx = userBookings.findIndex(b => b.id === latest.id);
      if (idx !== -1) {
        userBookings[idx].popupShown = true;
        allBookings[currentUser.username] = userBookings;
        localStorage.setItem('vrent_bookings', JSON.stringify(allBookings));
      }
    }
  } catch (e) {
    console.log('Status check skipped:', e);
  }
}

// Listen for booking status changes from admin tab (cross-tab sync)
window.addEventListener('storage', (event) => {
  if (event.key === 'vrent_bookings') {
    checkBookingStatusUpdates();
  }
});

function attachModalEvents() {
  document.getElementById('closeModal')?.addEventListener('click', closeBookingModal);
  document.getElementById('cancelBooking')?.addEventListener('click', closeBookingModal);
  document.getElementById('bookingModal')?.addEventListener('click', (event) => {
    if (event.target.id === 'bookingModal') closeBookingModal();
  });

  const modalForm = document.getElementById('modalForm');
  modalForm?.addEventListener('input', calculateBookingSummary);
  modalForm?.addEventListener('change', calculateBookingSummary);

  modalForm?.addEventListener('submit', (event) => {
    event.preventDefault();
    submitBooking();
  });
}

initializeQueryState();
renderApp();
checkBookingStatusUpdates();
