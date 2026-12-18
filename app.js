/* ============================================
   RIDEEASE — app.js
   Vanilla JavaScript | No frameworks
   ============================================ */

'use strict';

/* ────── DATA ────── */
const BUSES = [
  {
    id: 1, name: "KPN Travels Premium",
    operator: "KPN Travels Pvt Ltd",
    type: "Volvo AC", seats: 40, available: 12, booked: [2,5,8,11,14,18,22,25,28,31,36,37,38,39,40],
    departure: "21:00", arrival: "05:00", duration: "8h 00m",
    from: "Chennai", to: "Bangalore",
    price: 899, rating: 4.7,
    amenities: ["AC", "WiFi", "Charging Port", "Blanket"],
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 2, name: "SRS Travels Royal",
    operator: "SRS Travels",
    type: "AC Sleeper", seats: 36, available: 8, booked: [1,3,6,9,13,17,21,24,26,30,33,35,36],
    departure: "22:30", arrival: "06:00", duration: "7h 30m",
    from: "Chennai", to: "Bangalore",
    price: 1100, rating: 4.5,
    amenities: ["AC", "Sleeper", "Charging Port", "Water"],
    img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 3, name: "Parveen Travels Deluxe",
    operator: "Parveen Travels",
    type: "Non-AC Sleeper", seats: 40, available: 22, booked: [4,7,10,15,19,23,27,29],
    departure: "20:00", arrival: "05:30", duration: "9h 30m",
    from: "Chennai", to: "Bangalore",
    price: 550, rating: 4.1,
    amenities: ["Sleeper", "Fan", "Water"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
    tier: "budget"
  },
  {
    id: 4, name: "Kallada G4 Sleeper",
    operator: "Kallada Travels",
    type: "AC Sleeper", seats: 30, available: 5, booked: [1,2,4,6,8,10,12,14,16,18,20,22,24,26,28,30],
    departure: "23:00", arrival: "06:30", duration: "7h 30m",
    from: "Coimbatore", to: "Chennai",
    price: 1200, rating: 4.8,
    amenities: ["AC", "Sleeper", "WiFi", "Blanket", "Charging"],
    img: "https://images.unsplash.com/photo-1607868894064-2b6e7ed1b324?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 5, name: "Orange Tours Express",
    operator: "Orange Tours & Travels",
    type: "Volvo AC", seats: 40, available: 18, booked: [3,7,11,15,19,23,27,31,35,38,39,40],
    departure: "07:00", arrival: "18:00", duration: "11h 00m",
    from: "Chennai", to: "Hyderabad",
    price: 1350, rating: 4.6,
    amenities: ["AC", "WiFi", "Meals", "USB Charge", "Blanket"],
    img: "https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 6, name: "Chintamani Roadways",
    operator: "Chintamani Group",
    type: "Seater", seats: 50, available: 30, booked: [2,5,8,11,14,17,20,23,26,29,32,35,38,41,44,47,49,50],
    departure: "06:00", arrival: "12:00", duration: "6h 00m",
    from: "Madurai", to: "Trichy",
    price: 280, rating: 3.9,
    amenities: ["Fan", "Water"],
    img: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&auto=format&fit=crop&q=80",
    tier: "budget"
  },
  {
    id: 7, name: "TNSTC Ultra Deluxe",
    operator: "Tamil Nadu State Transport",
    type: "AC Seater", seats: 44, available: 20, booked: [1,3,6,9,13,17,21,24,28,32,36,40,43,44],
    departure: "09:00", arrival: "16:00", duration: "7h 00m",
    from: "Chennai", to: "Coimbatore",
    price: 480, rating: 4.3,
    amenities: ["AC", "Seater", "TV"],
    img: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=600&auto=format&fit=crop&q=80",
    tier: "budget"
  },
  {
    id: 8, name: "IntrCity Smart Bus",
    operator: "IntrCity Pvt Ltd",
    type: "Volvo AC", seats: 36, available: 14, booked: [5,10,15,20,25,30,35,36],
    departure: "23:45", arrival: "08:30", duration: "8h 45m",
    from: "Bangalore", to: "Chennai",
    price: 949, rating: 4.6,
    amenities: ["AC", "WiFi", "Snacks", "Charging", "Blanket"],
    img: "https://images.unsplash.com/photo-1570125909517-53cb21c89ff2?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 9, name: "Raj National Express",
    operator: "Raj National Travels",
    type: "Non-AC Sleeper", seats: 40, available: 26, booked: [3,6,9,12,15,18,21,24,27,30,33,36,38,39],
    departure: "19:00", arrival: "05:00", duration: "10h 00m",
    from: "Chennai", to: "Madurai",
    price: 420, rating: 3.8,
    amenities: ["Sleeper", "Fan"],
    img: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=600&auto=format&fit=crop&q=80",
    tier: "budget"
  },
  {
    id: 10, name: "Paulo Travels Luxury",
    operator: "Paulo Travels",
    type: "Volvo AC", seats: 40, available: 9, booked: [2,4,6,8,10,12,14,16,18,20,22,24,26,28,30,32,34,36,38,40],
    departure: "21:30", arrival: "08:00", duration: "10h 30m",
    from: "Bangalore", to: "Mumbai",
    price: 1800, rating: 4.7,
    amenities: ["AC", "WiFi", "Meals", "Sleeper", "Blanket", "USB"],
    img: "https://images.unsplash.com/photo-1607868894064-2b6e7ed1b324?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  },
  {
    id: 11, name: "Zingbus Express",
    operator: "Zingbus",
    type: "AC Seater", seats: 40, available: 23, booked: [2,7,12,17,22,27,32,37,38,39,40],
    departure: "10:00", arrival: "17:30", duration: "7h 30m",
    from: "Delhi", to: "Jaipur",
    price: 650, rating: 4.5,
    amenities: ["AC", "WiFi", "Charging", "Water"],
    img: "https://images.unsplash.com/photo-1474487548417-781cb71495f3?w=600&auto=format&fit=crop&q=80",
    tier: "budget"
  },
  {
    id: 12, name: "NueGo EV Bus",
    operator: "NueGo (GreenCell)",
    type: "AC Seater EV", seats: 40, available: 16, booked: [1,5,9,13,17,21,25,29,33,37,38,39,40],
    departure: "07:30", arrival: "15:00", duration: "7h 30m",
    from: "Hyderabad", to: "Bangalore",
    price: 1100, rating: 4.9,
    amenities: ["AC", "WiFi", "EV", "USB-C", "Entertainment"],
    img: "https://images.unsplash.com/photo-1570125909232-eb263c188f7e?w=600&auto=format&fit=crop&q=80",
    tier: "premium"
  }
];

const POPULAR_ROUTES = [
  { from: "Chennai", to: "Bangalore", price: "₹899", time: "8h", tag: "Most Popular", icon: "fas fa-fire" },
  { from: "Coimbatore", to: "Chennai", price: "₹550", time: "7h", tag: "Daily Buses", icon: "fas fa-route" },
  { from: "Madurai", to: "Trichy", price: "₹280", time: "3h", tag: "Frequent", icon: "fas fa-clock" },
  { from: "Chennai", to: "Hyderabad", price: "₹1,200", time: "11h", tag: "Overnight", icon: "fas fa-moon" },
  { from: "Bangalore", to: "Mumbai", price: "₹1,800", time: "10h", tag: "Long Haul", icon: "fas fa-road" },
  { from: "Delhi", to: "Jaipur", price: "₹650", time: "5h", tag: "Budget Pick", icon: "fas fa-tag" },
  { from: "Kochi", to: "Bangalore", price: "₹950", time: "9h", tag: "Scenic", icon: "fas fa-mountain" },
  { from: "Pune", to: "Mumbai", price: "₹400", time: "4h", tag: "Quick Hop", icon: "fas fa-bolt" },
];

const REVIEWS = [
  {
    text: "Absolutely seamless booking experience! The seat selection was intuitive and the bus was spot on time. Will use RideEase for every trip from now on.",
    stars: 5, name: "Karthik Rajan", loc: "Chennai",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg"
  },
  {
    text: "The Volvo sleeper was incredibly comfortable. WiFi worked throughout the journey and the driver was courteous. Great value for the price!",
    stars: 5, name: "Priya Nair", loc: "Kochi",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg"
  },
  {
    text: "Booking was super quick and the e-ticket arrived in seconds. The 25% off first booking offer was a nice touch. Definitely recommending to friends.",
    stars: 4, name: "Arjun Sharma", loc: "Bangalore",
    avatar: "https://randomuser.me/api/portraits/men/18.jpg"
  },
  {
    text: "Live tracking and real-time updates kept me informed throughout. The customer support team was also helpful when I needed to reschedule.",
    stars: 5, name: "Meena Sundaram", loc: "Madurai",
    avatar: "https://randomuser.me/api/portraits/women/65.jpg"
  },
  {
    text: "Affordable rates compared to other platforms. The seat layout view is really helpful in choosing the right spot. 10/10 for user experience.",
    stars: 4, name: "Rohit Desai", loc: "Pune",
    avatar: "https://randomuser.me/api/portraits/men/54.jpg"
  },
  {
    text: "Used the student discount code and got a great deal on my trip home for Diwali. The bus was clean and arrived ahead of schedule!",
    stars: 5, name: "Sneha Krishnan", loc: "Coimbatore",
    avatar: "https://randomuser.me/api/portraits/women/28.jpg"
  }
];

const OFFERS = [
  {
    title: "First Booking Offer",
    desc: "Brand new to RideEase? Save 25% on your first ticket, no minimum fare required.",
    code: "FIRST25",
    discount: 25, type: "percent",
    color: "linear-gradient(135deg, #FF5722, #FF8C00)",
    icon: "fas fa-gift",
    terms: "Valid for new users only. One-time use. Applicable on all routes."
  },
  {
    title: "Student Discount",
    desc: "Verified students get 10% off every booking. Upload your ID to unlock.",
    code: "STUDENT10",
    discount: 10, type: "percent",
    color: "linear-gradient(135deg, #2979FF, #00BCD4)",
    icon: "fas fa-graduation-cap",
    terms: "Requires student ID verification. Valid Mon–Thu only."
  },
  {
    title: "Festival Special",
    desc: "Celebrate with family — flat 20% off on bookings during festival seasons.",
    code: "FEST20",
    discount: 20, type: "percent",
    color: "linear-gradient(135deg, #9C27B0, #E91E63)",
    icon: "fas fa-star-and-crescent",
    terms: "Valid during Diwali, Pongal, Onam & Eid seasons."
  },
  {
    title: "Weekend Cashback",
    desc: "Book for Sat or Sun departures and get ₹100 cashback directly to your wallet.",
    code: "WEEKEND100",
    discount: 100, type: "flat",
    color: "linear-gradient(135deg, #26D07C, #0097A7)",
    icon: "fas fa-wallet",
    terms: "Cashback credited within 24hrs. Min booking ₹500."
  },
  {
    title: "Senior Citizens",
    desc: "Travellers above 60 years enjoy 15% off on all routes, every day.",
    code: "SENIOR15",
    discount: 15, type: "percent",
    color: "linear-gradient(135deg, #607D8B, #455A64)",
    icon: "fas fa-heart",
    terms: "Age proof required at boarding. Valid on all operators."
  },
  {
    title: "RideEase Wallet",
    desc: "Load ₹500+ in your wallet and get an extra ₹50 bonus credited instantly.",
    code: "WALLET50",
    discount: 50, type: "flat",
    color: "linear-gradient(135deg, #FF9800, #F44336)",
    icon: "fas fa-coins",
    terms: "One-time bonus per user. Expires in 30 days."
  }
];

const COUPONS = {
  FIRST25:   { discount: 25, type: "percent", label: "25% Off" },
  STUDENT10: { discount: 10, type: "percent", label: "10% Off" },
  FEST20:    { discount: 20, type: "percent", label: "20% Off" },
  WEEKEND100:{ discount: 100, type: "flat",   label: "₹100 Off" },
  SENIOR15:  { discount: 15, type: "percent", label: "15% Off" },
  WALLET50:  { discount: 50, type: "flat",    label: "₹50 Off" },
};

/* ────── STATE ────── */
let currentBus       = null;
let selectedSeats    = [];
let appliedDiscount  = 0;
let filteredBuses    = [];
let allBuses         = [...BUSES];
let currentPage      = 'home';

/* ────── INIT ────── */
document.addEventListener('DOMContentLoaded', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => { loader.classList.add('hidden'); }, 1800);

  // Set today as min date
  const today = new Date().toISOString().split('T')[0];
  document.getElementById('journeyDate').min = today;
  document.getElementById('journeyDate').value = today;

  renderRoutes();
  renderPremiumBuses();
  renderBudgetBuses();
  renderReviews();
  renderOffers();

  // Scroll navbar effect
  window.addEventListener('scroll', () => {
    document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 40);
  });
});

