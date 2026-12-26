/* =========================================================
   KAILASH PARBAT COLABA — Interactive Experience
   ========================================================= */

const DISHES = [
  {
    id: 'pani-puri',
    name: 'Original 1942 Pani Puri',
    category: 'chaat',
    tag: 'Since 1942',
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
    jain: false,
    image: 'assets/images/chole-bhature.jpg',
    description:
      'Two towering, cloud-light golden bhaturas served piping hot alongside dark slow-cooked pindi chole, green chilli pickle, and crisp vinegar onions.'
  },
  {
    id: 'aloo-paratha',
    name: 'Tandoori Stuffed Aloo Paratha',
    category: 'colaba',
    tag: 'Tandoor Classic',
    jain: false,
    image: 'assets/images/aloo-paratha.jpg',
    description:
      'Flaky whole-wheat flatbread generously stuffed with coriander-spiced mashed potatoes, roasted golden on the tawa and served with chana masala and cool raita.'
  },
  {
    id: 'sindhi-feast',
    name: 'Authentic Sindhi Royal Feast',
    category: 'mains',
    tag: 'Heirloom Table',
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
    jain: true,
    image: 'assets/images/royal-curry-feast.jpg',
    description:
      'A royal table of Paneer Lababdar, Malai Paneer, golden Veg Kofta curry, 24-hour Dal Makhani, Subz Jalfrezi, aromatic biryani, and blistered Butter Garlic Naan.'
  },
  {
    id: 'dahi-batata-puri',
    name: 'Dahi Batata Puri',
    category: 'chaat',
    tag: 'Guest Favorite',
    jain: true,
    image: 'assets/images/dahi-batata-puri.jpg',
    description:
      'Crisp puris stuffed with spiced potatoes, drenched in chilled sweetened yogurt, tamarind & mint chutneys, fine golden sev, ruby pomegranate pearls, and fresh coriander.'
  },
  {
    id: 'kulfi-falooda',
    name: 'Royal Rose & Kulfi Falooda',
    category: 'drinks',
    tag: 'Since 1952',
    jain: true,
    image: 'assets/images/kulfi-falooda.jpg',
    description:
      'Chilled rose-kissed vermicelli layered with rabri malai, hand-churned malai kulfi wedge, pistachio ice cream scoop, and fragrant damask rose syrup.'
  },
  {
    id: 'dry-fruit-lassi',
    name: 'Saffron Dry Fruit Lassi',
    category: 'drinks',
    tag: 'House Special',
    jain: true,
    image: 'assets/images/dry-fruit-lassi.jpg',
    description:
      'Rich hand-churned saffron lassi served in a classic tall glass mug and crowned generously with sliced almonds, pistachios, and golden raisins.'
  },
  {
    id: 'chaas-lassi',
    name: 'Masala Chaas & Malai Lassi',
    category: 'drinks',
    tag: 'House Coolers',
    jain: true,
    image: 'assets/images/chaas-lassi.jpg',
    description:
      'Refreshing roasted-cumin & fresh coriander spiced buttermilk served alongside our signature thick churned Punjabi sweet lassi crowned with rich cream malai.'
  },
  {
    id: 'dal-pakwan',
    name: 'Classic Sindhi Dal Pakwan',
    category: 'mains',
    tag: 'Sindhi Classic',
    jain: true,
    image: 'assets/images/dal-pakwan.jpg',
    description:
      'Crisp, golden-fried flatbread paired with slow-simmered spiced chana dal, tangy tamarind chutney, mint chutney, and fresh toppings.'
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
    image: 'assets/images/pav-bhaji.jpg',
    tag: 'Bombay Classic',
    title: 'Buttery Mumbai Pav Bhaji',
    desc: 'Slow-simmered spiced vegetable bhaji served piping hot with toasted buttered pav.',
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
    image: 'assets/images/dahi-batata-puri.jpg',
    tag: 'Guest Favorite',
    title: 'Chilled Dahi Batata Puri',
    desc: 'Topped with chilled curd, crisp yellow sev, and fresh pomegranate jewels.',
    size: 'normal'
  },
  {
    image: 'assets/images/colaba-storefront.jpg',
    tag: 'Colaba Landmark',
    title: 'Kailash Parbat Hindu Hotel at Night',
    desc: 'Our illuminated Colaba flagship welcoming guests seven decades on.',
    size: 'normal'
  },
  {
    image: 'assets/images/chole-bhature.jpg',
    tag: 'All-Time Favorite',
    title: 'Classic Chole Bhature',
    desc: 'Fluffy golden bhature served with slow-cooked spiced Punjabi chole and pickled onions.',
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
    image: 'assets/images/dry-fruit-lassi.jpg',
    tag: 'Refreshing Classic',
    title: 'Saffron Dry Fruit Lassi',
    desc: 'Creamy saffron lassi loaded with pistachios, almonds, and raisins.',
    size: 'normal'
  },
  {
    image: 'assets/images/bhel-puri.jpg',
    tag: 'Bombay Chaat',
    title: 'Colaba Bombay Bhel Puri',
    desc: 'Crisp puffed rice tossed to order with fine sev, papdi, masala boondi, and fresh chutneys.',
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
    image: 'assets/images/chole-samosa.jpg',
    tag: 'Evening Chaat',
    title: 'Crisp Samosa & Chole',
    desc: 'Hand-crimped golden samosas served with signature chole & mint chutney.',
    size: 'normal'
  }
];

