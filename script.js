/* =========================================================
   KAILASH PARBAT COLABA — Interactive Experience
   ========================================================= */

const DISHES = [
  {
    id: 'pani-puri',
    name: 'Original 1942 Pani Puri',
    category: 'chaat',
    tag: 'Since 1942',
    price: 160,
    jain: true,
    image: 'assets/images/pani-puri.jpg',
    description:
      'Where our journey began on Burns Road, Karachi. Crisp semolina-flour puris filled with spiced potato & chickpeas, served with chilled mint-coriander teekha pani and sweet dates-tamarind chutney.'
  },
  {
    id: 'bhel-puri',
    name: 'Colaba Bombay Bhel Puri',
    category: 'chaat',
    tag: 'Chaat Counter Icon',
    price: 175,
    jain: true,
    image: 'assets/images/bhel-puri.jpg',
    description:
      'Crisp puffed rice tossed to order with fine sev, crunchy papdi, masala boondi, diced cucumber, ripe tomatoes, fresh coriander, and our house trio of chutneys.'
  },
  {
    id: 'ragda-pattice',
    name: 'KP Signature Ragda Pattice',
    category: 'chaat',
    tag: 'House Favorite',
    price: 210,
    jain: true,
    image: 'assets/images/ragda-pattice.jpg',
    description:
      'Two golden pan-seared potato patties paired with slow-simmered spiced white-pea ragda, sweet tamarind glaze, green chutney, and crisp laccha onion-carrot slaw.'
  },
  {
    id: 'chole-samosa',
    name: 'Chole Samosa Platter',
    category: 'chaat',
    tag: 'Crisp & Hearty',
    price: 220,
    jain: false,
    image: 'assets/images/chole-samosa.jpg',
    description:
      'Hand-folded flaky pastry triangles stuffed with cumin-tempered potatoes and green peas, served hot beside robust spiced chole and fresh mint chutney.'
  },
  {
    id: 'pav-bhaji',
    name: 'Colaba Butter Pav Bhaji',
    category: 'colaba',
    tag: 'Colaba Classic',
    price: 260,
    jain: true,
    image: 'assets/images/pav-bhaji.jpg',
    description:
      'Velvety spiced vegetable bhaji simmered on a heavy iron tawa with generous butter, paired with pillowy toasted ladi pav, finely diced onions, and fresh lime.'
  },
  {
    id: 'grilled-sandwich',
    name: 'Bombay Masala Club Sandwich',
    category: 'colaba',
    tag: 'All-Day Favorite',
    price: 245,
    jain: true,
    image: 'assets/images/grilled-sandwich.jpg',
    description:
      'Triple-layered golden grilled bread packed with spiced mashed potato, crisp cucumber, vine tomatoes, grated cheese, green chutney, served with wafer chips and house red dip.'
  },
  {
    id: 'chole-bhature',
    name: 'Amritsari Chole Bhature',
    category: 'colaba',
    tag: 'Signature Plate',
    price: 295,
    jain: false,
    image: 'assets/images/chole-bhature.jpg',
    description:
      'Two towering, cloud-light golden bhaturas served piping hot alongside dark slow-cooked pindi chole, green chilli pickle, and crisp vinegar onions.'
  },
  {
    id: 'aloo-paratha',
    name: 'Tandoori Stuffed Aloo Paratha',
    category: 'colaba',
    tag: 'Ghee Roasted',
    price: 240,
    jain: false,
    image: 'assets/images/aloo-paratha.jpg',
    description:
      'Flaky whole-wheat flatbread generously stuffed with coriander-spiced mashed potatoes, brushed with pure ghee and served with chana masala and cool raita.'
  },
  {
    id: 'sindhi-feast',
    name: 'Authentic Sindhi Royal Feast',
    category: 'mains',
    tag: 'Heirloom Table',
    price: 680,
    jain: true,
    image: 'assets/images/sindhi-feast.jpg',
    description:
      'Our celebrated Sindhi spread featuring tangy Sindhi Kadhi with drumsticks & bhindi, Seyal vegetables, fragrant Tawa Pulao, crispy Aloo Tuk, Koki, and roasted jeera chaas.'
  },
  {
    id: 'royal-curry-feast',
    name: 'Grand Vegetarian Curry Spread',
    category: 'mains',
    tag: "Chef's Banquet",
    price: 740,
    jain: true,
    image: 'assets/images/royal-curry-feast.jpg',
    description:
      'A royal table of Paneer Lababdar, Malai Paneer, golden Veg Kofta curry, 24-hour Dal Makhani, Subz Jalfrezi, aromatic biryani, and blistered Butter Garlic Naan.'
  },
  {
    id: 'kulfi-falooda',
    name: 'Royal Rose & Kulfi Falooda',
    category: 'drinks',
    tag: 'Since 1952',
    price: 230,
    jain: true,
    image: 'assets/images/kulfi-falooda.jpg',
    description:
      'Chilled rose-kissed vermicelli layered with rabri malai, hand-churned malai kulfi wedge, pistachio ice cream scoop, and fragrant damask rose syrup.'
  },
  {
    id: 'chaas-lassi',
    name: 'Masala Chaas & Malai Lassi',
    category: 'drinks',
    tag: 'House Coolers',
    price: 145,
    jain: true,
    image: 'assets/images/chaas-lassi.jpg',
    description:
      'Refreshing roasted-cumin & fresh coriander spiced buttermilk served alongside our signature thick churned Punjabi sweet lassi crowned with rich cream malai.'
  }
];