/* ────── PAGE ROUTING ────── */
function showPage(page) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const target = document.getElementById('page-' + page);
  if (target) { target.classList.add('active'); currentPage = page; }
  window.scrollTo({ top: 0, behavior: 'smooth' });

  // update nav active
  document.querySelectorAll('.nav-link').forEach(l => l.classList.remove('active'));
  const map = { home: 0, results: 1, offers: 2, login: 3 };
  const links = document.querySelectorAll('.nav-link');
  if (map[page] !== undefined && links[map[page]]) links[map[page]].classList.add('active');

  if (page === 'results' && filteredBuses.length === 0) {
    filteredBuses = [...allBuses];
    renderResults(filteredBuses);
  }
}

function toggleMenu() {
  document.getElementById('navLinks').classList.toggle('open');
}

/* ────── RENDER ROUTES ────── */
function renderRoutes() {
  const g = document.getElementById('routesGrid');
  g.innerHTML = POPULAR_ROUTES.map(r => `
    <div class="route-card" onclick="quickSearch('${r.from}','${r.to}')">
      <div class="route-icon"><i class="${r.icon}"></i></div>
      <div class="route-info">
        <h4>${r.from} → ${r.to}</h4>
        <span>${r.time} · ${r.tag}</span>
      </div>
      <div class="route-price">${r.price}</div>
    </div>
  `).join('');
}