const CATERING_MENUS = {
  chaatparty: {
    badge: 'Modern Chaat Party Collection • Min. 100 Guests',
    title: 'The Chaat Party Collection & Live Counter Add-Ons',
    subtitle: 'Traditional Taste. Contemporary Celebrations. Build your gathering by selecting favourites across every course and optional live station.',
    courses: [
      {
        title: '01 • Chaat & Street-Food Classics (Choose Any 3)',
        items: 'Mumbai Pani Puri Shots, Dahi Puri Clouds, Crispy Sev Puri Crunch, Dahi Wada Royale, Bhalla Papdi Chaat, Mexican Masala Sev Puri, Tandoori Aloo Tikki Chaat, Samosa Chaat Bazaar & Dahi Khasta Kachori.'
      },
      {
        title: '02 • Hot Bites & Live-Favourites (Choose Any 2)',
        items: 'Ragda Pattice Street Bowl, Punjabi Chole Kulcha Bowl (BheeChollay), Chana Bread Chaat, Dal Pakwan Duo, Mini Italian-Style Veg Pizzettas, Idli with Three Chutneys, Tricolour Dhokla Bites & Amritsari Punjabi Samosa.'
      },
      {
        title: '03 & 04 • Signature Main & Indian Dessert Studio',
        items: 'Mains (Choose 1): Mumbai Pav Bhaji Experience, Chole Bhature – Punjabi Classic, or Royal Veg Biryani with Cooling Raita. Desserts (Choose 1): Gulab Jamun Meltaways, Rasgulla, Malai Sandwich Mithai, Gajar Halwa or Moong Dal Sheera.'
      },
      {
        title: 'Live Starters Add-On (Choose Any 2)',
        items: 'American Corn Roll, Cheese Balls, Cocktail Samosa, Methi Kebab, Mix Pakodas & Kashmiri Roll.'
      },
      {
        title: 'Live Counters & Refreshments',
        items: 'Dosa Live Station (Sada, Masala, Mysore), Fresh Fruit Garden, Mocktail & Juice Bar, Pasta Live Station, Hot Tea & Coffee Service, Traditional Chilled Thandai & Barbecue Sizzler Counter (Paneer, Aloo, Gobi).'
      },
      {
        title: 'Sweet Finishes & Table Inclusions',
        items: 'Royal Falooda Kulfi, Punjabi Kulfi with Falooda, Vanilla Ice Cream with Chocolate Drizzle — plus Fresh Green Salad, Papad, Pickle, Crockery, Cutlery, Paper Napkins & Table Cover.'
      }
    ]
  },
  hitea: {
    badge: 'Minimum 100 Persons',
    title: 'Hi-Tea Menu for Sundown Wedding Pheras',
    subtitle: 'Curated live street-food & hot beverage hospitality for daytime pheras, mehendi, and sundown gatherings.',
    courses: [
      {
        title: 'Welcome & Hot Beverages',
        items: 'Assorted Soft Drinks, Mineral Water Bottles, Freshly Brewed Tea & Coffee with Biscuits, and Warm Malai Dhokla.'
      },
      {
        title: 'Live Chaat & Tawa Selections',
        items: 'Sindhi Pani Puri, Sindhi Button Papdi, Delhi Tikki Chaat, Bhalla Papdi Chaat, Navrattan Mix Tawa Chaat.'
      },
      {
        title: 'Regional & Street Classics (Choose Any Two Live)',
        items: 'Punjabi Chole Bhature & Kulcha, Amritsari Grilled Kulcha, Mumbai Amul Pav Bhaji, Sindhi Tikki Cholley with Pav, Dadar Spl Vada Pav, Soorti Moong Dal Chilla, Dakshin Dosa, Cheese Masala Uttappa, Lava Idli & Veg Cheese Grilled Sandwich.'
      }
    ]
  },
  deluxe: {
    badge: 'Grand Celebration Menu',
    title: 'Kailash Parbat Deluxe Catering Menu',
    subtitle: 'Complete multi-cuisine vegetarian banquet with welcome mocktails, mobile starters, live counters, Indian & Chinese mains, and traditional sweets.',
    courses: [
      {
        title: 'Welcome Drinks & Mobile Starters',
        items: '3 Welcome Drinks (Fruit Punch, Virgin Mojito, Blue Lagoon, Chili Guava & more) + 3 Mobile Starters (Cheese Dragon Roll, Paneer Peri Peri, Harabhara Kabab, Kaju Methi Kabab, Dry Manchurian).'
      },
      {
        title: 'Live Counters & Indian Mains',
        items: '2 Live Counters (Pani Puri + Dosa Counter or Delhi Tikki Chaat), Paneer Makhanwala / Kadai / Tikka Masala, Veg Bhuna / Malai Kofta, Sindhi Curry or Dal Palak (Sai Bhaji), Hyderabadi Biryani, Raita & Masala Koki / Naan.'
      },
      {
        title: 'Oriental Kitchen, Sweets & Ice Cream',
        items: 'Veg Hakka / Burnt Garlic Noodles, Fried Rice & Manchurian Gravy, Dry Fruit Gulab Jamun with Rabdi, Jalebi Rabdi, Malai Malpua Rabdi, plus Ice Cream Parlour & Salads.'
      }
    ]
  },
  superdeluxe: {
    badge: 'Enhanced Banquet Curation',
    title: 'Kailash Parbat Super Deluxe Menu',
    subtitle: 'Expands upon our Deluxe spread with three live counters, steaming Oriental soups, five-fruit display, and a dedicated Paan & Mukhwas bar.',
    courses: [
      {
        title: '3 Live Counters & Mobile Starters',
        items: '3 Welcome Drinks, 3 Mobile Starters (Paneer Chilly, Cheese Corn Snow Ball, Chilly Garlic Mushroom, Veg 65), plus 3 Live Stations: Pani Puri, 3-Type Dosa Counter & Delhi Tikki or Navrattan Tawa Chaat.'
      },
      {
        title: 'Royal Indian & Oriental Spread',
        items: 'Paneer Afghani / Lababdar, Dry Fruit Navrattan Kurma, Kaju Mushroom on Tawa with Pav, Sindhi Curry & Sai Bhaji, Kashmiri Pulav, Sindhi Chapati & Methi Koki, plus Hot & Sour / Manchow Soups & Oriental mains.'
      },
      {
        title: 'Sweet Corner, Fruit & Paan Bar',
        items: 'Akhrot Halwa, Tawa Mithai & Jalebi Rabdi, Mix Ice Cream Parlour or Falooda Kulfi, Five-Fruit Seasonal Counter, and Traditional Paan & Mukhwas Corner.'
      }
    ]
  },
  maharaja: {
    badge: 'Signature Royal Wedding Feast',
    title: 'Kailash Parbat Maharaja Menu',
    subtitle: 'Our flagship celebration experience featuring a 5-type live mocktail bar, 4 live stations, chocolate fountain, and fire & ice paan.',
    courses: [
      {
        title: 'Live Mocktail Bar & 4 Mobile Starters',
        items: 'Live Mocktail Counter (5 Types), 3 Welcome Drinks, and 4 Passing Starters including Pani Puri Shots, Cheese Tukdi, Cheese Dragon Roll & Paneer Schezwan.'
      },
      {
        title: '4 Live Culinary Stations & Grand Mains',
        items: 'Pani Puri Counter, 3-Type Dosa Counter, 2-Type Pizza Corner & Delhi Tikki / Navrattan Tawa Chaat, alongside Paneer Lababdar, Mushroom Keema Pav, Sindhi Curry, Sai Bhaji, Koki & Khow Sey Soup.'
      },
      {
        title: 'Patisserie, Fruit & Fire/Ice Paan',
        items: '3 Types of Pastries or Chocolate Fountain, Seasonal Five-Fruit Corner, Mix Ice Cream Parlour / Falooda Kulfi, and Varieties of Paan including Fire Paan & Ice Paan.'
      }
    ]
  },
  darbar: {
    badge: 'Traditional & Ceremonial',
    title: 'Darbar Menu & Khaas Sindhi Ceremonial Menus',
    subtitle: 'Specially crafted for Bhog Sahib, Behrana Sahib, Vedi, Thread Ceremonies, and intimate family darbars honoring 70+ years of Sindhi tradition.',
    courses: [
      {
        title: 'Khaas Menu – 1 (Bhog / Behrana Sahib)',
        items: 'Sindhi Pulav, Palak Paneer, Bhee Batata (Lotus Stem & Potato), Chana Dal, Bundi Raita, Mix Bhajia, Gulab Jamun, Sindhi Roti, Bread, Salad, Chatni, Papad & Achar.'
      },
      {
        title: 'Khaas Menu – 2 (Traditional Sindhi Feast)',
        items: 'Plain Rice, Paneer Kurma, Dry Mix Bhaji, Sindhi Curry, Sana Bhajia, Aloo Bundi Raita, Mohan Thaal, Sindhi Roti, Bread, Salad, Chatni, Papad & Achar.'
      },
      {
        title: 'Darbar Platter & Optional Live Add-ons',
        items: 'Paneer Lajawab, Veg Gajjar Methi Masala, Bhugal Rice, Masala Koki, Malai Malpua & Shrikhand — with optional Sarson Ka Saag–Makai Di Roti, Kadai Milk, Malai Ice Gola & KP Spl. Falooda Kulfi.'
      }
    ]
  }
};