const GALLERY_ITEMS = [
  {
    image: 'assets/images/founder-heritage.jpg',
    tag: '1952 Archive',
    title: 'Bhau Parsram Sahib at Colaba',
    desc: 'Founder Shri Parsram Mulchandani outside the original Kailash Parbat Hindu Hotel in Colaba.',
    size: 'wide'
  },
  {
    image: 'assets/images/pani-puri.jpg',
    tag: '1942 Origin',
    title: 'Original Burns Road Pani Puri',
    desc: 'The iconic dish that launched our story in Karachi in 1942.',
    size: 'normal'
  },
  {
    image: 'assets/images/kulfi-falooda.jpg',
    tag: 'Sweet Finale',
    title: 'Royal Rose & Kulfi Falooda',
    desc: 'Pistachio scoop, malai kulfi, rabri, and golden falooda vermicelli.',
    size: 'normal'
  },
  {
    image: 'assets/images/sindhi-feast.jpg',
    tag: 'Sindhi Heritage',
    title: 'The Complete Sindhi Dastarkhwan',
    desc: 'Sindhi Kadhi, Seyal Bhaji, Tawa Pulao, Aloo Tuk, and spiced buttermilk.',
    size: 'wide'
  },
  {
    image: 'assets/images/chole-bhature.jpg',
    tag: 'Colaba Favorite',
    title: 'Fluffy Golden Chole Bhature',
    desc: 'Hand-rolled bhaturas paired with slow-cooked spiced chickpeas.',
    size: 'normal'
  },
  {
    image: 'assets/images/colaba-storefront.jpg',
    tag: 'Colaba Landmark',
    title: 'Kailash Parbat Hindu Hotel Tonight',
    desc: 'Our illuminated Colaba flagship welcoming guests seven decades on.',
    size: 'normal'
  },
  {
    image: 'assets/images/pav-bhaji.jpg',
    tag: 'Bombay Icon',
    title: 'Tawa Butter Pav Bhaji',
    desc: 'Rich spiced vegetable mash topped with melting butter and soft pav.',
    size: 'normal'
  },
  {
    image: 'assets/images/royal-curry-feast.jpg',
    tag: 'Family Banquet',
    title: 'Royal North Indian Table',
    desc: 'Velvety paneer curries, slow-simmered dal makhani, and tandoori naan.',
    size: 'wide'
  },
  {
    image: 'assets/images/chole-samosa.jpg',
    tag: 'Evening Chaat',
    title: 'Crisp Samosa & Chole',
    desc: 'Hand-crimped golden samosas served with signature chole & mint chutney.',
    size: 'normal'
  }
];

