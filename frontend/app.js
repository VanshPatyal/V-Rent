const categories = [
  { title: 'Cars', icon: '🚗', description: 'Compact, sedan and premium city drives' },
  { title: 'SUVs', icon: '🛻', description: 'Adventure-ready space and comfort' },
  { title: 'Luxury Cars', icon: '🏎️', description: 'Signature comfort with executive styling' },
  { title: 'Bikes', icon: '🏍️', description: 'Glide through city traffic with ease' },
  { title: 'Electric Vehicles', icon: '⚡', description: 'Zero-emission mobility with instant torque' }
];

const highlights = [
  { title: 'Privacy First', icon: '🔒', description: 'Discreet bookings and secure identity checks' },
  { title: '24x7 Support', icon: '🛟', description: 'Always-on assistance for every ride plan' },
  { title: 'Affordable Pricing', icon: '💸', description: 'Transparent rates with flexible packages' },
  { title: 'Verified Vehicles', icon: '✅', description: 'Inspected and serviced before every handover' },
  { title: 'Priority Waitlist', icon: '🌟', description: 'Skip the queue on high-demand models' }
];

function escapeXml(value) {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function createSvgDataUrl(title, subtitle, accentFrom = '#60a5fa', accentTo = '#22d3ee') {
  const svg = `
    <svg xmlns="http://www.w3.org/2000/svg" width="1200" height="900" viewBox="0 0 1200 900">
      <defs>
        <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stop-color="${accentFrom}" />
          <stop offset="100%" stop-color="${accentTo}" />
        </linearGradient>
      </defs>
      <rect width="1200" height="900" fill="url(#g)" />
      <circle cx="930" cy="220" r="220" fill="rgba(255,255,255,0.15)" />
      <rect x="120" y="260" width="760" height="320" rx="32" fill="rgba(2,6,23,0.55)" stroke="rgba(255,255,255,0.24)" />
      <path d="M180 590C280 500 420 470 560 510C680 545 830 650 960 610" fill="none" stroke="rgba(255,255,255,0.28)" stroke-width="12" stroke-linecap="round" />
      <text x="180" y="390" font-family="Inter, Arial, sans-serif" font-size="72" font-weight="700" fill="white">${escapeXml(title)}</text>
      <text x="180" y="450" font-family="Inter, Arial, sans-serif" font-size="30" font-weight="500" fill="rgba(255,255,255,0.9)">${escapeXml(subtitle)}</text>
      <rect x="180" y="490" width="220" height="10" rx="5" fill="rgba(255,255,255,0.85)" />
      <rect x="180" y="515" width="160" height="10" rx="5" fill="rgba(255,255,255,0.6)" />
    </svg>
  `;
  return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(svg)}`;
}

const vehicles = [
  {
    id: 1,
    name: 'BMW 330i',
    type: 'Luxury Sedan',
    price: '₹4,800 / day',
    status: 'Available',
    image: createSvgDataUrl('BMW 330i', 'Luxury Sedan'),
    badge: 'New Arrival'
  },
  {
    id: 2,
    name: 'Mercedes GLC',
    type: 'Premium SUV',
    price: '₹6,200 / day',
    status: 'Priority',
    image: createSvgDataUrl('Mercedes GLC', 'Premium SUV'),
    badge: 'Trending'
  },
  {
    id: 3,
    name: 'Range Rover Evoque',
    type: 'Luxury SUV',
    price: '₹8,500 / day',
    status: 'Available',
    image: createSvgDataUrl('Range Rover Evoque', 'Luxury SUV'),
    badge: 'Executive Pick'
  },
  {
    id: 4,
    name: 'Audi A6',
    type: 'Executive Ride',
    price: '₹5,600 / day',
    status: 'Available',
    image: createSvgDataUrl('Audi A6', 'Executive Ride'),
    badge: 'Limited'
  },
  {
    id: 5,
    name: 'Royal Enfield Himalayan',
    type: 'Adventure Bike',
    price: '₹2,100 / day',
    status: 'Priority',
    image: createSvgDataUrl('Royal Enfield Himalayan', 'Adventure Bike'),
    badge: 'Adventure'
  },
  {
    id: 6,
    name: 'Tesla Model 3',
    type: 'Electric',
    price: '₹3,900 / day',
    status: 'Available',
    image: createSvgDataUrl('Tesla Model 3', 'Electric'),
    badge: 'Eco Luxe'
  }
];

const reviews = [
  {
    name: 'Aarav K.',
    role: 'Business Traveler',
    quote: 'The process felt premium from start to finish. The car arrived spotless and the support team was seamless.'
  },
  {
    name: 'Neha S.',
    role: 'Weekend Explorer',
    quote: 'Their SUV collection is fantastic and the concierge service made every detail effortless.'
  },
  {
    name: 'Rohan P.',
    role: 'Luxury Rental Member',
    quote: 'Fast booking, polished vehicles, and pricing that actually feels fair for premium rentals.'
  }
];

const faqs = [
  {
    question: 'How does V-Rent compare to traditional rental services?',
    answer: 'We focus on premium quality, faster convenience, and a more curated fleet with 24x7 concierge support.'
  },
  {
    question: 'Can I book a vehicle for a weekend getaway?',
    answer: 'Absolutely. We offer flexible daily, weekend, and extended rentals with transparent pricing.'
  },
  {
    question: 'Is there a priority waitlist for high-demand luxury cars?',
    answer: 'Yes. Members can join the priority waitlist and receive early access to popular vehicles.'
  },
  {
    question: 'Do you provide airport pickup and delivery?',
    answer: 'We offer optional pickup and delivery across major metro areas for a premium experience.'
  }
];

function renderNav() {
  return `
    <header class="sticky top-0 z-40 border-b border-white/10 bg-slate-950/80 backdrop-blur-xl">
      <div class="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
        <a href="#home" class="flex items-center gap-3">
          <div class="flex h-10 w-10 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500 to-cyan-400 text-lg font-black text-white shadow-lg shadow-blue-500/30">V</div>
          <div>
            <p class="text-lg font-semibold tracking-[0.25em] text-white">V-RENT</p>
            <p class="text-xs uppercase tracking-[0.35em] text-slate-400">Luxury Mobility</p>
          </div>
        </a>
        <nav class="hidden items-center gap-6 text-sm font-medium text-slate-300 md:flex">
          <a href="#home" class="transition hover:text-white">Home</a>
          <a href="#vehicles" class="transition hover:text-white">Vehicles</a>
          <a href="#about" class="transition hover:text-white">About</a>
          <a href="#contact" class="transition hover:text-white">Contact</a>
        </nav>
        <div class="hidden items-center gap-3 md:flex">
          <a href="admin.html" class="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-purple-400 hover:text-white">Admin</a>
          <a href="dashboard.html" class="rounded-full border border-white/10 px-4 py-2 text-sm font-medium text-slate-200 transition hover:border-blue-400 hover:text-white">Login</a>
          <a href="dashboard.html" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-4 py-2 text-sm font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">Register</a>
        </div>
        <button id="menuButton" class="rounded-full border border-white/10 p-2 text-slate-200 md:hidden">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      <div id="mobileNav" class="hidden border-t border-white/10 bg-slate-950/95 px-4 py-4 md:hidden">
        <div class="flex flex-col gap-3 text-sm font-medium text-slate-300">
          <a href="#home" class="transition hover:text-white">Home</a>
          <a href="#vehicles" class="transition hover:text-white">Vehicles</a>
          <a href="#about" class="transition hover:text-white">About</a>
          <a href="#contact" class="transition hover:text-white">Contact</a>
          <a href="admin.html" class="transition hover:text-white">Admin</a>
          <a href="dashboard.html" class="rounded-full border border-white/10 px-3 py-2 text-center text-white">Login</a>
          <a href="dashboard.html" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-3 py-2 text-center font-semibold text-white">Register</a>
        </div>
      </div>
    </header>
  `;
}

function renderHero() {
  return `
    <section id="home" class="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8 lg:py-16">
      <div class="relative overflow-hidden rounded-[2rem] border border-white/10 bg-slate-900/70 shadow-soft">
        <div class="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1600&q=80')] bg-cover bg-center"></div>
        <div class="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/85 to-slate-900/30"></div>
        <div class="relative grid gap-10 px-6 py-10 sm:px-8 lg:grid-cols-[1.1fr_0.9fr] lg:px-12 lg:py-16">
          <div class="max-w-2xl">
            <div class="inline-flex items-center rounded-full border border-blue-400/30 bg-blue-500/10 px-4 py-2 text-sm font-medium text-blue-200">
              Premium rentals • Luxury fleet • Priority membership
            </div>
            <h1 class="mt-6 text-4xl font-black leading-tight text-white sm:text-5xl lg:text-6xl">Rent Your Dream Ride</h1>
            <p class="mt-4 max-w-xl text-lg text-slate-300 sm:text-xl">Cars, SUVs and Bikes across India with a concierge-style booking experience.</p>
            <div class="mt-8 flex flex-wrap gap-3">
              <a href="#vehicles" class="rounded-full bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-500/30 transition hover:opacity-90">Browse Vehicles</a>
              <a href="#contact" class="rounded-full border border-white/15 bg-white/10 px-5 py-3 font-semibold text-slate-100 transition hover:bg-white/20">Become a Partner</a>
            </div>
            <div class="mt-8 grid gap-3 sm:grid-cols-3">
              <div class="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <p class="text-2xl font-semibold text-white">150+</p>
                <p class="text-sm text-slate-400">Premium vehicles</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <p class="text-2xl font-semibold text-white">24/7</p>
                <p class="text-sm text-slate-400">Support desk</p>
              </div>
              <div class="rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur-md">
                <p class="text-2xl font-semibold text-white">4.9★</p>
                <p class="text-sm text-slate-400">Guest rating</p>
              </div>
            </div>
          </div>
          <div class="rounded-[1.75rem] border border-white/10 bg-slate-900/60 p-4 backdrop-blur-xl">
            <img src="${createSvgDataUrl('V-Rent', 'Luxury mobility • concierge-ready')}" alt="Luxury vehicle showcase" class="h-[320px] w-full rounded-[1.25rem] object-cover sm:h-[400px]" />
            <div class="mt-4 rounded-[1.25rem] border border-white/10 bg-slate-950/70 p-4">
              <div class="flex items-center justify-between">
                <div>
                  <p class="text-sm font-semibold text-slate-300">This week’s spotlight</p>
                  <p class="text-lg font-semibold text-white">BMW M4 • Priority access</p>
                </div>
                <span class="rounded-full bg-emerald-500/15 px-3 py-1 text-sm font-medium text-emerald-300">Available now</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `;
}

function renderSearch() {
  return `
    <section class="mx-auto max-w-7xl px-4 pb-6 sm:px-6 lg:px-8">
      <div class="rounded-[2rem] border border-white/10 bg-slate-900/70 p-5 shadow-soft backdrop-blur-xl sm:p-7">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Search your ride</p>
            <h2 class="text-2xl font-semibold text-white">Reserve in a few clicks</h2>
          </div>
          <p class="text-sm text-slate-400">Pick your city, choose your dates, and unlock premium mobility.</p>
        </div>
        <form class="mt-6 grid gap-4 lg:grid-cols-[1.2fr_1fr_1fr_1fr_auto]">
          <label class="rounded-2xl border border-white/10 bg-slate-950/80 p-3">
            <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Pickup city</span>
            <select class="w-full bg-transparent text-sm text-white outline-none">
              <option>Delhi</option><option>Mumbai</option><option>Bengaluru</option><option>Hyderabad</option>
            </select>
          </label>
          <label class="rounded-2xl border border-white/10 bg-slate-950/80 p-3">
            <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Pickup date</span>
            <input type="date" class="w-full bg-transparent text-sm text-white outline-none" />
          </label>
          <label class="rounded-2xl border border-white/10 bg-slate-950/80 p-3">
            <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Return date</span>
            <input type="date" class="w-full bg-transparent text-sm text-white outline-none" />
          </label>
          <label class="rounded-2xl border border-white/10 bg-slate-950/80 p-3">
            <span class="mb-2 block text-xs font-semibold uppercase tracking-[0.25em] text-slate-500">Vehicle type</span>
            <select class="w-full bg-transparent text-sm text-white outline-none">
              <option>Any</option><option>Cars</option><option>SUVs</option><option>Bikes</option><option>Electric</option>
            </select>
          </label>
          <button type="submit" class="rounded-2xl bg-gradient-to-r from-blue-500 to-cyan-400 px-5 py-3 font-semibold text-white shadow-lg shadow-blue-500/20 transition hover:opacity-90">Search</button>
        </form>
      </div>
    </section>
  `;
}

function renderCategories() {
  const cards = categories.map((item) => `
    <div class="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-5 shadow-soft">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-2xl">${item.icon}</div>
      <h3 class="mt-4 text-lg font-semibold text-white">${item.title}</h3>
      <p class="mt-2 text-sm leading-6 text-slate-400">${item.description}</p>
    </div>
  `).join('');
  return `
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Explore categories</p>
          <h2 class="text-2xl font-semibold text-white">Curated by experience and lifestyle</h2>
        </div>
        <p class="max-w-xl text-sm text-slate-400">Choose from city runabouts to executive luxury and adventure-ready two-wheelers.</p>
      </div>
      <div class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">${cards}</div>
    </section>
  `;
}

function renderWhyChoose() {
  const cards = highlights.map((item) => `
    <div class="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft">
      <div class="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br from-blue-500/20 to-cyan-400/20 text-xl">${item.icon}</div>
      <h3 class="mt-4 text-lg font-semibold text-white">${item.title}</h3>
      <p class="mt-2 text-sm leading-6 text-slate-400">${item.description}</p>
    </div>
  `).join('');
  return `
    <section id="about" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="rounded-[2rem] border border-white/10 bg-gradient-to-br from-slate-900/90 via-slate-900/80 to-slate-950/90 p-6 sm:p-8 lg:p-10">
        <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Why choose V-Rent</p>
            <h2 class="text-2xl font-semibold text-white">Luxury, privacy, and confidence built into every ride</h2>
          </div>
          <p class="max-w-xl text-sm text-slate-400">Whether you need a quick city escape or a high-end weekend experience, every detail is designed around your comfort.</p>
        </div>
        <div class="mt-8 grid gap-5 md:grid-cols-2 xl:grid-cols-5">${cards}</div>
      </div>
    </section>
  `;
}

function renderVehicles() {
  const cards = vehicles.map((vehicle) => `
    <article class="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-slate-900/70 shadow-soft">
      <div class="relative h-56 overflow-hidden">
        <img src="${vehicle.image}" alt="${vehicle.name}" class="h-full w-full object-cover transition duration-500 group-hover:scale-105" />
        <div class="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
        <span class="absolute left-4 top-4 rounded-full border border-blue-400/20 bg-blue-500/15 px-3 py-1 text-xs font-semibold uppercase tracking-[0.25em] text-blue-200">${vehicle.badge}</span>
        <span class="absolute bottom-4 right-4 rounded-full bg-slate-950/70 px-3 py-1 text-sm font-semibold text-white">${vehicle.price}</span>
      </div>
      <div class="p-6">
        <div class="flex items-center justify-between">
          <div>
            <p class="text-sm font-semibold uppercase tracking-[0.25em] text-blue-400">${vehicle.type}</p>
            <h3 class="mt-1 text-xl font-semibold text-white">${vehicle.name}</h3>
          </div>
          <span class="rounded-full ${vehicle.status === 'Available' ? 'bg-emerald-500/15 text-emerald-300' : 'bg-amber-500/15 text-amber-300'} px-3 py-1 text-sm font-medium">${vehicle.status}</span>
        </div>
        <button onclick="openBookingModal(${vehicle.id}, '${vehicle.name}')" class="mt-6 w-full rounded-2xl bg-slate-800 px-4 py-3 font-semibold text-white transition hover:bg-blue-600">${vehicle.status === 'Available' ? 'Reserve now' : 'Join waitlist'}</button>
      </div>
    </article>
  `).join('');
  return `
    <section id="vehicles" class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Featured vehicles</p>
          <h2 class="text-2xl font-semibold text-white">Premium rides curated for every mood</h2>
        </div>
        <p class="max-w-xl text-sm text-slate-400">From seamless city commutes to polished weekend escapes, each vehicle is selected for comfort and impact.</p>
      </div>
      <div class="mt-8 grid gap-6 md:grid-cols-2 xl:grid-cols-3">${cards}</div>
    </section>
  `;
}

function renderReviews() {
  const cards = reviews.map((review) => `
    <div class="rounded-[1.5rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft">
      <p class="text-lg leading-8 text-slate-300">“${review.quote}”</p>
      <div class="mt-6">
        <p class="font-semibold text-white">${review.name}</p>
        <p class="text-sm text-slate-400">${review.role}</p>
      </div>
    </div>
  `).join('');
  return `
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">Customer reviews</p>
          <h2 class="text-2xl font-semibold text-white">Loved by guests across India</h2>
        </div>
        <p class="max-w-xl text-sm text-slate-400">A premium experience is reflected in every review and every return guest.</p>
      </div>
      <div class="mt-8 grid gap-5 lg:grid-cols-3">${cards}</div>
    </section>
  `;
}

function renderFaq() {
  const items = faqs.map((faq) => `
    <div class="faq-item rounded-[1.25rem] border border-white/10 bg-slate-900/70 px-5 py-4" data-open="false">
      <button class="flex w-full items-center justify-between text-left">
        <span class="text-base font-semibold text-white">${faq.question}</span>
        <span class="text-2xl text-blue-300">+</span>
      </button>
      <div class="faq-answer mt-3 hidden text-sm leading-7 text-slate-400">${faq.answer}</div>
    </div>
  `).join('');
  return `
    <section class="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8 lg:py-12">
      <div class="rounded-[2rem] border border-white/10 bg-slate-900/70 p-6 shadow-soft sm:p-8">
        <div class="max-w-2xl">
          <p class="text-sm font-semibold uppercase tracking-[0.3em] text-blue-400">FAQ</p>
          <h2 class="mt-2 text-2xl font-semibold text-white">Everything you need to know about booking</h2>
        </div>
        <div class="mt-8 grid gap-4 lg:grid-cols-2">${items}</div>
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
          <p class="mt-4 max-w-md text-sm leading-7 text-slate-400">Premium vehicle rentals designed for modern luxury, privacy-first travel, and effortless access across India.</p>
        </div>
        <div>
          <h3 class="text-sm font-semibold uppercase tracking-[0.25em] text-slate-400">Quick links</h3>
<ul class="mt-4 space-y-3 text-sm text-slate-300">
            <li><a href="#home" class="transition hover:text-white">Home</a></li>
            <li><a href="#vehicles" class="transition hover:text-white">Vehicles</a></li>
            <li><a href="#about" class="transition hover:text-white">About</a></li>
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

function renderApp() {
  const app = document.getElementById('app');
  app.innerHTML = [renderNav(), renderHero(), renderSearch(), renderCategories(), renderWhyChoose(), renderVehicles(), renderReviews(), renderFaq(), renderFooter()].join('');
}

function setupInteractions() {
  const menuButton = document.getElementById('menuButton');
  const mobileNav = document.getElementById('mobileNav');
  menuButton?.addEventListener('click', () => mobileNav?.classList.toggle('hidden'));

  document.querySelectorAll('.faq-item button').forEach((button) => {
    button.addEventListener('click', () => {
      const item = button.closest('.faq-item');
      const answer = item?.querySelector('.faq-answer');
      document.querySelectorAll('.faq-item').forEach((faqItem) => {
        const faqAnswer = faqItem.querySelector('.faq-answer');
        if (faqItem !== item) {
          faqItem.dataset.open = 'false';
          faqAnswer?.classList.add('hidden');
        }
      });
      const isOpen = item?.dataset.open === 'true';
      if (item) {
        item.dataset.open = isOpen ? 'false' : 'true';
        answer?.classList.toggle('hidden', isOpen);
      }
    });
  });
}

function openBookingModal(carId, carName) {
  const modal = document.getElementById('bookingModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCarId = document.getElementById('modalCarId');
  const statusMessage = document.getElementById('statusMessage');
  const userName = document.getElementById('userName');
  modalCarId.value = carId;
  modalTitle.textContent = `Reserve ${carName}`;
  statusMessage.textContent = '';
  userName.value = '';
  modal.classList.remove('hidden');
  modal.classList.add('flex');
}

function closeBookingModal() {
  const modal = document.getElementById('bookingModal');
  modal.classList.add('hidden');
  modal.classList.remove('flex');
}

function attachModalEvents() {
  document.getElementById('closeModal')?.addEventListener('click', closeBookingModal);
  document.getElementById('bookingModal')?.addEventListener('click', (event) => {
    if (event.target.id === 'bookingModal') closeBookingModal();
  });

  document.getElementById('modalForm')?.addEventListener('submit', (event) => {
    event.preventDefault();
    const statusMessage = document.getElementById('statusMessage');
    const name = document.getElementById('userName').value.trim();
    if (!name) {
      statusMessage.textContent = 'Please enter your name to proceed.';
      statusMessage.className = 'mt-4 text-sm text-amber-300';
      return;
    }
    statusMessage.textContent = `Thanks, ${name}. Your premium reservation request is on the way.`;
    statusMessage.className = 'mt-4 text-sm font-medium text-emerald-300';
    setTimeout(closeBookingModal, 1400);
  });
}

renderApp();
setupInteractions();
attachModalEvents();