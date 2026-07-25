/* ==========================================================================
   Pizzeria Antonio Sorbillo - Application Logic
   ========================================================================== */

// 1. Menu Items Data
const MENU_DATA = [
  {
    id: 'margherita-buonissima',
    name: 'Pizza Margherita Buonissima',
    category: 'le-classiche',
    price: 8.50,
    image: 'assets/hero_pizza.png',
    description: 'Pomodoro San Marzano DOP, Mozzarella di Bufala Campana DOP, basilico fresco di campo, olio EVO.',
    popular: true,
    vegan: false,
    glutenFree: false,
    topics: 'margherita impasto'
  },
  {
    id: 'diavola',
    name: 'Pizza Diavola',
    category: 'le-speciali',
    price: 9.50,
    image: 'assets/diavola.png',
    description: 'Pomodoro San Marzano DOP, Mozzarella fiordilatte, salame piccante napoletano, basilico fresco, olio piccante.',
    popular: true,
    vegan: false,
    glutenFree: false,
    topics: 'impasto servizio'
  },
  {
    id: 'salsiccia-friarielli',
    name: 'Salsiccia E Friarielli',
    category: 'le-speciali',
    price: 10.50,
    image: 'assets/salsiccia.png',
    description: 'Provola affumicata campana, salsiccia di maiale paesana sbriciolata, friarielli napoletani saltati in padella con aglio e peperoncino.',
    popular: true,
    vegan: false,
    glutenFree: false,
    topics: 'impasto'
  },
  {
    id: 'pizza-gluten-free',
    name: 'Pizza Margherita Gluten Free',
    category: 'senza-glutine',
    price: 10.00,
    image: 'assets/hero_pizza.png',
    description: 'Preparata nel forno dedicato con miscela di farine certificate senza glutine, pomodoro San Marzano DOP e fior di latte.',
    popular: true,
    vegan: false,
    glutenFree: true,
    topics: 'prezzi'
  },
  {
    id: 'calzone-napoletano',
    name: 'Calzone Napoletano Classico',
    category: 'le-speciali',
    price: 9.80,
    image: 'assets/diavola.png',
    description: 'Ripieno al forno con ricotta fresca di bufala, fiordilatte, salame napoletano, pepe nero e pomodoro in superficie.',
    popular: true,
    vegan: false,
    glutenFree: false,
    topics: 'impasto'
  },
  {
    id: 'capricciosa',
    name: 'Pizza Capricciosa',
    category: 'le-classiche',
    price: 10.50,
    image: 'assets/diavola.png',
    description: 'Pomodoro San Marzano DOP, fiordilatte, prosciutto cotto alta qualità, funghi champignon freschi, carciofi e olive nere.',
    popular: false,
    vegan: false,
    glutenFree: false,
    topics: 'impasto'
  },
  {
    id: 'pizza-cicolone',
    name: 'Pizza Cicolone',
    category: 'le-speciali',
    price: 11.00,
    image: 'assets/salsiccia.png',
    description: 'Provola affumicata, cicoli napoletani croccanti, ricotta fresca, pepe nero e scaglie di Parmigiano Reggiano DOP.',
    popular: false,
    vegan: false,
    glutenFree: false,
    topics: 'impasto'
  },
  {
    id: 'vegetariana',
    name: 'Pizza Vegetariana dell\'Orto',
    category: 'le-classiche',
    price: 9.00,
    image: 'assets/salsiccia.png',
    description: 'Pomodoro San Marzano, fiordilatte, melanzane grigliate, zucchine alla scapece, peperoni arrostiti e basilico.',
    popular: false,
    vegan: true,
    glutenFree: false,
    topics: 'margherita'
  },
  {
    id: 'spritz-aperol',
    name: 'Spritz Aperol',
    category: 'bevande',
    price: 5.00,
    image: 'assets/drinks.png',
    description: 'Prosecco DOC, Aperol, seltz e fetta d\'arancia fresca servito con ghiaccio.',
    popular: true,
    vegan: true,
    glutenFree: true,
    topics: 'prezzi'
  },
  {
    id: 'limoncello-meloncello',
    name: 'Limoncello & Meloncello Artigianale',
    category: 'bevande',
    price: 3.50,
    image: 'assets/drinks.png',
    description: 'Liquore tradizionale napoletano ai limoni della Costiera Amalfitana o crema di melone servito ghiacciato.',
    popular: true,
    vegan: true,
    glutenFree: true,
    topics: 'servizio'
  },
  {
    id: 'birra-napoletana',
    name: 'Birra Artigianale Nastro Azzurro / Piwo',
    category: 'bevande',
    price: 4.50,
    image: 'assets/drinks.png',
    description: 'Birra chiara fresca alla spina 33cl / 50cl.',
    popular: true,
    vegan: true,
    glutenFree: false,
    topics: 'prezzi'
  },
  {
    id: 'rhum-arancia',
    name: 'Rhum all\'Arancia e Dolci Napoletani',
    category: 'bevande',
    price: 4.00,
    image: 'assets/drinks.png',
    description: 'Digestivo aromatico a fine pasto o Rum invecchiato alle scorze d\'arancia.',
    popular: false,
    vegan: true,
    glutenFree: true,
    topics: 'servizio'
  }
];

