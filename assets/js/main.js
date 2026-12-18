/* ============================================================================
   SPROUT WORLD — Frontend Storefront & WhatsApp Ordering Engine
   Zero backend / database required. All orders route directly to +91 8149392776.
   ============================================================================ */

const WHATSAPP_NUMBER = '918149392776';
const DISPLAY_PHONE = '+91 8149392776';
const ALT_PHONE = '+91 9890382167';
const EMAIL = 'sproutworld11@gmail.com';
const STORAGE_KEY = 'sprout_world_bag_v1';

const PUNE_AREAS = [
  'Ambegaon BK',
  'Vadgaon Budruk',
  'Sinhagad Road',
  'Bharati Vidyapeeth',
  'Trimurti Chowk',
  'Sinhagad College Campus',
  'Navale Bridge',
  'Karvenagar',
  'Dhanakawadi / Katraj',
  'Other Pune Location'
];

const MENU_ITEMS = [
  {
    id: 'matki-sprout',
    name: 'Matki Sprout Bowl',
    marathi: 'मटकी स्प्राऊट',
    price: 99,
    priceLabel: '₹99',
    category: 'sprouts',
    badge: 'Daily Bestseller',
    image: 'assets/images/matki-sprout-bowl.jpg',
    desc: 'Freshly sprouted moth beans tossed with diced tomato, red onion, crunchy cucumber, coriander, lime & light Indian seasoning.',
    tags: ['High Fibre', 'Fresh Sprouts', 'Zero Preservatives']
  },
  {
    id: 'kala-chana-sprout',
    name: 'Kala Chana Sprout Bowl',
    marathi: 'काळा चणा स्प्राऊट',
    price: 99,
    priceLabel: '₹99',
    category: 'sprouts',
    badge: 'Protein Rich',
    image: 'assets/images/kala-chana-bowl.jpg',
    desc: 'Hearty sprouted black chickpeas mixed with sweet corn, crisp garden veggies, tangy lemon & homemade chaat seasoning.',
    tags: ['Plant Protein', 'Iron Rich', 'Filling Meal']
  },
  {
    id: 'moong-matki-sprout',
    name: 'Green Moong-Matki Sprout Bowl',
    marathi: 'हिरवे मूग-मटकी स्प्राऊट',
    price: 99,
    priceLabel: '₹99',
    category: 'sprouts',
    badge: 'Light & Energetic',
    image: 'assets/images/moong-matki-bowl.jpg',
    desc: 'Power duo of tender green moong and matki sprouts paired with crisp veggies, pomegranate jewels & refreshing lemon zest.',
    tags: ['Easy Digest', 'Clean Energy', 'Fresh Daily']
  },
  {
    id: 'mix-sprout',
    name: 'Mix Sprout Bowl',
    marathi: 'मिक्स स्प्राऊट',
    price: 99,
    priceLabel: '₹99',
    category: 'sprouts',
    badge: 'Customer Favourite',
    image: 'assets/images/mix-sprout-bowl.jpg',
    desc: 'Our signature medley of sprouted moong, matki & chana tossed with sweet corn, bell peppers, peanuts & tangy coriander dressing.',
    tags: ['Complete Blend', 'Crunchy & Tasty', '₹99 Value']
  },
  {
    id: 'green-salad',
    name: 'Fresh Green Salad',
    marathi: 'ग्रीन सॅलेड',
    price: 99,
    priceLabel: '₹99',
    category: 'salads',
    badge: 'Garden Fresh',
    image: 'assets/images/green-salad-bowl.jpg',
    desc: 'Hand-diced cucumber, crisp lettuce, cherry tomatoes, sweet corn, carrot & seasonal greens with a light herb-lemon dressing.',
    tags: ['Low Calorie', 'Hydrating', 'Diced Daily']
  },
  {
    id: 'rajma-paneer-sprout',
    name: 'Rajma-Paneer Sprout Bowl',
    marathi: 'राजमा-पनीर स्प्राऊट',
    price: 150,
    priceLabel: '₹150',
    category: 'salads',
    badge: 'High Protein Special',
    image: 'assets/images/rajma-paneer-bowl.jpg',
    desc: 'Wholesome power bowl combining tender spiced rajma, fresh soft paneer cubes, sprouted legumes, sweet corn & mint dressing.',
    tags: ['High Protein', 'Gym Friendly', 'Paneer & Rajma']
  },
  {
    id: 'soaked-sprouts-pack',
    name: 'Soaked & Ready Sprouts Pack',
    marathi: 'भिजवलेले स्प्राऊट',
    price: 0,
    priceLabel: 'Custom Pack',
    category: 'prep',
    badge: 'Zero Home Prep',
    image: 'assets/images/prep-container.png',
    desc: 'Hygienically washed, soaked & naturally sprouted matki, green moong, kala chana or mix sprouts — ready to cook or eat.',
    tags: ['250g / 500g / 1kg', 'Home Kitchen Essential', 'Daily Fresh']
  },
  {
    id: 'chopped-veggies-pack',
    name: 'Freshly Chopped Veggies Pack',
    marathi: 'कटिंग केलेला भाजीपाला',
    price: 0,
    priceLabel: 'Custom Pack',
    category: 'prep',
    badge: 'Time Saver',
    image: 'assets/images/super-sprout-bowl.jpg',
    desc: 'Cleanly washed and evenly chopped daily vegetables packed fresh for busy families, hostels, PGs & working professionals.',
    tags: ['Hygienic Prep', 'Custom Cut Mix', 'Order on WhatsApp']
  }
];