function quickSearch(from, to) {
  document.getElementById('fromCity').value = from;
  document.getElementById('toCity').value   = to;
  searchBuses();
}

/* ────── RENDER PREMIUM BUSES ────── */
function renderPremiumBuses() {
  const g  = document.getElementById('premiumBusGrid');
  const bs = BUSES.filter(b => b.tier === 'premium').slice(0, 4);
  g.innerHTML = bs.map(b => busThumbCard(b, true)).join('');
}
function renderBudgetBuses() {
  const g  = document.getElementById('budgetBusGrid');
  const bs = BUSES.filter(b => b.tier === 'budget').slice(0, 4);
  g.innerHTML = bs.map(b => busThumbCard(b, false)).join('');
}

function busThumbCard(b, isPremium) {
  const badge = isPremium
    ? `<div class="bus-badge">${b.type}</div>`
    : `<div class="bus-budget-badge">Budget</div>`;
  const amenityIcons = { AC: 'fas fa-snowflake', WiFi: 'fas fa-wifi', Sleeper: 'fas fa-bed', Meals: 'fas fa-utensils', Water: 'fas fa-tint' };
  return `
    <div class="bus-thumb" onclick="openBus(${b.id})">
      <div class="bus-thumb-img">
        <img src="${b.img}" alt="${b.name}" loading="lazy" />
        ${badge}
      </div>
      <div class="bus-thumb-info">
        <h4>${b.name}</h4>
        <div class="bus-thumb-meta">
          <span><i class="fas fa-route"></i> ${b.from} → ${b.to}</span>
          <span><i class="fas fa-clock"></i> ${b.duration}</span>
          <span><i class="fas fa-star" style="color:#FFB300"></i> ${b.rating}</span>
        </div>
        <div class="bus-thumb-footer">
          <div class="bus-thumb-price">₹${b.price.toLocaleString()}</div>
          <button class="bus-thumb-btn">Book Now</button>
        </div>
      </div>
    </div>
  `;
}