// 2. Multilingual Dictionary (IT & EN)
const TRANSLATIONS = {
  it: {
    pitchBannerText: "Dimostrazione per <strong>Antonio Sorbillo</strong> — Sito web ad alta conversione con Prenotazioni Dirette e Menu Multilingue.",
    pitchHighlightsBtn: "Perché Acquistare",
    topBarHours: "Aperto oggi fino alle 00:00",
    topBarStatus: "Attesa attuale: ~15 minuti",
    navHome: "Home",
    navWaitTime: "Orari e Attesa",
    navMenu: "Il Menù",
    navStory: "Tradizione",
    navReviews: "Recensioni (4.8★)",
    navContact: "Contatti",
    btnBookTable: "Prenota Tavolo",
    heroBadge1: "Storica Pizzeria Napoletana",
    heroTitleSub: "Cotta nel Forno a Legna",
    heroSubtitle: "In Via dei Tribunali 38, l'arte centenaria dell'impasto ad alta digeribilità, Pomodoro San Marzano DOP e Mozzarella di Bufala di Campania.",
    high1Title: "Forno a 485°C",
    high1Sub: "Cottura in 60 secondi",
    high2Title: "Lievitazione 24H",
    high2Sub: "Digeribilità perfetta",
    high3Title: "100% DOP & Bio",
    high3Sub: "Prodotti locali campani",
    btnViewMenu: "Sfoglia il Menù",
    btnReserve: "Prenota un Tavolo",
    btnPitchDemo: "Demo Vendita",
    heroPriceLabel: "Prezzo medio:",
    floatingBadge1Title: "Margherita Buonissima",
    tagQueue: "Affluenza in Tempo Reale",
    titleQueue: "Pianifica la Tua Visita in Via dei Tribunali",
    subQueue: "Monitora l'attesa dal vivo ed evita le lunghe file con la prenotazione prioritaria.",
    statusLiveNow: "Stato Attuale (LIVE):",
    statusLessBusy: "Meno affollato del solito",
    waitMinutes: "minuti di attesa stimati",
    statusSpend: "Tempo medio di permanenza: 45 min – 1.5 ore",
    btnFastPass: "Salta la Fila - Prenota Ora",
    popularTimesTitle: "Previsione Oraria Affluenza",
    tagMenu: "Il Menù Tradizionale",
    titleMenu: "Gusto Antico, Ingredienti di Prima Scelta",
    subMenu: "Seleziona una categoria o filtra per preferenze alimentari (Senza Glutine, Vegano, Popolari).",
    catAll: "Tutto il Menù",
    catClassics: "Le Classiche",
    catSpecials: "Le Speciali",
    catGlutenFree: "Senza Glutine",
    catDrinks: "Bevande & Dolci",
    chipPopular: "I Più Popolari",
    chipVegan: "Opzioni Vegane",
    chipGF: "Gluten Free",
    tagStory: "Tradizione e Passione",
    titleStory: "Il Segreto della Pizza di Antonio Sorbillo",
    leadStory: "Nel cuore di Via dei Tribunali 38, la famiglia Sorbillo tramanda da generazioni l'autentica ricetta della pizza napoletana stesa a mano.",
    sTab1: "1. L'Impasto 24H",
    sTab2: "2. Il Forno a Legna",
    sTab3: "3. Eccellenze DOP",
    storyImpastoText: "Farina di grano tenero tipo 00 selezionata, acqua pura, pochissimo lievito di birra ed una maturazione lenta di 24 ore a temperatura controllata. Il risultato è un cornicione alto, alveolato e straordinariamente leggero.",
    storyFornoText: "Il nostro forno in mattoni refrattari e legna di faggio raggiunge i 485°C. La cottura dura soli 60-90 secondi, creando la caratteristica maculatura a \"pelle di leopardo\" senza mai asciugare l'impasto.",
    storyIngredientiText: "Utilizziamo esclusivamente Pomodoro San Marzano DOP dell'Agro Sarnese-Nocerino, Mozzarella di Bufala Campana DOP, Basilico fresco di campo e Olio Extravergine d'Oliva spremuto a freddo.",
    sf1: "Certificato di Tradizione Neapoletana",
    sf2: "Opzioni Gluten Free certificate in forno dedicato",
    tagBooking: "Prenotazione online",
    titleBooking: "Assicurati il Tuo Tavolo senza Attesa",
    subBooking: "Compila il modulo per riservare un tavolo interno o nell'area outdoor di Via dei Tribunali.",
    perk1Title: "Conferma Immediata",
    perk1Sub: "Ricevi la conferma via SMS / Email",
    perk2Title: "Preferenza Posto",
    perk2Sub: "Tavolo interno o Dehor all'aperto",
    perk3Title: "Seggioloni & Accessibilità",
    perk3Sub: "Adatto a famiglie e gruppi",
    formTitle: "Modulo di Prenotazione",
    lblName: "Nome e Cognome *",
    lblPhone: "Telefono / WhatsApp *",
    lblDate: "Data *",
    lblTime: "Orario *",
    lblGuests: "Numero Ospiti *",
    lblSeating: "Preferenza Posizione",
    lblNotes: "Note Speciali (Allergie, Seggiolone)",
    btnSubmitBooking: "Conferma Prenotazione Tavolo",
    tagReviews: "Opinioni dei Clienti",
    titleReviews: "Oltre 6.155 Recensioni su Google (4.8 ★)",
    subReviews: "Scopri cosa dicono i nostri ospiti locali e turisti da tutto il mondo.",
    tagContact: "Dove Siamo",
    titleContact: "Vieni a Trovarci in Via dei Tribunali",
    cAddressTitle: "Indirizzo:",
    cPhoneTitle: "Telefono & Prenotazioni:",
    cHoursTitle: "Orari di Apertura:",
    cHoursText: "Lunedì – Domenica: 12:00 – 00:00 (Orario Continuato)",
    cPriceTitle: "Fascia di Prezzo:",
    btnDirections: "Ottieni Indicazioni Navigatore",
    btnCall: "Chiama Ora",
    footerDesc: "La vera pizza napoletana artigianale dal 1935 in Via dei Tribunali 38, Napoli.",
    fCol1: "Link Rapidi",
    fCol2: "Certificazioni",
    cartTitle: "Il Tuo Ordine",
    cartSubtotal: "Subtotale:",
    cartTotal: "Totale:",
    ordPickup: "Ritiro in Pizzeria (Takeaway)",
    ordTable: "Ordinazione al Tavolo",
    btnCheckout: "Invia Ordine",
    optDough: "1. Scegli l'Impasto",
    optExtras: "2. Aggiungi Extra DOP",
    btnAddCustom: "Aggiungi all'Ordine"
  },
  en: {
    pitchBannerText: "Sales Demo for <strong>Antonio Sorbillo</strong> — High-conversion website with Direct Table Bookings & Multilingual Menu.",
    pitchHighlightsBtn: "Why Buy This",
    topBarHours: "Open today until 12:00 AM",
    topBarStatus: "Current wait: ~15 minutes",
    navHome: "Home",
    navWaitTime: "Hours & Live Queue",
    navMenu: "Menu",
    navStory: "Tradition",
    navReviews: "Reviews (4.8★)",
    navContact: "Contact Us",
    btnBookTable: "Book a Table",
    heroBadge1: "Historic Neapolitan Pizzeria",
    heroTitleSub: "Baked in Wood-Fired Oven",
    heroSubtitle: "At Via dei Tribunali 38, experience century-old light fermentation art, DOP San Marzano Tomatoes, and Campania Buffalo Mozzarella.",
    high1Title: "485°C Oven",
    high1Sub: "Baked in 60 seconds",
    high2Title: "24H Fermentation",
    high2Sub: "Perfect digestibility",
    high3Title: "100% DOP & Organic",
    high3Sub: "Local Neapolitan ingredients",
    btnViewMenu: "Explore Menu",
    btnReserve: "Reserve a Table",
    btnPitchDemo: "Sales Pitch Demo",
    heroPriceLabel: "Average price:",
    floatingBadge1Title: "Margherita Buonissima",
    tagQueue: "Live Queue Monitor",
    titleQueue: "Plan Your Visit to Via dei Tribunali",
    subQueue: "Track live waiting times and skip long lines with priority table reservations.",
    statusLiveNow: "Current Status (LIVE):",
    statusLessBusy: "Less busy than usual",
    waitMinutes: "estimated wait minutes",
    statusSpend: "Typical visit duration: 45 min – 1.5 hours",
    btnFastPass: "Skip Line - Reserve Table",
    popularTimesTitle: "Hourly Crowd Forecast",
    tagMenu: "Traditional Menu",
    titleMenu: "Authentic Taste, Finest Ingredients",
    subMenu: "Filter menu categories or dietary options (Gluten-Free, Vegan, Popular dishes).",
    catAll: "Full Menu",
    catClassics: "The Classics",
    catSpecials: "House Specials",
    catGlutenFree: "Gluten Free",
    catDrinks: "Drinks & Desserts",
    chipPopular: "Most Popular",
    chipVegan: "Vegan Options",
    chipGF: "Gluten Free",
    tagStory: "Heritage & Craft",
    titleStory: "The Secret Behind Antonio Sorbillo's Pizza",
    leadStory: "In the beating heart of Via dei Tribunali 38, the Sorbillo family preserves the authentic Neapolitan hand-stretched pizza craft.",
    sTab1: "1. 24H Fermentation",
    sTab2: "2. Wood-Fired Oven",
    sTab3: "3. DOP Ingredients",
    storyImpastoText: "Selected soft wheat flour, pure spring water, minimal yeast and a slow 24-hour maturation at controlled temperature for a soft, airy crust.",
    storyFornoText: "Our refractory brick oven powered by beechwood burns at 485°C. Flash-baking takes just 60 to 90 seconds, producing iconic leopard-spot crust blisters.",
    storyIngredientiText: "We exclusively use DOP San Marzano tomatoes from Agro Sarnese-Nocerino, fresh Campania Buffalo Mozzarella DOP, and extra virgin olive oil.",
    sf1: "Certified Traditional Neapolitan Pizzeria",
    sf2: "Certified Gluten Free options in dedicated oven",
    tagBooking: "Online Reservation",
    titleBooking: "Secure Your Table Without Waiting",
    subBooking: "Fill out the form to reserve indoor seating or outdoor tables on Via dei Tribunali.",
    perk1Title: "Instant Confirmation",
    perk1Sub: "Receive SMS / Email confirmation",
    perk2Title: "Seating Choice",
    perk2Sub: "Indoor air-conditioned or outdoor patio",
    perk3Title: "High Chairs & Accessible",
    perk3Sub: "Family and group friendly",
    formTitle: "Reservation Form",
    lblName: "Full Name *",
    lblPhone: "Phone / WhatsApp *",
    lblDate: "Date *",
    lblTime: "Time *",
    lblGuests: "Guests *",
    lblSeating: "Seating Preference",
    lblNotes: "Special Notes (Allergies, High Chair)",
    btnSubmitBooking: "Confirm Table Booking",
    tagReviews: "Guest Feedback",
    titleReviews: "Over 6,155 Reviews on Google (4.8 ★)",
    subReviews: "See what local food lovers and international travelers say about us.",
    tagContact: "Find Us",
    titleContact: "Visit Us at Via dei Tribunali",
    cAddressTitle: "Address:",
    cPhoneTitle: "Phone & Reservations:",
    cHoursTitle: "Opening Hours:",
    cHoursText: "Monday – Sunday: 12:00 PM – 12:00 AM (Non-stop)",
    cPriceTitle: "Price Range:",
    btnDirections: "Get GPS Directions",
    btnCall: "Call Now",
    footerDesc: "Authentic hand-stretched Neapolitan pizza since 1935 at Via dei Tribunali 38, Naples.",
    fCol1: "Quick Links",
    fCol2: "Certifications",
    cartTitle: "Your Order",
    cartSubtotal: "Subtotal:",
    cartTotal: "Total:",
    ordPickup: "Pizzeria Pickup (Takeaway)",
    ordTable: "Dine-In Table Order",
    btnCheckout: "Submit Order",
    optDough: "1. Select Dough Base",
    optExtras: "2. Add Extra DOP Toppings",
    btnAddCustom: "Add to Order"
  }
};