const GOOGLE_REVIEWS = [
  {
    author: 'Rajesh Hemdev',
    badge: 'Local Guide • 81 reviews',
    stars: 5,
    date: 'a month ago',
    featured: true,
    quote:
      "One of those legendary eateries which doesn't have to improvise the food preparations. Their traditional Sindhi food continues with the traditional culinary preparations much to the delight of foodies. Kudos!! Keep serving the magical Chole Bature, Samosas, Pattis, Koki, Chats, Curry Chawal et al. A Gourmet delight indeed.",
    tags: ['Food 5/5', 'Service 5/5', 'Atmosphere 5/5', 'Traditional Sindhi']
  },
  {
    author: 'Vatsla Pandey',
    badge: 'Local Guide • 103 reviews',
    stars: 5,
    date: 'a month ago',
    featured: false,
    quote:
      'I genuinely fail to understand why this restaurant is rated 3.8! For a change, I am glad I decided to visit without referring to the ratings, because I might otherwise have missed out on such a delightful culinary experience. Comfortable air-conditioned seating on the first floor, making it a pleasant spot to sit back and enjoy delicious chaat. Tried Special Mix Chaat, Chikoo Shake, Dry Fruit Lassi, Dahi Batata Poori, and Delhi Tikki Chaat — everything was delicious and service was prompt, warm, and courteous.',
    tags: ['Dine in', 'Food 5/5', 'Service 5/5', 'AC First Floor']
  },
  {
    author: 'Aryan Gautam',
    badge: 'Local Guide • 35 reviews',
    stars: 5,
    date: 'a month ago',
    featured: false,
    quote:
      'We tried the chaat here and loved all the types we tried — mixed chaat, papdi chaat, samosa chaat, and also the milkshakes. The food is absolutely delicious and service is very fast.',
    tags: ['Dine in', 'Food 5/5', 'Service 5/5', 'Indoor Dining']
  },
  {
    author: 'Jessica Sonavane',
    badge: 'Local Guide • 37 reviews',
    stars: 5,
    date: '3 weeks ago',
    featured: false,
    quote:
      'Visited Kailash Parbat in Colaba and enjoyed the Dahi Puri. The ambience and aesthetics of the restaurant are lovely, making it a nice place to hang out with friends.',
    tags: ['Dine in', 'Dahi Puri', 'Lovely Ambience']
  },
  {
    author: 'Yusuf Kagalwala',
    badge: 'Local Guide • 52 reviews',
    stars: 4,
    date: 'a month ago',
    featured: false,
    quote:
      'The chaat is amazing here — Sev Puri and Pani Puri are best. Classic heritage restaurant style with an AC dining area and an upgraded dining space opposite the original shop.',
    tags: ['Pani Puri', 'Sev Puri', 'Samosa', 'Dahi Puri']
  }
];