/* ────── RENDER REVIEWS ────── */
function renderReviews() {
  document.getElementById('reviewsGrid').innerHTML = REVIEWS.map(r => `
    <div class="review-card">
      <div class="review-stars">${'★'.repeat(r.stars)}${'☆'.repeat(5 - r.stars)}</div>
      <p class="review-text">"${r.text}"</p>
      <div class="reviewer">
        <img src="${r.avatar}" alt="${r.name}" class="reviewer-avatar" />
        <div class="reviewer-info">
          <h5>${r.name}</h5>
          <span><i class="fas fa-map-marker-alt"></i> ${r.loc}</span>
        </div>
      </div>
    </div>
  `).join('');
}

/* ────── RENDER OFFERS ────── */
function renderOffers() {
  document.getElementById('offersGrid').innerHTML = OFFERS.map(o => `
    <div class="offer-card">
      <div class="offer-card-header" style="background:${o.color}">
        <i class="${o.icon}"></i>
        <h3>${o.title}</h3>
        <p>${o.desc}</p>
      </div>
      <div class="offer-card-body">
        <div class="coupon-tag" style="border-color:${o.color.split(',')[0].replace('linear-gradient(135deg, ', '')};color:${o.color.split(',')[0].replace('linear-gradient(135deg, ', '')}"
             onclick="copyCoupon('${o.code}', this)">
          <i class="fas fa-tag"></i> ${o.code}
          <i class="fas fa-copy" style="font-size:0.8rem;opacity:0.6"></i>
        </div>
        <div class="copy-msg" id="msg-${o.code}">✓ Copied to clipboard!</div>
        <p class="offer-terms"><strong>T&C:</strong> ${o.terms}</p>
      </div>
    </div>
  `).join('');
}