// 3. Application State
let currentLang = 'it';
let cart = [];
let activeCategory = 'all';
let activeDietFilter = null;
let currentCustomItem = null;

// Hourly Crowd Data per Day
const CROWD_DATA = {
  Mon: [10, 15, 45, 80, 60, 25, 15, 30, 85, 95, 70, 30],
  Tue: [10, 20, 50, 75, 55, 20, 15, 35, 80, 90, 65, 25],
  Wed: [10, 20, 55, 85, 60, 25, 20, 40, 85, 95, 75, 30],
  Thu: [15, 25, 60, 90, 65, 30, 20, 45, 90, 100, 80, 40],
  Fri: [20, 35, 75, 95, 80, 40, 30, 60, 95, 100, 90, 55],
  Sat: [25, 45, 90, 100, 85, 45, 35, 70, 100, 100, 95, 65],
  Sun: [30, 50, 95, 100, 90, 40, 30, 65, 90, 95, 85, 45]
};
const HOURS_LABELS = ["12:00", "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", "19:00", "20:00", "21:00", "22:00", "23:00"];

// Document Ready Initialization
document.addEventListener('DOMContentLoaded', () => {
  initLanguageSwitcher();
  initPopularTimesWidget();
  renderMenu();
  initMenuFilters();
  initStoryTabs();
  initReservationForm();
  initCartDrawer();
  initPizzaCustomModal();
  initPitchSalesModal();
  initMobileNav();
  initReviewsFilter();
  
  // Set default reservation date to today
  const dateInput = document.getElementById('res-date');
  if (dateInput) {
    const today = new Date().toISOString().split('T')[0];
    dateInput.value = today;
    dateInput.min = today;
  }
});