const state = {
  category: 'all',
  jainOnly: false,
  cateringTier: 'chaatparty',
  lightboxIndex: 0,
  activeGallerySource: GALLERY_ITEMS
};

// DOM Elements
const siteHeader = document.getElementById('siteHeader');
const menuGrid = document.getElementById('menuGrid');
const galleryGrid = document.getElementById('galleryGrid');
const reviewsGrid = document.getElementById('reviewsGrid');
const cateringPanel = document.getElementById('cateringPanel');
const cateringTabs = document.querySelectorAll('.catering-tab');
const filterTabs = document.querySelectorAll('.filter-tab');
const jainCheckbox = document.getElementById('jainFilterCheckbox');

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
    .map((dish) => `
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
            <h3 class="dish-card__title">${dish.name}</h3>
            <p class="dish-card__desc">${dish.description}</p>
            <div class="dish-card__actions">
              <button type="button" class="btn-inspect btn-inspect--full" data-inspect-dish="${dish.id}">View Dish Details</button>
            </div>
          </div>
        </article>
      `)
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
  const inspectTrigger = e.target.closest('[data-inspect-dish]');
  if (inspectTrigger) {
    const dishId = inspectTrigger.dataset.inspectDish;
    const dishItems = DISHES.map((d) => ({
      image: d.image,
      tag: d.tag,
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

/* ---------- Render Catering Menu Showcase ---------- */
const CATERING_PDFS = {
  chaatparty: 'pdf/Kailash_Parbat_Modern_Chaat_Party_Menu_Logo_FontPlus2.pdf',
  hitea: 'pdf/HI%20TEA%20MENU%20copy.pdf',
  deluxe: 'pdf/DELUXE%20MENU%201ST%20PAGE.pdf',
  superdeluxe: 'pdf/SUPER%20DELUXE%20MENU%201ST.pdf',
  maharaja: 'pdf/MAHARAJA%20MENU%201ST%20PG.pdf',
  darbar: 'pdf/DARBAR%20MENU.pdf'
};

function renderCateringMenu() {
  const tier = CATERING_MENUS[state.cateringTier];
  if (!tier || !cateringPanel) return;

  const pdfUrl = CATERING_PDFS[state.cateringTier];
  const waMessage = encodeURIComponent(
    `Namaste Hargun ji, I would like to inquire about the Kailash Parbat Caterers "${tier.title}".`
  );

  cateringPanel.innerHTML = `
    <div class="catering-panel__top">
      <div class="catering-panel__title">
        <span class="badge badge--maroon">${tier.badge}</span>
        <h4>${tier.title}</h4>
        <p>${tier.subtitle}</p>
      </div>
      <div style="display: flex; flex-wrap: wrap; gap: 0.65rem; align-items: center;">
        ${
          pdfUrl
            ? `<a href="${pdfUrl}" target="_blank" rel="noopener noreferrer" class="btn btn--outline btn--sm">View Menu PDF ↗</a>`
            : ''
        }
        <a href="https://wa.me/919324772700?text=${waMessage}" target="_blank" rel="noopener noreferrer" class="btn btn--whatsapp btn--sm">
          Inquire on WhatsApp
        </a>
      </div>
    </div>
    <div class="catering-courses">
      ${tier.courses
        .map(
          (course) => `
            <div class="catering-course">
              <h5>${course.title}</h5>
              <p>${course.items}</p>
            </div>
          `
        )
        .join('')}
    </div>
  `;
}

cateringTabs.forEach((tab) => {
  tab.addEventListener('click', () => {
    cateringTabs.forEach((t) => {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    state.cateringTier = tab.dataset.catering;
    renderCateringMenu();
  });
});

/* ---------- Render Verified Google Reviews ---------- */
function renderReviews() {
  if (!reviewsGrid) return;
  reviewsGrid.innerHTML = GOOGLE_REVIEWS.map((rev) => {
    const stars = '★'.repeat(rev.stars) + '☆'.repeat(5 - rev.stars);
    return `
      <article class="review-card ${rev.featured ? 'review-card--featured' : ''}">
        <div class="review-card__top">
          <div>
            <h3 class="review-card__author">${rev.author}</h3>
            <span class="review-card__badge">${rev.badge} • ${rev.date}</span>
          </div>
          <span class="review-card__stars" aria-label="${rev.stars} out of 5 stars">${stars}</span>
        </div>
        <p class="review-card__quote">“${rev.quote}”</p>
        <div class="review-card__tags">
          ${rev.tags.map((t) => `<span class="review-chip">${t}</span>`).join('')}
        </div>
      </article>
    `;
  }).join('');
}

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
  const phone = data.get('guestPhone');
  const guests = data.get('resGuests');
  const date = data.get('resDate');
  const time = data.get('resTime');
  const exp = data.get('resExperience');
  const diet = data.get('resDiet');
  const notes = data.get('resNotes');

  reservationSummary.textContent = `Thank you, ${name}. Your visit inquiry for ${guests} on ${date} at ${time} (${exp} • ${diet}) is ready. Click below to send this directly to Mr. Hargun Mulchandani on WhatsApp, or reach us at +91 93246 48240.`;

  const waText = encodeURIComponent(
    `Namaste Kailash Parbat Colaba!\nName: ${name}\nPhone: ${phone}\nGuests: ${guests}\nDate & Time: ${date} at ${time}\nPreference: ${exp} (${diet})${notes ? `\nNotes: ${notes}` : ''}`
  );
  const whatsappLink = document.getElementById('whatsappInquiryLink');
  if (whatsappLink) {
    whatsappLink.href = `https://wa.me/919324772700?text=${waText}`;
  }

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
renderCateringMenu();
renderReviews();
renderGallery();

/* ---------- Smart Unique-IP Visitor Counter ---------- */
(function initVisitorCounter() {
  const el = document.getElementById('visitorCount');
  if (!el) return;
  fetch('counter.php', { cache: 'no-store' })
    .then((res) => (res.ok ? res.json() : null))
    .then((data) => {
      if (data && typeof data.count === 'number') {
        el.textContent = data.count.toLocaleString('en-IN');
      }
    })
    .catch(() => {});
})();