const state = {
  category: 'all',
  jainOnly: false,
  tastingList: [],
  lightboxIndex: 0,
  activeGallerySource: GALLERY_ITEMS
};

// DOM Elements
const siteHeader = document.getElementById('siteHeader');
const menuGrid = document.getElementById('menuGrid');
const galleryGrid = document.getElementById('galleryGrid');
const filterTabs = document.querySelectorAll('.filter-tab');
const jainCheckbox = document.getElementById('jainFilterCheckbox');

const tastingDrawer = document.getElementById('tastingDrawer');
const tastingToggleBtn = document.getElementById('tastingToggleBtn');
const tastingCloseBtn = document.getElementById('tastingCloseBtn');
const tastingBackdrop = document.getElementById('tastingBackdrop');
const tastingItemsEl = document.getElementById('tastingItems');
const tastingCountEl = document.getElementById('tastingCount');
const tastingTotalEl = document.getElementById('tastingTotal');
const attachToReservationBtn = document.getElementById('attachToReservationBtn');

const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxTag = document.getElementById('lightboxTag');
const lightboxTitle = document.getElementById('lightboxTitle');
const lightboxDesc = document.getElementById('lightboxDesc');
const lightboxClose = document.getElementById('lightboxClose');
const lightboxBackdrop = document.getElementById('lightboxBackdrop');
const lightboxPrev = document.getElementById('lightboxPrev');
const lightboxNext = document.getElementById('lightboxNext');

const mobileMenuBtn = document.getElementById('mobileMenuBtn');
const mobileDrawer = document.getElementById('mobileDrawer');

const reservationForm = document.getElementById('reservationForm');
const reservationSuccess = document.getElementById('reservationSuccess');
const reservationSummary = document.getElementById('reservationSummary');
const newReservationBtn = document.getElementById('newReservationBtn');
const cateringInquiryBtn = document.getElementById('cateringInquiryBtn');

/* ---------- Render Menu ---------- */
function renderMenu() {
  const filtered = DISHES.filter((dish) => {
    const matchCategory = state.category === 'all' || dish.category === state.category;
    const matchJain = !state.jainOnly || dish.jain;
    return matchCategory && matchJain;
  });

  menuGrid.innerHTML = filtered
    .map((dish) => {
      const inList = state.tastingList.some((item) => item.id === dish.id);
      return `
        <article class="dish-card">
          <div class="dish-card__media" data-inspect-dish="${dish.id}">
            <img src="${dish.image}" alt="${dish.name}" loading="lazy" />
            <span class="dish-card__tag">${dish.tag}</span>
          </div>
          <div class="dish-card__body">
            <div class="dish-card__meta">
              <span class="veg-mark">
                <span class="veg-mark__square" aria-hidden="true"></span>
                Pure Veg
              </span>
              ${dish.jain ? '<span class="jain-chip">Jain Option</span>' : ''}
            </div>
            <div class="dish-card__title-row">
              <h3 class="dish-card__title">${dish.name}</h3>
              <span class="dish-card__price">₹${dish.price}</span>
            </div>
            <p class="dish-card__desc">${dish.description}</p>
            <div class="dish-card__actions">
              <button type="button" class="btn-add-tasting ${inList ? 'is-added' : ''}" data-add-dish="${dish.id}">
                ${inList ? '✓ Added to Tasting List' : '+ Add to Tasting List'}
              </button>
              <button type="button" class="btn-inspect" data-inspect-dish="${dish.id}">View</button>
            </div>
          </div>
        </article>
      `;
    })
    .join('');
}