/* --------------------------------------------------------------------------
   Menu Rendering & Filtering Logic
   -------------------------------------------------------------------------- */
function renderMenu() {
  const grid = document.getElementById('menu-grid');
  const searchVal = document.getElementById('menu-search')?.value.toLowerCase().trim() || '';

  const filtered = MENU_DATA.filter(item => {
    // Category filter
    if (activeCategory !== 'all' && item.category !== activeCategory) {
      return false;
    }
    // Dietary chip filter
    if (activeDietFilter === 'popular' && !item.popular) return false;
    if (activeDietFilter === 'vegan' && !item.vegan) return false;
    if (activeDietFilter === 'gluten-free' && !item.glutenFree) return false;
    // Search keyword filter
    if (searchVal) {
      const matchName = item.name.toLowerCase().includes(searchVal);
      const matchDesc = item.description.toLowerCase().includes(searchVal);
      if (!matchName && !matchDesc) return false;
    }
    return true;
  });

  if (filtered.length === 0) {
    grid.innerHTML = `
      <div class="w-100 text-center" style="grid-column: 1 / -1; padding: 3rem 0;">
        <i class="fa-solid fa-pizza-slice" style="font-size: 3rem; color: var(--text-dim); margin-bottom: 1rem;"></i>
        <h4 style="color: var(--text-muted);">Nessun piatto trovato per i filtri selezionati.</h4>
        <button onclick="resetMenuFilters()" class="btn btn-sm btn-outline text-amber" style="margin-top: 1rem;">Reimposta Filtri</button>
      </div>
    `;
    return;
  }

  grid.innerHTML = filtered.map(item => `
    <div class="menu-card" data-id="${item.id}">
      <div class="menu-card-img-wrap">
        <img src="${item.image}" alt="${item.name}" loading="lazy">
        <div class="card-badges">
          ${item.popular ? `<span class="badge-pop"><i class="fa-solid fa-fire"></i> Popolare</span>` : ''}
          ${item.glutenFree ? `<span class="badge-diet"><i class="fa-solid fa-wheat-awn-circle-exclamation"></i> Gluten Free</span>` : ''}
          ${item.vegan ? `<span class="badge-diet text-green"><i class="fa-solid fa-leaf"></i> Vegano</span>` : ''}
        </div>
      </div>
      <div class="menu-card-body">
        <div class="card-title-wrap">
          <h3 class="menu-card-title">${item.name}</h3>
          <span class="menu-card-price">€${item.price.toFixed(2)}</span>
        </div>
        <p class="menu-card-desc">${item.description}</p>
        <div class="menu-card-actions">
          <button class="btn btn-sm btn-secondary w-100 customize-btn" onclick="openCustomModal('${item.id}')">
            <i class="fa-solid fa-sliders"></i> Personalizza
          </button>
          <button class="btn btn-sm btn-primary add-quick-btn" onclick="quickAddToCart('${item.id}')">
            <i class="fa-solid fa-plus"></i> Ordina
          </button>
        </div>
      </div>
    </div>
  `).join('');
}