function copyCoupon(code, el) {
  navigator.clipboard.writeText(code).catch(() => {});
  showToast(`Coupon "${code}" copied!`);
  const msg = document.getElementById('msg-' + code);
  if (msg) { msg.style.display = 'block'; setTimeout(() => msg.style.display = 'none', 2200); }
}

/* ────── SEARCH BUSES ────── */
function searchBuses() {
  const from = document.getElementById('fromCity').value;
  const to   = document.getElementById('toCity').value;
  const date = document.getElementById('journeyDate').value;

  if (!from) { showToast('Please select departure city.'); return; }
  if (!to)   { showToast('Please select destination city.'); return; }
  if (from === to) { showToast('Departure and destination cannot be the same.'); return; }
  if (!date) { showToast('Please select a journey date.'); return; }

  // Filter + fallback to all buses
  let results = allBuses.filter(b =>
    b.from.toLowerCase() === from.toLowerCase() &&
    b.to.toLowerCase()   === to.toLowerCase()
  );
  if (results.length === 0) results = [...allBuses]; // demo fallback

  filteredBuses = results;
  document.getElementById('resultsRouteLabel').textContent = `${from} → ${to}`;
  document.getElementById('resultsMeta').textContent = `${results.length} buses found`;
  renderResults(results);
  showPage('results');
}

function applyFilters() {
  const type = document.getElementById('filterType').value;
  const sort = document.getElementById('filterSort').value;
  const dep  = document.getElementById('filterDep').value;

  let res = [...filteredBuses];

  if (type !== 'all') res = res.filter(b => b.type.includes(type));

  if (dep !== 'all') {
    res = res.filter(b => {
      const h = parseInt(b.departure.split(':')[0]);
      if (dep === 'morning')   return h >= 6  && h < 12;
      if (dep === 'afternoon') return h >= 12 && h < 18;
      if (dep === 'evening')   return h >= 18 || h < 6;
      return true;
    });
  }

  if (sort === 'price')     res.sort((a, b) => a.price - b.price);
  if (sort === 'duration')  res.sort((a, b) => a.duration.localeCompare(b.duration));
  if (sort === 'departure') res.sort((a, b) => a.departure.localeCompare(b.departure));

  document.getElementById('resultsMeta').textContent = `${res.length} buses found`;
  renderResults(res);
}

function renderResults(buses) {
  const list = document.getElementById('busResultsList');
  if (!buses.length) {
    list.innerHTML = `<div style="text-align:center;padding:60px 20px;color:var(--muted)">
      <i class="fas fa-bus" style="font-size:3rem;margin-bottom:16px;display:block;opacity:0.3"></i>
      <p style="font-size:1.1rem">No buses found for the selected filters.</p>
    </div>`;
    return;
  }
  list.innerHTML = buses.map(b => busResultCard(b)).join('');
}