/* ---------- Render Gallery ---------- */
function renderGallery() {
  galleryGrid.innerHTML = GALLERY_ITEMS.map(
    (item, idx) => `
      <button type="button" class="gallery-tile ${item.size === 'wide' ? 'gallery-tile--wide' : ''}" data-gallery-idx="${idx}">
        <img src="${item.image}" alt="${item.title}" loading="lazy" />
        <div class="gallery-tile__overlay">
          <span>${item.tag}</span>
          <strong>${item.title}</strong>
        </div>
      </button>
    `
  ).join('');
}

/* ---------- Tasting List Drawer ---------- */
function renderTastingList() {
  tastingCountEl.textContent = String(state.tastingList.length);

  if (state.tastingList.length === 0) {
    tastingItemsEl.innerHTML = `
      <div class="tasting-empty">
        <p>Your Tasting List is currently empty.</p>
        <p>Explore our Signature Menu and add your favorite chaats or Sindhi classics to include them in your table reservation.</p>
      </div>
    `;
    tastingTotalEl.textContent = '₹0';
    return;
  }

  const total = state.tastingList.reduce((sum, item) => sum + item.price, 0);
  tastingTotalEl.textContent = `₹${total.toLocaleString('en-IN')}`;

  tastingItemsEl.innerHTML = state.tastingList
    .map(
      (item) => `
        <div class="tasting-item">
          <img src="${item.image}" alt="${item.name}" />
          <div>
            <h4>${item.name}</h4>
            <span>₹${item.price} • ${item.tag}</span>
          </div>
          <button type="button" class="tasting-item__remove" data-remove-dish="${item.id}" aria-label="Remove ${item.name}">✕</button>
        </div>
      `
    )
    .join('');
}

function toggleTastingItem(dishId) {
  const existingIdx = state.tastingList.findIndex((item) => item.id === dishId);
  if (existingIdx >= 0) {
    state.tastingList.splice(existingIdx, 1);
  } else {
    const dish = DISHES.find((d) => d.id === dishId);
    if (dish) state.tastingList.push(dish);
  }
  renderMenu();
  renderTastingList();
}

function openTastingDrawer() {
  tastingDrawer.classList.add('is-open');
  tastingDrawer.setAttribute('aria-hidden', 'false');
}

function closeTastingDrawer() {
  tastingDrawer.classList.remove('is-open');
  tastingDrawer.setAttribute('aria-hidden', 'true');
}

/* ---------- Lightbox Viewer ---------- */
function openLightbox(items, index) {
  state.activeGallerySource = items;
  state.lightboxIndex = index;
  updateLightboxView();
  lightbox.classList.add('is-open');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  lightbox.classList.remove('is-open');
  lightbox.setAttribute('aria-hidden', 'true');
}

function updateLightboxView() {
  const item = state.activeGallerySource[state.lightboxIndex];
  if (!item) return;
  lightboxImg.src = item.image;
  lightboxImg.alt = item.title;
  lightboxTag.textContent = item.tag;
  lightboxTitle.textContent = item.title;
  lightboxDesc.textContent = item.desc;
}

function stepLightbox(delta) {
  const len = state.activeGallerySource.length;
  state.lightboxIndex = (state.lightboxIndex + delta + len) % len;
  updateLightboxView();
}

/* ---------- Event Listeners ---------- */
window.addEventListener('scroll', () => {
  siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
});

filterTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    filterTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    state.category = tab.dataset.category;
    renderMenu();
  });
});

jainCheckbox.addEventListener('change', (e) => {
  state.jainOnly = e.target.checked;
  renderMenu();
});

menuGrid.addEventListener('click', (e) => {
  const addBtn = e.target.closest('[data-add-dish]');
  if (addBtn) {
    toggleTastingItem(addBtn.dataset.addDish);
    return;
  }

  const inspectTrigger = e.target.closest('[data-inspect-dish]');
  if (inspectTrigger) {
    const dishId = inspectTrigger.dataset.inspectDish;
    const dishItems = DISHES.map((d) => ({
      image: d.image,
      tag: `${d.tag} • ₹${d.price}`,
      title: d.name,
      desc: d.description
    }));
    const idx = DISHES.findIndex((d) => d.id === dishId);
    openLightbox(dishItems, idx >= 0 ? idx : 0);
  }
});