function initMenuFilters() {
  // Category tabs
  const catTabs = document.querySelectorAll('.cat-tab');
  catTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      catTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      activeCategory = tab.dataset.category;
      renderMenu();
    });
  });

  // Dietary chips
  const dietChips = document.querySelectorAll('.diet-chip');
  dietChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (chip.classList.contains('active')) {
        chip.classList.remove('active');
        activeDietFilter = null;
      } else {
        dietChips.forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
        activeDietFilter = chip.dataset.filter;
      }
      renderMenu();
    });
  });

  // Search input
  const searchInput = document.getElementById('menu-search');
  const clearBtn = document.getElementById('clear-search');
  if (searchInput) {
    searchInput.addEventListener('input', () => {
      if (clearBtn) clearBtn.style.display = searchInput.value ? 'block' : 'none';
      renderMenu();
    });
  }
  if (clearBtn) {
    clearBtn.addEventListener('click', () => {
      searchInput.value = '';
      clearBtn.style.display = 'none';
      renderMenu();
    });
  }
}

function resetMenuFilters() {
  activeCategory = 'all';
  activeDietFilter = null;
  document.getElementById('menu-search').value = '';
  document.querySelectorAll('.cat-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.cat-tab[data-category="all"]').classList.add('active');
  document.querySelectorAll('.diet-chip').forEach(c => c.classList.remove('active'));
  renderMenu();
}

