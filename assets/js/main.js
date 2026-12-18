/* ============================================================================
   SPROUT WORLD — Mobile-First Storefront & 2-Step WhatsApp Ordering Engine
   Zero backend / database required. All orders route directly to +91 8149392776.
   ============================================================================ */

const WHATSAPP_NUMBER = '918149392776';
const DISPLAY_PHONE = '+91 8149392776';
const ALT_PHONE = '+91 9890382167';
const UPI_PHONE = '8149392776';
const EMAIL = 'sproutworld11@gmail.com';
const STORAGE_KEY = 'sprout_world_bag_v1';
const CUSTOMER_KEY = 'sprout_world_customer_v1';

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

let currentDrawerStep = 1;

function resolveAssetPath(relPath) {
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

function getCustomerProfile() {
  try {
    return JSON.parse(localStorage.getItem(CUSTOMER_KEY) || '{}');
  } catch {
    return {};
  }
}

function saveCustomerProfile(partial) {
  const merged = { ...getCustomerProfile(), ...partial };
  localStorage.setItem(CUSTOMER_KEY, JSON.stringify(merged));
  syncProfileToForms();
}

function addToBag(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const bag = getBag();
  const existing = bag.find(b => b.id === itemId);
  if (existing) {
    existing.qty += 1;
  } else {
    bag.push({
      id: item.id,
      name: item.name,
      marathi: item.marathi,
      price: item.price,
      priceLabel: item.priceLabel,
      qty: 1
    });
  }
  saveBag(bag);
  showToast(`Added "${item.name}" to Order Bag`);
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
  setDrawerStep(1);
}

function openWhatsAppUrl(message) {
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  window.open(url, '_blank', 'noopener,noreferrer');
}

function orderSingleItemWhatsApp(itemId) {
  const item = MENU_ITEMS.find(i => i.id === itemId);
  if (!item) return;
  const p = getCustomerProfile();

  // If customer info (name + location + 16+) is already saved, include it automatically!
  if (p.name && p.address && p.age16) {
    const msg =
`*QUICK ORDER — SPROUT WORLD* 🌱
---------------------------
*Item:* ${item.name} (${item.marathi}) — ${item.priceLabel} × 1
*Customer:* ${p.name}${p.phone ? `\n*Phone:* ${p.phone}` : ''}
*Area:* ${p.area || 'Pune'}
*Address:* ${p.address}${p.gpsLink ? `\n*Live Map Pin:* ${p.gpsLink}` : ''}
*Payment Preference:* ${p.paymentPref || 'UPI (GPay/PhonePe) after owner confirms'}
*Age 16+ Confirmed:* Yes

Please confirm availability & delivery charges.`;
    openWhatsAppUrl(msg);
  } else {
    // Add item and open Step 2 so we capture required Name, Location & 16+ confirmation!
    addToBag(itemId);
    openDrawer(2);
    showToast('Please enter your Name, Location & 16+ confirmation');
  }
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
  window.__swToastTimer = setTimeout(() => toast.classList.remove('show'), 2800);
}

function setDrawerStep(step) {
  currentDrawerStep = step;
  const step1View = document.getElementById('sw-step-1');
  const formEl = document.getElementById('sw-checkout-form');
  const step2View = document.getElementById('sw-step-2');
  const foot1 = document.getElementById('sw-footer-step-1');
  const foot2 = document.getElementById('sw-footer-step-2');
  const pill1 = document.getElementById('sw-pill-1');
  const pill2 = document.getElementById('sw-pill-2');

  if (!step1View || !step2View || !formEl) return;

  if (step === 1) {
    step1View.style.display = 'grid';
    formEl.style.display = 'none';
    step2View.style.display = 'none';
    foot1.style.display = 'block';
    foot2.style.display = 'none';
    pill1?.classList.add('active');
    pill2?.classList.remove('active');
  } else {
    step1View.style.display = 'none';
    formEl.style.display = 'grid';
    step2View.style.display = 'grid';
    foot1.style.display = 'none';
    foot2.style.display = 'block';
    pill1?.classList.remove('active');
    pill2?.classList.add('active');
    syncProfileToForms();
  }
}

function updateBagUI() {
  const bag = getBag();
  const totalCount = bag.reduce((sum, i) => sum + i.qty, 0);
  const pricedTotal = bag.reduce((sum, i) => sum + (i.price * i.qty), 0);
  const hasCustom = bag.some(i => i.price === 0);
  const totalText = hasCustom
    ? (pricedTotal > 0 ? `₹${pricedTotal} + Custom Pack` : 'Custom Quote')
    : `₹${pricedTotal}`;

  document.querySelectorAll('[data-bag-count]').forEach(el => {
    el.textContent = totalCount;
  });

  // Update mobile sticky bag bar
  const mobileBar = document.getElementById('sw-mobile-bag-bar');
  const mobileSummary = document.getElementById('sw-mobile-bag-summary');
  if (mobileBar && mobileSummary) {
    if (totalCount > 0) {
      mobileBar.classList.add('visible');
      mobileSummary.textContent = `${totalCount} item${totalCount > 1 ? 's' : ''} • ${totalText}`;
    } else {
      mobileBar.classList.remove('visible');
    }
  }

  const listEl = document.getElementById('sw-cart-items');
  const totalEl = document.getElementById('sw-cart-total');
  const totalEl2 = document.getElementById('sw-cart-total-2');
  const nextBtn = document.getElementById('sw-next-step-btn');
  if (!listEl || !totalEl) return;

  if (bag.length === 0) {
    listEl.innerHTML = `
      <div style="text-align:center; padding: 28px 14px; background:#fff; border:1px dashed var(--sw-border); border-radius:16px;">
        <p style="font-weight:600; color:var(--sw-forest); margin-bottom:6px;">Your Order Bag is empty</p>
        <p style="font-size:0.86rem; color:var(--sw-muted);">Add fresh sprout bowls, salads, or prep packs to continue to WhatsApp checkout.</p>
      </div>`;
    totalEl.textContent = '₹0';
    if (totalEl2) totalEl2.textContent = '₹0';
    if (nextBtn) nextBtn.disabled = true;
    return;
  }

  if (nextBtn) nextBtn.disabled = false;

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

  totalEl.textContent = totalText;
  if (totalEl2) totalEl2.textContent = totalText;
}

function captureGpsLocation(statusElId, hiddenInputId) {
  const statusEl = document.getElementById(statusElId);
  const inputEl = document.getElementById(hiddenInputId);
  if (!navigator.geolocation) {
    if (statusEl) statusEl.textContent = 'GPS not supported on this browser. Please enter your address below.';
    return;
  }
  if (statusEl) statusEl.textContent = 'Detecting your live location...';
  navigator.geolocation.getCurrentPosition(
    pos => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      const mapUrl = `https://maps.google.com/?q=${lat},${lng}`;
      if (inputEl) inputEl.value = mapUrl;
      if (statusEl) statusEl.innerHTML = `✅ Location pinned! <a href="${mapUrl}" target="_blank" rel="noopener" style="text-decoration:underline;">View Map Pin</a>`;
      saveCustomerProfile({ gpsLink: mapUrl });
    },
    err => {
      if (statusEl) {
        statusEl.textContent = err.code === 1
          ? 'Location permission denied. Please type your area & address below.'
          : 'Could not detect GPS. Please type your area & address below.';
      }
    },
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function syncProfileToForms() {
  const p = getCustomerProfile();
  // Checkout form fields
  const map = {
    'co-name': p.name,
    'co-phone': p.phone,
    'co-area': p.area,
    'co-address': p.address,
    'co-slot': p.slot,
    'co-notes': p.notes,
    'co-gps': p.gpsLink,
    'co-payment': p.paymentPref
  };
  Object.entries(map).forEach(([id, val]) => {
    const el = document.getElementById(id);
    if (el && val && !el.value) el.value = val;
  });
  const ageEl = document.getElementById('co-age16');
  if (ageEl && p.age16) ageEl.checked = true;

  const gpsStatus = document.getElementById('co-gps-status');
  if (gpsStatus && p.gpsLink) {
    gpsStatus.innerHTML = `✅ Saved Map Pin: <a href="${p.gpsLink}" target="_blank" rel="noopener" style="text-decoration:underline;">View Pin</a>`;
  }

  // Subscription form fields
  const subForm = document.getElementById('sw-sub-form');
  if (subForm) {
    const setIfEmpty = (sel, val) => {
      const el = subForm.querySelector(sel);
      if (el && val && !el.value) el.value = val;
    };
    setIfEmpty('[name="sub_name"]', p.name);
    setIfEmpty('[name="sub_phone"]', p.phone);
    setIfEmpty('[name="sub_area"]', p.area);
    setIfEmpty('[name="sub_address"]', p.address);
    const subGps = document.getElementById('sub-gps');
    if (subGps && p.gpsLink) subGps.value = p.gpsLink;
    const subGpsStatus = document.getElementById('sub-gps-status');
    if (subGpsStatus && p.gpsLink) {
      subGpsStatus.innerHTML = `✅ Saved Map Pin: <a href="${p.gpsLink}" target="_blank" rel="noopener" style="text-decoration:underline;">View Pin</a>`;
    }
    const subAge = document.getElementById('sub-age16');
    if (subAge && p.age16) subAge.checked = true;
  }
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
          <h3>Sprout World Order Bag</h3>
          <small style="color: var(--sw-lime);">WhatsApp Ordering • +91 8149392776</small>
        </div>
        <button id="sw-drawer-close" class="drawer-close" type="button" aria-label="Close drawer">✕</button>
      </div>

      <div class="drawer-steps">
        <div id="sw-pill-1" class="drawer-step-pill active">1. Review Items</div>
        <div id="sw-pill-2" class="drawer-step-pill">2. Location &amp; Send</div>
      </div>

      <div class="drawer-body">
        <!-- STEP 1: ITEMS -->
        <div id="sw-step-1" style="display:grid; gap:12px;">
          <div id="sw-cart-items" style="display:grid; gap:10px;"></div>
          <div class="payment-note-card">
            <strong>💡 How Payment Works:</strong> No online payment is taken here. After you send your order on WhatsApp, our owner (<strong>+91 8149392776</strong>) confirms availability &amp; delivery charges, then shares Google Pay / PhonePe / UPI details if you choose online payment.
          </div>
        </div>

        <!-- STEP 2: CUSTOMER INFO & LOCATION -->
        <form id="sw-checkout-form" style="display:none; gap:12px;">
          <div id="sw-step-2" style="display:grid; gap:12px;">
            <div class="input-group">
              <label for="co-name">Your Name <span style="color:#dc2626;">*</span></label>
              <input id="co-name" class="input-control" type="text" required placeholder="e.g. Rohan Patil" />
            </div>

            <div class="input-group">
              <label for="co-area">Pune Delivery Area <span style="color:#dc2626;">*</span></label>
              <select id="co-area" class="input-control" required>${areaOptions}</select>
            </div>

            <div class="input-group">
              <label for="co-address">Order Location / Full Address <span style="color:#dc2626;">*</span></label>
              <textarea id="co-address" class="input-control" rows="2" required placeholder="Flat/Hostel No., Building, Landmark"></textarea>
            </div>

            <div>
              <button type="button" id="co-gps-btn" class="gps-btn">
                📍 Detect &amp; Attach Live GPS Location Pin
              </button>
              <input type="hidden" id="co-gps" value="" />
              <div id="co-gps-status" class="gps-status"></div>
            </div>

            <div class="input-group">
              <label for="co-payment">Preferred Payment Method (Paid after owner confirms)</label>
              <select id="co-payment" class="input-control">
                <option value="Online UPI (Google Pay / PhonePe / Paytm) on 8149392776 after confirmation">UPI / Online (GPay, PhonePe, Paytm) — After Confirmation</option>
                <option value="Cash on Delivery (COD)">Cash on Delivery (COD)</option>
              </select>
            </div>

            <div class="payment-note-card">
              <strong>Online Payment Info:</strong> Google Pay / PhonePe / All UPI accepted on <strong>8149392776</strong> <em>only after</em> the owner confirms your order on WhatsApp.
            </div>

            <div class="form-row-2">
              <div class="input-group">
                <label for="co-phone">Mobile Number (Optional)</label>
                <input id="co-phone" class="input-control" type="tel" placeholder="10-digit number" />
              </div>
              <div class="input-group">
                <label for="co-slot">Meal Slot (Optional)</label>
                <select id="co-slot" class="input-control">
                  <option value="Morning (7:30 AM – 10:30 AM)">Morning (7:30–10:30 AM)</option>
                  <option value="Lunch (12:00 PM – 2:30 PM)">Lunch (12:00–2:30 PM)</option>
                  <option value="Evening Snack (4:30 PM – 6:30 PM)">Evening (4:30–6:30 PM)</option>
                  <option value="Dinner (7:30 PM – 9:30 PM)">Dinner (7:30–9:30 PM)</option>
                </select>
              </div>
            </div>

            <div class="input-group">
              <label for="co-notes">Notes (Optional)</label>
              <input id="co-notes" class="input-control" type="text" placeholder="e.g. Less spicy, extra lemon, pack weight" />
            </div>

            <label class="checkbox-row" for="co-age16">
              <input id="co-age16" type="checkbox" required />
              <span><strong>Age Confirmation (Required):</strong> I confirm that I am <strong>16 years or older</strong> and placing this order with valid delivery details.</span>
            </label>
          </div>
        </form>
      </div>

      <div class="drawer-footer">
        <div id="sw-footer-step-1">
          <div class="summary-row">
            <span>Bowl Subtotal</span>
            <span id="sw-cart-total">₹0</span>
          </div>
          <p style="font-size:0.76rem; color:var(--sw-muted); margin-bottom:10px;">
            * Per-km delivery charge confirmed by owner on WhatsApp.
          </p>
          <div style="display:flex; gap:10px;">
            <button type="button" onclick="window.SproutWorld.clearBag()" class="btn btn-outline btn-sm" style="padding:10px 14px;">Clear</button>
            <button type="button" id="sw-next-step-btn" class="btn btn-primary" style="flex:1;">
              Next: Your Info &amp; Location →
            </button>
          </div>
        </div>

        <div id="sw-footer-step-2" style="display:none;">
          <div class="summary-row">
            <span>Estimated Subtotal</span>
            <span id="sw-cart-total-2">₹0</span>
          </div>
          <div style="display:flex; gap:10px; margin-top:8px;">
            <button type="button" id="sw-back-step-btn" class="btn btn-outline btn-sm" style="padding:10px 14px;">← Back</button>
            <button type="submit" form="sw-checkout-form" class="btn btn-wa" style="flex:1;">
              Send Order on WhatsApp →
            </button>
          </div>
        </div>
      </div>
    </aside>

    <!-- Sticky Mobile Bottom Bag Bar -->
    <div id="sw-mobile-bag-bar" class="mobile-bag-bar" role="region" aria-label="Quick Order Bag Bar">
      <div>
        <div style="font-size:0.72rem; color:var(--sw-lime); font-weight:600;">SPROUT WORLD ORDER BAG</div>
        <div id="sw-mobile-bag-summary" style="font-weight:700; font-size:0.95rem;">0 items • ₹0</div>
      </div>
      <button type="button" class="btn btn-lime btn-sm" data-open-bag>
        Next / Checkout →
      </button>
    </div>
  `;
  document.body.appendChild(wrapper);

  document.getElementById('sw-drawer-backdrop').addEventListener('click', closeDrawer);
  document.getElementById('sw-drawer-close').addEventListener('click', closeDrawer);
  document.getElementById('sw-next-step-btn').addEventListener('click', () => {
    if (getBag().length === 0) {
      showToast('Please add at least one item first!');
      return;
    }
    setDrawerStep(2);
  });
  document.getElementById('sw-back-step-btn').addEventListener('click', () => setDrawerStep(1));
  document.getElementById('co-gps-btn').addEventListener('click', () => captureGpsLocation('co-gps-status', 'co-gps'));

  // Re-bind open-bag triggers including newly injected mobile bar
  document.querySelectorAll('[data-open-bag]').forEach(btn => {
    btn.addEventListener('click', () => openDrawer(1));
  });

  document.getElementById('sw-checkout-form').addEventListener('submit', function (e) {
    e.preventDefault();
    const bag = getBag();
    if (bag.length === 0) {
      showToast('Your Order Bag is empty!');
      setDrawerStep(1);
      return;
    }
    const name = document.getElementById('co-name').value.trim();
    const area = document.getElementById('co-area').value;
    const address = document.getElementById('co-address').value.trim();
    const gpsLink = document.getElementById('co-gps').value.trim();
    const phone = document.getElementById('co-phone').value.trim();
    const slot = document.getElementById('co-slot').value;
    const notes = document.getElementById('co-notes').value.trim();
    const paymentPref = document.getElementById('co-payment').value;
    const age16 = document.getElementById('co-age16').checked;

    if (!age16) {
      showToast('Please confirm you are 16 years or older.');
      return;
    }

    // Save customer info for future menu & subscription orders!
    saveCustomerProfile({ name, phone, area, address, gpsLink, slot, notes, paymentPref, age16 });

    const pricedTotal = bag.reduce((s, i) => s + i.price * i.qty, 0);
    const hasCustom = bag.some(i => i.price === 0);
    const itemsText = bag.map(i => `• ${i.name} (${i.marathi}) × ${i.qty} = ${i.price > 0 ? '₹' + (i.price * i.qty) : 'Custom Quote'}`).join('\n');

    const msg =
`*NEW ORDER — SPROUT WORLD* 🌱
---------------------------
*Customer:* ${name}${phone ? `\n*Phone:* ${phone}` : ''}
*Age 16+ Confirmed:* Yes
*Pune Area:* ${area}
*Delivery Address:* ${address}${gpsLink ? `\n*Live GPS Map Pin:* ${gpsLink}` : ''}
*Preferred Slot:* ${slot}
*Payment Preference:* ${paymentPref}${notes ? `\n*Notes:* ${notes}` : ''}

*Order Items:*
${itemsText}

*Estimated Subtotal:* ${hasCustom ? (pricedTotal > 0 ? `₹${pricedTotal} + Custom Pack` : 'Custom Quote') : `₹${pricedTotal}`}
_(Please confirm order & per-km delivery charges. Share GPay/UPI 8149392776 once confirmed.)_`;

    openWhatsAppUrl(msg);
  });

  // Make sure form wrapper displays properly on Step 2
  const formEl = document.getElementById('sw-checkout-form');
  const origSetStep = setDrawerStep;
  window.__swSetStep = function (s) {
    formEl.style.display = s === 2 ? 'grid' : 'none';
    origSetStep(s);
  };

  updateBagUI();
  syncProfileToForms();
}

function openDrawer(step = 1) {
  document.getElementById('sw-drawer-backdrop')?.classList.add('open');
  document.getElementById('sw-cart-drawer')?.classList.add('open');
  const formEl = document.getElementById('sw-checkout-form');
  if (formEl) formEl.style.display = step === 2 ? 'grid' : 'none';
  setDrawerStep(step);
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

  const subGpsBtn = document.getElementById('sub-gps-btn');
  if (subGpsBtn) {
    subGpsBtn.addEventListener('click', () => captureGpsLocation('sub-gps-status', 'sub-gps'));
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name="sub_name"]').value.trim();
    const phone = form.querySelector('[name="sub_phone"]')?.value.trim() || '';
    const plan = form.querySelector('[name="sub_plan"]').value;
    const slot = form.querySelector('[name="sub_slot"]').value;
    const bowl = form.querySelector('[name="sub_bowl"]').value;
    const area = form.querySelector('[name="sub_area"]').value;
    const address = form.querySelector('[name="sub_address"]')?.value.trim() || '';
    const gpsLink = document.getElementById('sub-gps')?.value.trim() || '';
    const age16El = document.getElementById('sub-age16');
    const age16 = age16El ? age16El.checked : true;

    if (age16El && !age16) {
      showToast('Please confirm you are 16 years or older.');
      return;
    }

    saveCustomerProfile({ name, phone, area, address, gpsLink, age16 });

    const msg =
`*SUBSCRIPTION ENQUIRY — SPROUT WORLD* 🥗
--------------------------------------
*Name:* ${name}${phone ? `\n*Phone:* ${phone}` : ''}
*Age 16+ Confirmed:* Yes
*Plan:* ${plan}
*Meal Time:* ${slot}
*Preferred Bowl:* ${bowl}
*Pune Area:* ${area}${address ? `\n*Address:* ${address}` : ''}${gpsLink ? `\n*Live GPS Map Pin:* ${gpsLink}` : ''}

Please confirm subscription pricing, start date & delivery charges. Share GPay/UPI 8149392776 once confirmed.`;
    openWhatsAppUrl(msg);
  });
}

function initContactForm() {
  const form = document.getElementById('sw-contact-form');
  if (!form) return;
  form.addEventListener('submit', e => {
    e.preventDefault();
    const name = form.querySelector('[name="c_name"]').value.trim();
    const phone = form.querySelector('[name="c_phone"]')?.value.trim() || '';
    const area = form.querySelector('[name="c_area"]').value;
    const topic = form.querySelector('[name="c_topic"]').value;
    const message = form.querySelector('[name="c_message"]').value.trim();

    saveCustomerProfile({ name, phone, area });

    const msg =
`*WEBSITE ENQUIRY — SPROUT WORLD* 💬
----------------------------------
*Name:* ${name}${phone ? `\n*Phone:* ${phone}` : ''}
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
}

document.addEventListener('DOMContentLoaded', () => {
  initHeaderChrome();
  injectCartDrawer();
  renderMenuGrid('sw-menu-grid', 'all');
  initMenuFilters();
  initSubscriptionForm();
  initContactForm();
  initFAQs();
  syncProfileToForms();
});

window.SproutWorld = {
  addToBag,
  changeQty,
  clearBag,
  openDrawer,
  closeDrawer,
  orderSingleItemWhatsApp,
  openWhatsAppUrl,
  captureGpsLocation,
  MENU_ITEMS,
  PUNE_AREAS,
  WHATSAPP_NUMBER,
  DISPLAY_PHONE,
  ALT_PHONE,
  UPI_PHONE,
  EMAIL
};