galleryGrid.addEventListener('click', (e) => {
  const tile = e.target.closest('[data-gallery-idx]');
  if (!tile) return;
  openLightbox(GALLERY_ITEMS, Number(tile.dataset.galleryIdx));
});

tastingToggleBtn.addEventListener('click', openTastingDrawer);
tastingCloseBtn.addEventListener('click', closeTastingDrawer);
tastingBackdrop.addEventListener('click', closeTastingDrawer);

tastingItemsEl.addEventListener('click', (e) => {
  const removeBtn = e.target.closest('[data-remove-dish]');
  if (!removeBtn) return;
  toggleTastingItem(removeBtn.dataset.removeDish);
});

attachToReservationBtn.addEventListener('click', () => {
  closeTastingDrawer();
  const notesField = document.getElementById('resNotes');
  if (state.tastingList.length > 0) {
    const dishNames = state.tastingList.map((d) => d.name).join(', ');
    notesField.value = `Pre-selected tasting dishes: ${dishNames}`;
  }
  document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
});

cateringInquiryBtn.addEventListener('click', () => {
  document.getElementById('resExperience').value = 'Private Event / Catering Inquiry';
  document.getElementById('resGuests').value = 'Private Dining / Catering (20+)';
  document.getElementById('visit').scrollIntoView({ behavior: 'smooth' });
  setTimeout(() => document.getElementById('guestName').focus(), 450);
});

lightboxClose.addEventListener('click', closeLightbox);
lightboxBackdrop.addEventListener('click', closeLightbox);
lightboxPrev.addEventListener('click', () => stepLightbox(-1));
lightboxNext.addEventListener('click', () => stepLightbox(1));

document.addEventListener('keydown', (e) => {
  if (!lightbox.classList.contains('is-open')) return;
  if (e.key === 'Escape') closeLightbox();
  if (e.key === 'ArrowLeft') stepLightbox(-1);
  if (e.key === 'ArrowRight') stepLightbox(1);
});

// Mobile Drawer
mobileMenuBtn.addEventListener('click', () => {
  const isHidden = mobileDrawer.hasAttribute('hidden');
  if (isHidden) {
    mobileDrawer.removeAttribute('hidden');
    mobileMenuBtn.setAttribute('aria-expanded', 'true');
  } else {
    mobileDrawer.setAttribute('hidden', '');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  }
});

mobileDrawer.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileDrawer.setAttribute('hidden', '');
    mobileMenuBtn.setAttribute('aria-expanded', 'false');
  });
});

// Reservation Form Handling
const dateInput = document.getElementById('resDate');
if (dateInput) {
  const today = new Date().toISOString().split('T')[0];
  dateInput.min = today;
  dateInput.value = today;
}

reservationForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const data = new FormData(reservationForm);
  const name = data.get('guestName');
  const guests = data.get('resGuests');
  const date = data.get('resDate');
  const time = data.get('resTime');
  const exp = data.get('resExperience');
  const diet = data.get('resDiet');

  reservationSummary.textContent = `Thank you, ${name}. We have noted your request for ${guests} on ${date} at ${time} (${exp} • ${diet}). Our Colaba concierge will confirm shortly via WhatsApp or call.`;
  reservationForm.hidden = true;
  reservationSuccess.hidden = false;
});

newReservationBtn.addEventListener('click', () => {
  reservationSuccess.hidden = true;
  reservationForm.hidden = false;
});

// Scroll Reveal Observer
const revealObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        revealObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll('.reveal').forEach((el) => revealObserver.observe(el));

// Initialize
renderMenu();
renderGallery();
renderTastingList();