/* --------------------------------------------------------------------------
   Hourly Crowd & Popular Times Widget
   -------------------------------------------------------------------------- */
function initPopularTimesWidget() {
  const dayTabs = document.querySelectorAll('.day-tab');
  const barsContainer = document.getElementById('hourly-bars');

  let currentDay = 'Mon';

  function updateBars(day) {
    const data = CROWD_DATA[day] || CROWD_DATA['Mon'];
    barsContainer.innerHTML = data.map((val, idx) => `
      <div class="bar-col ${idx === 8 ? 'selected' : ''}" data-index="${idx}" onclick="selectHourBar(${idx}, ${val}, '${HOURS_LABELS[idx]}')">
        <div class="bar" style="height: ${val}%;"></div>
        <span class="bar-label">${HOURS_LABELS[idx]}</span>
      </div>
    `).join('');
    // Default selection to 20:00 (index 8)
    selectHourBar(8, data[8], HOURS_LABELS[8]);
  }

  dayTabs.forEach(tab => {
    tab.addEventListener('click', () => {
      dayTabs.forEach(t => t.classList.remove('active'));
      tab.classList.add('active');
      currentDay = tab.dataset.day;
      updateBars(currentDay);
    });
  });

  updateBars('Mon');
}

function selectHourBar(idx, val, hourLabel) {
  document.querySelectorAll('.bar-col').forEach((c, i) => {
    if (i === idx) c.classList.add('selected');
    else c.classList.remove('selected');
  });

  const hourElem = document.getElementById('selected-hour');
  const crowdElem = document.getElementById('selected-crowd-level');
  
  if (hourElem) hourElem.innerText = hourLabel;
  if (crowdElem) {
    if (val < 40) {
      crowdElem.innerText = "Bassa affluenza (~10 min attesa)";
      crowdElem.style.color = "var(--basil-light)";
    } else if (val < 75) {
      crowdElem.innerText = "Affluenza media (~20 min attesa)";
      crowdElem.style.color = "var(--gold-accent)";
    } else {
      crowdElem.innerText = "Picco di affluenza (~35-45 min attesa)";
      crowdElem.style.color = "var(--primary-glow)";
    }
  }
}

/* --------------------------------------------------------------------------
   Pizza Customization Modal Logic
   -------------------------------------------------------------------------- */
function initPizzaCustomModal() {
  const modal = document.getElementById('custom-modal');
  const backdrop = document.getElementById('custom-modal-backdrop');
  const closeBtn = document.getElementById('close-custom-modal');
  const addBtn = document.getElementById('modal-add-btn');

  if (closeBtn) closeBtn.onclick = closeCustomModal;
  if (backdrop) backdrop.onclick = closeCustomModal;

  if (addBtn) {
    addBtn.onclick = () => {
      if (!currentCustomItem) return;

      const selectedDough = document.querySelector('input[name="dough"]:checked')?.value || 'tradizionale';
      const selectedExtras = Array.from(document.querySelectorAll('input[name="extra"]:checked')).map(cb => ({
        name: cb.parentNode.innerText.trim(),
        price: parseFloat(cb.dataset.price || 0)
      }));

      let extraCost = 0;
      if (selectedDough === 'integrale') extraCost += 1.0;
      if (selectedDough === 'glutenfree') extraCost += 2.0;
      selectedExtras.forEach(e => extraCost += e.price);

      const cartItem = {
        ...currentCustomItem,
        dough: selectedDough,
        extras: selectedExtras,
        finalPrice: currentCustomItem.price + extraCost,
        cartId: Date.now() + Math.random()
      };

      cart.push(cartItem);
      updateCartUI();
      closeCustomModal();
      showToast(`Aggiunto all'ordine: ${currentCustomItem.name}`);
    };
  }

  // Live price update on checkbox toggle inside modal
  const inputs = modal?.querySelectorAll('input');
  inputs?.forEach(inp => {
    inp.addEventListener('change', updateModalPriceDisplay);
  });
}

function openCustomModal(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;

  currentCustomItem = item;

  document.getElementById('modal-item-title').innerText = item.name;
  document.getElementById('modal-item-img').src = item.image;
  document.getElementById('modal-item-desc').innerText = item.description;
  document.getElementById('modal-item-price').innerText = `€${item.price.toFixed(2)}`;

  // Reset checkboxes
  document.querySelectorAll('input[name="dough"]').forEach((r, idx) => r.checked = (idx === 0));
  document.querySelectorAll('input[name="extra"]').forEach(cb => cb.checked = false);

  updateModalPriceDisplay();

  document.getElementById('custom-modal').classList.add('open');
  document.getElementById('custom-modal-backdrop').classList.add('active');
}