function busResultCard(b) {
  const seatsClass = b.available <= 5 ? 'seats-low' : 'seats-left';
  const seatsText  = b.available <= 5 ? `⚡ Only ${b.available} left!` : `${b.available} seats available`;
  const amenityMap = {
    AC: '<i class="fas fa-snowflake"></i> AC',
    WiFi: '<i class="fas fa-wifi"></i> WiFi',
    Sleeper: '<i class="fas fa-bed"></i> Sleeper',
    Meals: '<i class="fas fa-utensils"></i> Meals',
    Charging: '<i class="fas fa-bolt"></i> Charging',
    Blanket: '<i class="fas fa-star"></i> Blanket',
  };

  return `
    <div class="bus-result-card">
      <div class="bus-result-img">
        <img src="${b.img}" alt="${b.name}" loading="lazy" />
        <div class="type-badge">${b.type}</div>
      </div>
      <div class="bus-result-body">
        <div class="bus-result-name">${b.name}</div>
        <div class="bus-result-operator"><i class="fas fa-building"></i> ${b.operator}</div>
        <div class="bus-timing">
          <div class="time-block">
            <div class="time">${b.departure}</div>
            <div class="label">${b.from}</div>
          </div>
          <div class="duration-line">
            <div class="duration-text">${b.duration}</div>
            <div class="duration-bar"></div>
          </div>
          <div class="time-block">
            <div class="time">${b.arrival}</div>
            <div class="label">${b.to}</div>
          </div>
        </div>
        <div class="bus-result-tags">
          ${b.amenities.slice(0, 4).map(a => `<span class="tag">${amenityMap[a] || a}</span>`).join('')}
          <span class="tag green"><i class="fas fa-star"></i> ${b.rating}</span>
        </div>
      </div>
      <div class="bus-result-action">
        <div class="result-price">₹${b.price.toLocaleString()}<small>per seat</small></div>
        <div class="${seatsClass}">${seatsText}</div>
        <button class="select-seat-btn" onclick="openSeatSelection(${b.id})">
          <i class="fas fa-chair"></i> Select Seat
        </button>
      </div>
    </div>
  `;
}

function openBus(id) {
  const bus = BUSES.find(b => b.id === id);
  if (!bus) return;
  // Quick-fill search if no from/to set
  document.getElementById('fromCity').value = bus.from;
  document.getElementById('toCity').value   = bus.to;
  filteredBuses = BUSES.filter(b => b.from === bus.from && b.to === bus.to);
  document.getElementById('resultsRouteLabel').textContent = `${bus.from} → ${bus.to}`;
  document.getElementById('resultsMeta').textContent = `${filteredBuses.length} buses found`;
  renderResults(filteredBuses);
  showPage('results');
}

/* ────── SEAT SELECTION ────── */
function openSeatSelection(busId) {
  currentBus    = BUSES.find(b => b.id === busId);
  selectedSeats = [];
  appliedDiscount = 0;
  if (!currentBus) return;

  document.getElementById('seatsBusName').textContent = currentBus.name;
  document.getElementById('seatBusHeader').innerHTML = `
    <h3>${currentBus.name}</h3>
    <p><i class="fas fa-route"></i> ${currentBus.from} → ${currentBus.to} &nbsp;|&nbsp; <i class="fas fa-clock"></i> ${currentBus.departure} – ${currentBus.arrival} &nbsp;|&nbsp; ${currentBus.duration}</p>
  `;

  renderSeatGrid('lowerDeck',  1, 20);
  renderSeatGrid('upperDeck', 21, currentBus.seats);

  const hasUpper = currentBus.seats > 20;
  document.getElementById('upperDeckLabel').style.display = hasUpper ? 'block' : 'none';
  document.getElementById('upperDeck').style.display      = hasUpper ? 'grid'  : 'none';

  updateSummary();
  showPage('seats');
}

function renderSeatGrid(containerId, start, end) {
  const container = document.getElementById(containerId);
  container.innerHTML = '';

  for (let i = start; i <= end; i++) {
    const isBooked   = currentBus.booked.includes(i);
    const isSelected = selectedSeats.includes(i);
    const status     = isBooked ? 'booked' : (isSelected ? 'selected' : 'available');
    const label      = String.fromCharCode(64 + Math.ceil(i / 4)) + ((i % 4 === 0) ? 4 : i % 4);

    const seat = document.createElement('div');
    seat.className = `seat ${status}`;
    seat.innerHTML = `<i class="fas fa-chair"></i><span>${i}</span>`;
    seat.dataset.seatNum = i;

    if (!isBooked) {
      seat.addEventListener('click', () => toggleSeat(i, seat));
    }
    container.appendChild(seat);
  }
}

function toggleSeat(num, el) {
  if (selectedSeats.includes(num)) {
    selectedSeats = selectedSeats.filter(s => s !== num);
    el.className = 'seat available';
  } else {
    if (selectedSeats.length >= 6) { showToast('Max 6 seats per booking.'); return; }
    selectedSeats.push(num);
    el.className = 'seat selected';
  }
  updateSummary();
}