function resolveAssetPath(relPath) {
  const depth = window.location.pathname.replace(/\/+$/, '').split('/').filter(Boolean);
  // Check if we are in a subfolder page (e.g. /menu/index.html -> relative ../assets/)
  const scriptEl = document.querySelector('script[data-root-prefix]');
  const prefix = scriptEl ? scriptEl.getAttribute('data-root-prefix') : '';
  return prefix + relPath;
}

function getBag() {
  try {
    return JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
  } catch {
    return [];
  }
}

function saveBag(bag) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(bag));
  updateBagUI();
}

function addToBag(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const bag = getBag();
  const existing = bag.find(b => b.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({ id: item.id, name: item.name, marathi: item.marathi, price: item.price, priceLabel: item.priceLabel, qty: 1 });
  }
  saveBag(bag);
  showToast(`Added "${item.name}" to your WhatsApp Order Bag`);
}

function changeQty(itemId, delta) {
  const bag = getBag();
  const idx = bag.findIndex(b => b.id === itemId);
  if (idx === -1) return;
  bag[idx].qty += delta;
  if (bag[idx].qty <= 0) {
    bag.splice(idx, 1);
  }
  saveBag(bag);
}

function clearBag() {
  saveBag([]);
}

function openWhatsAppUrl(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function orderSingleItemWhatsApp(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const msg =
`Hello Sprout World! 🌱
I would like to order:
• *${item.name}* (${item.marathi}) — ${item.priceLabel} x 1

Please confirm availability & delivery charges for my Pune location.`;
  openWhatsAppUrl(msg);
}

function showToast(text) {
  let toast = document.getElementById('sw-toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.id = 'sw-toast';
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = text;
  toast.classList.add('show');
  clearTimeout(window.__swToastTimer);
  window.__swToastTimer = setTimeout(() => toast.classList.remove('show'), 2600);
}

function updateBagUI() {
  const bag = getBag();
  const totalCount = bag.reduce((sum, i) => sum + i.qty, 0);
  const pricedTotal = bag.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const hasCustom = bag.some(i => i.price === 0);

  document.querySelectorAll('[data-bag-count]').forEach(el => {
    el.textContent = totalCount;
  });

  const listEl = document.getElementById('sw-cart-items');
  const totalEl = document.getElementById('sw-cart-total');
  if (!listEl || !totalEl) return;

  if (bag.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center; padding: 28px 12px; background:#fff; border:1px dashed var(--sw-border); border-radius:16px;">
        <p style="font-weight:600; color:var(--sw-forest); margin-bottom:6px;">Your Order Bag is empty</p>
        <p style="font-size:0.86rem; color:var(--sw-muted);">Add fresh sprout bowls, green salads, or prepped packs to send a quick WhatsApp order.</p>
      </div>`;
    totalEl.textContent = '₹0';
    return;
  }

  listEl.innerHTML = bag.map(item => `
    <div class="cart-item">
      <div class="cart-item-info">
        <h5>${item.name}</h5>
        <span>${item.marathi} • ${item.price > 0 ? '₹' + item.price + ' each' : 'Custom weight quote'}</span>
      </div>
      <div class="qty-controls">
        <button class="qty-btn" type="button" aria-label="Decrease quantity" onclick="window.SproutWorld.changeQty('${item.id}', -1)">−</button>
        <strong style="min-width:18px; text-align:center; font-size:0.9rem;">${item.qty}</strong>
        <button class="qty-btn" type="button" aria-label="Increase quantity" onclick="window.SproutWorld.changeQty('${item.id}', 1)">+</button>
      </div>
    </div>
  `).join('');

  totalEl.textContent = hasCustom
    ? (pricedTotal > 0 ? `₹${pricedTotal} + Custom Pack` : 'Custom Quote')
    : `₹${pricedTotal}`;
}

function injectCartDrawer() {
  if (document.getElementById('sw-cart-drawer')) return;

  const areaOptions = PUNE_AREAS.map(a => `<option value="${a}">${a}</option>`).join('');

  const wrapper = document.createElement('div');
  wrapper.innerHTML = `
    <div id="sw-drawer-backdrop" class="drawer-backdrop"></div>
    <aside id="sw-cart-drawer" class="cart-drawer" aria-label="WhatsApp Order Bag">
      <div class="drawer-header">
        <div>
          <h3>Your Sprout World Order</h3>
          <small style="color: var(--sw-lime);">Direct WhatsApp Checkout • +91 8149392776</small>
        </div>
        <button id="sw-drawer-close" class="drawer-close" type="button" aria-label="Close drawer">✕</button>
      </div>
      <div class="drawer-body">
        <div id="sw-cart-items" style="display:grid; gap:10px;"></div>
        <form id="sw-checkout-form" class="form-grid" style="background:#fff; padding:16px; border-radius:16px; border:1px solid var(--sw-border);">
          <h4 style="font-family:var(--sw-head); font-size:1.3rem; color:var(--sw-forest);">Delivery Details</h4>
          <div class="input-group">
            <label for="co-name">Your Name *</label>
            <input id="co-name" class="input-control" type="text" required placeholder="e.g. Rohan Patil" />
          </div>
          <div class="form-row-2">
            <div class="input-group">
              <label for="co-phone">Mobile Number *</label>
              <input id="co-phone" class="input-control" type="tel" required placeholder="10-digit number" />
            </div>
            <div class="input-group">
              <label for="co-slot">Meal Slot</label>
              <select id="co-slot" class="input-control">
                <option value="Morning (7:30 AM – 10:30 AM)">Morning (7:30–10:30 AM)</option>
                <option value="Lunch (12:00 PM – 2:30 PM)">Lunch (12:00–2:30 PM)</option>
                <option value="Evening Snack (4:30 PM – 6:30 PM)">Evening (4:30–6:30 PM)</option>
                <option value="Dinner (7:30 PM – 9:30 PM)">Dinner (7:30–9:30 PM)</option>
              </select>
            </div>
          </div>
          <div class="input-group">
            <label for="co-area">Pune Delivery Area *</label>
            <select id="co-area" class="input-control" required>${areaOptions}</select>
          </div>
          <div class="input-group">
            <label for="co-address">Full Address / Landmark *</label>
            <textarea id="co-address" class="input-control" rows="2" required placeholder="Flat/Hostel No., Building, Road, Landmark"></textarea>
          </div>
          <div class="input-group">
            <label for="co-notes">Notes (Optional)</label>
            <input id="co-notes" class="input-control" type="text" placeholder="e.g. Less spicy, extra lemon, pack weight" />
          </div>
        </form>
      </div>
      <div class="drawer-footer">
        <div class="summary-row">
          <span>Bowl Subtotal</span>
          <span id="sw-cart-total">₹0</span>
        </div>
        <p style="font-size:0.78rem; color:var(--sw-muted); margin-bottom:12px;">
          * Delivery charges apply separately per km based on distance from Ambegaon BK, Pune.
        </p>
        <div style="display:flex; gap:10px;">
          <button type="button" onclick="window.SproutWorld.clearBag()" class="btn btn-outline btn-sm" style="padding:10px 14px;">Clear</button>
          <button type="submit" form="sw-checkout-form" class="btn btn-wa" style="flex:1;">
            Send Order on WhatsApp →
          </button>
        </div>
      </div>
    </aside>
  `;
  document.body.appendChild(wrapper);

  const backdrop = document.getElementById('sw-drawer-backdrop');
  const closeBtn = document.getElementById('sw-drawer-close');
  backdrop.addEventListener('click', closeDrawer);
  closeBtn.addEventListener('click', closeDrawer);

  document.getElementById('sw-checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const bag = getBag();
    if (bag.length === 0) {
      showToast('Please add at least one item to your order bag first!');
      return;
    }
    const name = document.getElementById('co-name').value.trim();
    const phone = document.getElementById('co-phone').value.trim();
    const slot = document.getElementById('co-slot').value;
    const area = document.getElementById('co-area').value;
    const address = document.getElementById('co-address').value.trim();
    const notes = document.getElementById('co-notes').value.trim();

    const pricedTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);
    const hasCustom = bag.some(i => i.price === 0);
    const itemsText = bag.map(i => `• ${i.name} (${i.marathi}) × ${i.qty} = ${i.price > 0 ? '₹' + (i.price * i.qty) : 'Custom Quote'}`).join('\n');

    const msg =
`*NEW ORDER — SPROUT WORLD* 🌱
---------------------------
*Customer:* ${name}
*Phone:* ${phone}
*Area:* ${area}
*Address:* ${address}
*Meal Slot:* ${slot}
${notes ? `*Notes:* ${notes}\n` : ''}
*Order Items:*
${itemsText}

*Estimated Subtotal:* ${hasCustom ? (pricedTotal > 0 ? `₹${pricedTotal} + Custom Pack` : 'Custom Quote') : `₹${pricedTotal}`}
_(Delivery charges per km applicable as per distance)_`;

    openWhatsAppUrl(msg);
  });

  updateBagUI();
}

function openDrawer() {
  document.getElementById('sw-drawer-backdrop')?.classList.add('open');
  document.getElementById('sw-cart-drawer')?.classList.add('open');
}

function closeDrawer() {
  document.getElementById('sw-drawer-backdrop')?.classList.remove('open');
  document.getElementById('sw-cart-drawer')?.classList.remove('open');
}

function renderMenuGrid(containerId, filterCategory = 'all') {
  const container = document.getElementById(containerId);
  if (!container) return;

  const items = filterCategory === 'all'
    ? MENU_ITEMS
    : MENU_ITEMS.filter(i => i.category === filterCategory);

  container.innerHTML = items.map(item => `
    <article class="menu-card" data-category="${item.category}">
      <div class="menu-card-media">
        <img src="${resolveAssetPath(item.image)}" alt="${item.name} - Sprout World Pune" loading="lazy" />
        <span class="menu-badge">${item.badge}</span>
        <span class="menu-price-pill">${item.priceLabel}</span>
      </div>
      <div class="menu-card-body">
        <div class="menu-marathi-name">${item.marathi}</div>
        <h3 class="menu-title">${item.name}</h3>
        <p class="menu-desc">${item.desc}</p>
        <div class="menu-meta">
          ${item.tags.map(t => `<span class="meta-chip">${t}</span>`).join('')}
        </div>
        <div class="menu-actions">
          <button type="button" class="btn btn-primary btn-sm" onclick="window.SproutWorld.addToBag('${item.id}')">
            + Add to Bag
          </button>
          <button type="button" class="btn btn-wa btn-sm" onclick="window.SproutWorld.orderSingleItemWhatsApp('${item.id}')" title="Instant WhatsApp Order">
            WhatsApp
          </button>
        </div>
      </div>
    </article>
  `).join('');
}

function initMenuFilters() {
  const tabBtns = document.querySelectorAll('[data-menu-filter]');
  if (!tabBtns.length) return;
  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      renderMenuGrid('sw-menu-grid', btn.getAttribute('data-menu-filter'));
    });
  });
}

function initSubscriptionForm() {
  const form = document.getElementById('sw-sub-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name="sub_name"]').value.trim();
    const phone = form.querySelector('[name="sub_phone"]').value.trim();
    const plan = form.querySelector('[name="sub_plan"]').value;
    const slot = form.querySelector('[name="sub_slot"]').value;
    const bowl = form.querySelector('[name="sub_bowl"]').value;
    const area = form.querySelector('[name="sub_area"]').value;

    const msg =
`*SUBSCRIPTION ENQUIRY — SPROUT WORLD* 🥗
--------------------------------------
*Name:* ${name}
*Phone:* ${phone}
*Plan:* ${plan}
*Meal Time:* ${slot}
*Preferred Bowl:* ${bowl}
*Pune Area:* ${area}

Please share subscription pricing, start date & delivery charges for my area.`;
    openWhatsAppUrl(msg);
  });
}

function initContactForm() {
  const form = document.getElementById('sw-contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name="c_name"]').value.trim();
    const phone = form.querySelector('[name="c_phone"]').value.trim();
    const area = form.querySelector('[name="c_area"]').value;
    const topic = form.querySelector('[name="c_topic"]').value;
    const message = form.querySelector('[name="c_message"]').value.trim();

    const msg =
`*WEBSITE ENQUIRY — SPROUT WORLD* 💬
----------------------------------
*Name:* ${name}
*Phone:* ${phone}
*Location:* ${area}
*Topic:* ${topic}
*Message:* ${message}`;
    openWhatsAppUrl(msg);
  });
}

function initFAQs() {
  document.querySelectorAll('.faq-question').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.faq-item');
      item.classList.toggle('open');
      const icon = btn.querySelector('.faq-icon');
      if (icon) icon.textContent = item.classList.contains('open') ? '−' : '+';
    });
  });
}

function initHeaderChrome() {
  const header = document.querySelector('.site-header');
  window.addEventListener('scroll', () => {
    if (!header) return;
    header.classList.toggle('scrolled', window.scrollY > 18);
  });

  const toggle = document.getElementById('sw-mobile-toggle');
  const mobileNav = document.getElementById('sw-mobile-nav');
  if (toggle && mobileNav) {
    toggle.addEventListener('click', () => {
      mobileNav.classList.toggle('open');
    });
  }

  document.querySelectorAll('[data-open-bag]').forEach(btn => {
    btn.addEventListener('click', openDrawer);
  });
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderChrome();
  injectCartDrawer();
  renderMenuGrid('sw-menu-grid', 'all');
  initMenuFilters();
  initSubscriptionForm();
  initContactForm();
  initFAQs();
});

window.SproutWorld = {
  addToBag,
  changeQty,
  clearBag,
  openDrawer,
  closeDrawer,
  orderSingleItemWhatsApp,
  openWhatsAppUrl,
  MENU_ITEMS,
  PUNE_AREAS,
  WHATSAPP_NUMBER,
  DISPLAY_PHONE,
  ALT_PHONE,
  EMAIL
};