function closeCustomModal() {
  document.getElementById('custom-modal')?.classList.remove('open');
  document.getElementById('custom-modal-backdrop')?.classList.remove('active');
}

function updateModalPriceDisplay() {
  if (!currentCustomItem) return;
  const selectedDough = document.querySelector('input[name="dough"]:checked')?.value;
  let extraCost = 0;
  if (selectedDough === 'integrale') extraCost += 1.0;
  if (selectedDough === 'glutenfree') extraCost += 2.0;

  document.querySelectorAll('input[name="extra"]:checked').forEach(cb => {
    extraCost += parseFloat(cb.dataset.price || 0);
  });

  const total = currentCustomItem.price + extraCost;
  const btnText = document.getElementById('modal-add-btn');
  if (btnText) btnText.innerHTML = `<i class="fa-solid fa-plus"></i> Aggiungi all'Ordine • €${total.toFixed(2)}`;
}

function quickAddToCart(itemId) {
  const item = MENU_DATA.find(i => i.id === itemId);
  if (!item) return;
  const cartItem = {
    ...item,
    dough: 'tradizionale',
    extras: [],
    finalPrice: item.price,
    cartId: Date.now() + Math.random()
  };
  cart.push(cartItem);
  updateCartUI();
  showToast(`Aggiunto al carrello: ${item.name}`);
}

/* --------------------------------------------------------------------------
   Shopping Cart Drawer Logic
   -------------------------------------------------------------------------- */
function initCartDrawer() {
  const openBtn = document.getElementById('open-cart-btn');
  const closeBtn = document.getElementById('close-cart-btn');
  const drawer = document.getElementById('cart-drawer');
  const backdrop = document.getElementById('cart-backdrop');
  const checkoutBtn = document.getElementById('checkout-btn');

  if (openBtn) openBtn.onclick = () => {
    drawer.classList.add('open');
    backdrop.classList.add('active');
  };

  if (closeBtn) closeBtn.onclick = closeCartDrawer;
  if (backdrop) backdrop.onclick = closeCartDrawer;

  if (checkoutBtn) {
    checkoutBtn.onclick = () => {
      if (cart.length === 0) {
        showToast('Il carrello è vuoto! Aggiungi qualche pizza prima.');
        return;
      }
      showToast('Ordine inviato con successo alla cucina di Via dei Tribunali!');
      cart = [];
      updateCartUI();
      closeCartDrawer();
    };
  }
}

function closeCartDrawer() {
  document.getElementById('cart-drawer')?.classList.remove('open');
  document.getElementById('cart-backdrop')?.classList.remove('active');
}

function updateCartUI() {
  const countBadge = document.getElementById('cart-count');
  const list = document.getElementById('cart-items-list');
  const subtotalElem = document.getElementById('cart-subtotal');
  const totalElem = document.getElementById('cart-total-price');

  if (countBadge) countBadge.innerText = cart.length;

  if (cart.length === 0) {
    list.innerHTML = `
      <div class="text-center" style="padding: 3rem 0; color: var(--text-muted);">
        <i class="fa-solid fa-basket-shopping" style="font-size: 2.5rem; margin-bottom: 0.8rem;"></i>
        <p>Il tuo carrello è vuoto.</p>
      </div>
    `;
    if (subtotalElem) subtotalElem.innerText = '€0.00';
    if (totalElem) totalElem.innerText = '€0.00';
    return;
  }

  let total = 0;
  list.innerHTML = cart.map((item, index) => {
    total += item.finalPrice;
    const extrasText = item.extras.map(e => e.name).join(', ');
    return `
      <div class="cart-item">
        <div class="c-item-info">
          <h5>${item.name}</h5>
          <span>€${item.finalPrice.toFixed(2)}</span>
          ${extrasText ? `<span class="c-item-extras">+ ${extrasText}</span>` : ''}
        </div>
        <div class="c-item-qty">
          <button class="qty-btn" onclick="removeFromCart(${index})">&times;</button>
        </div>
      </div>
    `;
  }).join('');

  if (subtotalElem) subtotalElem.innerText = `€${total.toFixed(2)}`;
  if (totalElem) totalElem.innerText = `€${total.toFixed(2)}`;
}

function removeFromCart(index) {
  cart.splice(index, 1);
  updateCartUI();
}

/* --------------------------------------------------------------------------
   Table Reservation Form Logic
   -------------------------------------------------------------------------- */
function initReservationForm() {
  const form = document.getElementById('reservation-form');
  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('res-name').value;
      const date = document.getElementById('res-date').value;
      const time = document.getElementById('res-time').value;
      const guests = document.getElementById('res-guests').value;

      showToast(`Tavolo prenotato per ${name}! (${guests} persone - ${date} ore ${time})`);
      form.reset();
    });
  }
}