function updateSummary() {
  const fare      = currentBus ? currentBus.price : 0;
  const total     = fare * selectedSeats.length;
  let   finalFare = total;

  if (appliedDiscount > 0) {
    finalFare = total - appliedDiscount;
    if (finalFare < 0) finalFare = 0;
  }

  const date = document.getElementById('journeyDate').value || 'Not selected';
  document.getElementById('sumBus').textContent   = currentBus ? currentBus.name : '—';
  document.getElementById('sumRoute').textContent = currentBus ? `${currentBus.from} → ${currentBus.to}` : '—';
  document.getElementById('sumDate').textContent  = date;
  document.getElementById('sumDep').textContent   = currentBus ? currentBus.departure : '—';
  document.getElementById('sumSeats').textContent = selectedSeats.length ? selectedSeats.join(', ') : 'None';
  document.getElementById('sumFare').textContent  = `₹${fare.toLocaleString()}`;
  document.getElementById('sumTotal').textContent = `₹${finalFare.toLocaleString()}`;
}

function applyCoupon() {
  const code = document.getElementById('couponCode').value.trim().toUpperCase();
  const msg  = document.getElementById('couponMsg');

  if (!code) { msg.textContent = 'Enter a coupon code.'; msg.className = 'coupon-msg error'; return; }
  if (!COUPONS[code]) { msg.textContent = 'Invalid coupon code.'; msg.className = 'coupon-msg error'; return; }
  if (!selectedSeats.length) { msg.textContent = 'Select at least one seat first.'; msg.className = 'coupon-msg error'; return; }

  const c     = COUPONS[code];
  const total = currentBus.price * selectedSeats.length;
  appliedDiscount = c.type === 'percent' ? Math.round(total * c.discount / 100) : c.discount;

  msg.textContent = `✓ ${c.label} applied! You save ₹${appliedDiscount}.`;
  msg.className = 'coupon-msg success';
  updateSummary();
}

function proceedBooking() {
  if (!selectedSeats.length) { showToast('Please select at least one seat.'); return; }
  buildConfirmPage();
  showPage('confirm');
}

/* ────── BOOKING CONFIRMATION ────── */
function buildConfirmPage() {
  const fare      = currentBus.price * selectedSeats.length;
  const tax       = Math.round(fare * 0.05);
  const service   = 45;
  const discount  = appliedDiscount;
  const total     = fare + tax + service - discount;
  const date      = document.getElementById('journeyDate').value;

  document.getElementById('confirmBusDetails').innerHTML = `
    <h4><i class="fas fa-bus"></i> Bus Details</h4>
    <div class="confirm-row"><span>Bus Name</span><span class="confirm-info">${currentBus.name}</span></div>
    <div class="confirm-row"><span>Operator</span><span class="confirm-info">${currentBus.operator}</span></div>
    <div class="confirm-row"><span>Bus Type</span><span class="confirm-info">${currentBus.type}</span></div>
    <div class="confirm-row"><span>Route</span><span class="confirm-info">${currentBus.from} → ${currentBus.to}</span></div>
    <div class="confirm-row"><span>Journey Date</span><span class="confirm-info">${formatDate(date)}</span></div>
    <div class="confirm-row"><span>Departure</span><span class="confirm-info">${currentBus.departure}</span></div>
    <div class="confirm-row"><span>Arrival</span><span class="confirm-info">${currentBus.arrival}</span></div>
    <div class="confirm-row"><span>Duration</span><span class="confirm-info">${currentBus.duration}</span></div>
    <div class="confirm-row"><span>Seat(s)</span><span class="confirm-info">${selectedSeats.join(', ')}</span></div>
  `;

  document.getElementById('confirmFareDetails').innerHTML = `
    <h4><i class="fas fa-receipt"></i> Fare Breakdown</h4>
    <div class="confirm-row"><span>Base Fare</span><span class="confirm-info">₹${fare.toLocaleString()}</span></div>
    <div class="confirm-row"><span>GST (5%)</span><span class="confirm-info">₹${tax.toLocaleString()}</span></div>
    <div class="confirm-row"><span>Service Fee</span><span class="confirm-info">₹${service}</span></div>
    ${discount ? `<div class="confirm-row" style="color:var(--green)"><span>Discount</span><span class="confirm-info" style="color:var(--green)">-₹${discount.toLocaleString()}</span></div>` : ''}
    <div class="confirm-row" style="font-weight:800"><span>Total Payable</span><span class="confirm-info" style="color:var(--orange);font-size:1.1rem">₹${total.toLocaleString()}</span></div>
  `;
}