/* --------------------------------------------------------------------------
   Tradition Story Tabs
   -------------------------------------------------------------------------- */
function initStoryTabs() {
  const tabBtns = document.querySelectorAll('.s-tab-btn');
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const targetId = `story-${btn.dataset.story}`;
      document.querySelectorAll('.story-tab-content').forEach(content => {
        if (content.id === targetId) content.classList.add('active');
        else content.classList.remove('active');
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Pitch Sales Modal (Demo Mode for Antonio Sorbillo)
   -------------------------------------------------------------------------- */
function initPitchSalesModal() {
  const openHeroBtn = document.getElementById('pitch-trigger-hero');
  const openBannerBtn = document.getElementById('open-pitch-modal-btn');
  const closeBtn = document.getElementById('close-pitch-modal');
  const closeBtnFooter = document.getElementById('pitch-modal-close-btn');
  const backdrop = document.getElementById('pitch-modal-backdrop');
  const modal = document.getElementById('pitch-modal');
  const bannerClose = document.getElementById('close-pitch-banner');

  function openPitchModal() {
    modal.classList.add('open');
    backdrop.classList.add('active');
  }

  function closePitchModal() {
    modal.classList.remove('open');
    backdrop.classList.remove('active');
  }

  if (openHeroBtn) openHeroBtn.onclick = openPitchModal;
  if (openBannerBtn) openBannerBtn.onclick = openPitchModal;
  if (closeBtn) closeBtn.onclick = closePitchModal;
  if (closeBtnFooter) closeBtnFooter.onclick = closePitchModal;
  if (backdrop) backdrop.onclick = closePitchModal;

  if (bannerClose) {
    bannerClose.onclick = () => {
      document.getElementById('pitch-banner').style.display = 'none';
    };
  }
}

/* --------------------------------------------------------------------------
   Language Switcher Logic (Italian / English)
   -------------------------------------------------------------------------- */
function initLanguageSwitcher() {
  const btn = document.getElementById('lang-btn');
  const dropdown = document.getElementById('lang-dropdown');
  const langFlag = document.getElementById('lang-flag');
  const langCode = document.getElementById('lang-code');

  if (btn && dropdown) {
    btn.onclick = () => dropdown.classList.toggle('show');
  }

  document.querySelectorAll('.lang-option').forEach(opt => {
    opt.onclick = () => {
      const lang = opt.dataset.lang;
      currentLang = lang;

      if (lang === 'it') {
        langFlag.innerText = '🇮🇹';
        langCode.innerText = 'IT';
      } else {
        langFlag.innerText = '🇬🇧';
        langCode.innerText = 'EN';
      }

      document.querySelectorAll('.lang-option').forEach(o => o.classList.remove('active'));
      opt.classList.add('active');
      dropdown.classList.remove('show');

      applyLanguage(lang);
    };
  });
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS['it'];
  document.querySelectorAll('[data-i18n]').forEach(elem => {
    const key = elem.dataset.i18n;
    if (dict[key]) {
      elem.innerHTML = dict[key];
    }
  });
}

/* --------------------------------------------------------------------------
   Reviews Topic Filter
   -------------------------------------------------------------------------- */
function initReviewsFilter() {
  const chips = document.querySelectorAll('.r-chip');
  const cards = document.querySelectorAll('.review-card');

  chips.forEach(chip => {
    chip.addEventListener('click', () => {
      chips.forEach(c => c.classList.remove('active'));
      chip.classList.add('active');

      const topic = chip.dataset.topic;
      cards.forEach(card => {
        if (topic === 'all' || card.dataset.topics.includes(topic)) {
          card.style.display = 'block';
        } else {
          card.style.display = 'none';
        }
      });
    });
  });
}

/* --------------------------------------------------------------------------
   Mobile Navigation Toggle
   -------------------------------------------------------------------------- */
function initMobileNav() {
  const toggle = document.getElementById('mobile-toggle');
  const menu = document.getElementById('nav-menu');

  if (toggle && menu) {
    toggle.onclick = () => {
      menu.classList.toggle('open');
    };
    document.querySelectorAll('.nav-link').forEach(link => {
      link.onclick = () => menu.classList.remove('open');
    });
  }
}

/* --------------------------------------------------------------------------
   Toast Notification Utility
   -------------------------------------------------------------------------- */
function showToast(message) {
  const container = document.getElementById('toast-container');
  if (!container) return;

  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.innerHTML = `
    <i class="fa-solid fa-circle-check text-green"></i>
    <span>${message}</span>
  `;

  container.appendChild(toast);

  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(100%)';
    toast.style.transition = 'all 0.3s ease';
    setTimeout(() => toast.remove(), 300);
  }, 3500);
}