function confirmBooking() {
  const name   = document.getElementById('passengerName').value.trim();
  const mobile = document.getElementById('passengerMobile').value.trim();
  const email  = document.getElementById('passengerEmail').value.trim();
  const age    = document.getElementById('passengerAge').value.trim();

  if (!name)   { showToast('Please enter passenger name.'); return; }
  if (!/^\d{10}$/.test(mobile)) { showToast('Enter a valid 10-digit mobile number.'); return; }
  if (!validateEmail(email))    { showToast('Enter a valid email address.'); return; }
  if (!age || age < 1 || age > 120) { showToast('Enter a valid age.'); return; }

  const pnr = 'RE' + Date.now().toString().slice(-8).toUpperCase();
  document.getElementById('pnrNumber').textContent = pnr;
  document.getElementById('modalMsg').textContent  =
    `Booking confirmed for ${selectedSeats.length} seat(s) on ${currentBus.name}. PNR: ${pnr}`;

  document.getElementById('successModal').classList.add('active');
}

function closeModal() {
  document.getElementById('successModal').classList.remove('active');
  selectedSeats = []; appliedDiscount = 0; currentBus = null;
  showPage('home');
}

/* ────── LOGIN VALIDATION ────── */
function validateLogin() {
  const mobile = document.getElementById('loginMobile').value.trim();
  const pass   = document.getElementById('loginPass').value.trim();
  let valid = true;

  clearErr(['loginMobileErr','loginPassErr']);
  if (!/^\d{10}$/.test(mobile)) { showErr('loginMobileErr', 'Enter a valid 10-digit mobile number.'); valid = false; }
  if (pass.length < 6)          { showErr('loginPassErr',   'Password must be at least 6 characters.'); valid = false; }

  if (valid) {
    showToast('Login successful! Welcome back 👋');
    setTimeout(() => showPage('home'), 1500);
  }
}

/* ────── REGISTER VALIDATION ────── */
function validateRegister() {
  const name    = document.getElementById('regName').value.trim();
  const email   = document.getElementById('regEmail').value.trim();
  const mobile  = document.getElementById('regMobile').value.trim();
  const pass    = document.getElementById('regPass').value.trim();
  const confirm = document.getElementById('regConfirmPass').value.trim();
  let valid = true;

  clearErr(['regNameErr','regEmailErr','regMobileErr','regPassErr','regConfirmPassErr']);

  if (name.length < 3)             { showErr('regNameErr',        'Name must be at least 3 characters.'); valid = false; }
  if (!validateEmail(email))        { showErr('regEmailErr',       'Enter a valid email address.'); valid = false; }
  if (!/^\d{10}$/.test(mobile))    { showErr('regMobileErr',      'Enter a valid 10-digit mobile number.'); valid = false; }
  if (pass.length < 8)             { showErr('regPassErr',        'Password must be at least 8 characters.'); valid = false; }
  if (pass !== confirm)            { showErr('regConfirmPassErr', 'Passwords do not match.'); valid = false; }

  if (valid) {
    showToast('Account created! Please log in.');
    setTimeout(() => showPage('login'), 1500);
  }
}

/* ────── HELPERS ────── */
function swapCities() {
  const f = document.getElementById('fromCity');
  const t = document.getElementById('toCity');
  const tmp = f.value; f.value = t.value; t.value = tmp;
}

function togglePass(id, btn) {
  const inp = document.getElementById(id);
  inp.type = inp.type === 'password' ? 'text' : 'password';
  btn.querySelector('i').className = inp.type === 'password' ? 'fas fa-eye' : 'fas fa-eye-slash';
}

function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function showErr(id, msg) {
  const el = document.getElementById(id);
  if (el) el.textContent = msg;
}

function clearErr(ids) {
  ids.forEach(id => { const el = document.getElementById(id); if (el) el.textContent = ''; });
}

function formatDate(dateStr) {
  if (!dateStr) return '—';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });
}

function showToast(msg, duration = 2800) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  setTimeout(() => t.classList.remove('show'), duration);
}
