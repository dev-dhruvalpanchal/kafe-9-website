/* =========================================================
   Kafe 9 — menu data + page behaviour
   Edit MENU below to change items, descriptions and prices.
   veg: true = green dot, false = red dot.
   ========================================================= */

const DISH = (slug) => `assets/img/dishes/${slug}.jpg`;

const MENU = [
  {
    id: 'cold',
    name: 'Cold Drinks',
    group: 'Drinks',
    sub: 'Iced, shaken and poured over ice',
    banner: 'assets/img/cat-cold.jpg',
    items: [
      { n: 'Iced Doppio', d: 'Double espresso over ice. Clean, bold and cold.', p: 149, veg: true, img: DISH('iced-doppio') },
      { n: 'Cold Coffee', d: 'Thick blended coffee with milk and a touch of sweetness.', p: 179, veg: true, img: DISH('cold-coffee'), tag: 'Bestseller' },
      { n: 'Vietnamese Iced Latte', d: 'Strong dark coffee, condensed milk and ice.', p: 199, veg: true, img: DISH('vietnamese-iced-latte'), tag: 'Chef’s pick' },
      { n: 'Orange Iced Americano', d: 'Americano with orange and a splash of soda.', p: 189, veg: true, img: DISH('orange-iced-americano') },
      { n: 'Iced Latte', d: 'Chilled milk, espresso and plenty of ice.', p: 179, veg: true, img: DISH('iced-latte') },
      { n: 'Affogato', d: 'Vanilla ice cream drowned in hot espresso.', p: 209, veg: true, img: DISH('affogato'), tag: 'Sweet finish' }
    ]
  },
  {
    id: 'hot',
    name: 'Hot Drinks',
    group: 'Drinks',
    sub: 'Brewed slow, served warm',
    banner: 'assets/img/cat-hot.jpg',
    items: [
      { n: 'Green Tea', d: 'Light, clean and soothing.', p: 99, veg: true, img: DISH('green-tea') },
      { n: 'Kasai', d: 'Our house kasai tea with warm spices.', p: 119, veg: true, img: DISH('kasai') },
      { n: 'OG Filter Coffee', d: 'Classic filter coffee, frothy and strong.', p: 99, veg: true, img: DISH('filter-coffee'), tag: 'Bestseller' },
      { n: 'Hot Chocolate', d: 'Rich cocoa, steamed milk and a soft cocoa dusting.', p: 179, veg: true, img: DISH('hot-chocolate') },
      { n: 'Chocolate Mocha', d: 'Espresso, dark chocolate and silky milk.', p: 189, veg: true, img: DISH('chocolate-mocha') },
      { n: 'Caramel Macchiato', d: 'Steamed milk, espresso and a caramel finish.', p: 199, veg: true, img: DISH('caramel-macchiato') },
      { n: 'Flat White', d: 'A double shot with thin, velvety microfoam.', p: 169, veg: true, img: DISH('flat-white') },
      { n: 'Cappuccino', d: 'Double shot, silky milk and a soft layer of foam.', p: 159, veg: true, img: DISH('cappuccino'), tag: 'House favourite' },
      { n: 'Caffe Latte', d: 'Smooth espresso with lots of steamed milk.', p: 169, veg: true, img: DISH('caffe-latte') }
    ]
  },
  {
    id: 'shakes',
    name: 'Shakes',
    group: 'Drinks',
    sub: 'Thick, cold and a little extra',
    banner: 'assets/img/cat-shakes.jpg',
    items: [
      { n: 'Bubblegum Pop', d: 'Pink bubblegum shake with a candy finish.', p: 219, veg: true, img: DISH('bubblegum-pop') },
      { n: 'KitKat Milkshake', d: 'Chocolate shake blended with crunchy KitKat pieces.', p: 239, veg: true, img: DISH('kitkat-milkshake'), tag: 'Bestseller' },
      { n: 'Nutella No Regrets', d: 'Thick chocolate-hazelnut shake for serious sweet tooths.', p: 259, veg: true, img: DISH('nutella-shake'), tag: 'House favourite' },
      { n: 'Brownie Breakdown', d: 'Chocolate shake loaded with brownie chunks.', p: 269, veg: true, img: DISH('brownie-breakdown') }
    ]
  },
  {
    id: 'sips',
    name: 'Sips',
    group: 'Drinks',
    sub: 'Fresh fruit, pressed to order',
    banner: 'assets/img/cat-sips.jpg',
    items: [
      { n: 'Pomegranate', d: 'Fresh pomegranate juice, nothing added.', p: 149, veg: true, img: DISH('pomegranate') },
      { n: 'Lime', d: 'Zesty lime juice, sweet or salted.', p: 99, veg: true, img: DISH('lime') },
      { n: 'Pineapple', d: 'Sweet pineapple juice with a pinch of black salt.', p: 129, veg: true, img: DISH('pineapple') },
      { n: 'Orange', d: 'Fresh-squeezed orange juice.', p: 129, veg: true, img: DISH('orange') }
    ]
  },
  {
    id: 'combos',
    name: 'Combos',
    group: 'Combos',
    sub: 'One plate, one glass, no decision needed',
    banner: 'assets/img/cat-combos.jpg',
    items: [
      { n: 'Paneer Thecha Combo', d: 'Paneer thecha with peanuts, chilli and coriander, melted cheese on the side and a fresh juice of your choice.', p: 249, veg: true, img: DISH('paneer-thecha-combo'), tag: 'Combo' }
    ]
  },
  {
    id: 'pizza',
    name: 'Pizza & Pasta',
    group: 'Kitchen',
    sub: 'Made fresh, straight from the pan',
    banner: 'assets/img/cat-pizza.jpg',
    items: [
      { n: 'Margherita Pizza', d: 'Tomato, mozzarella and fresh herbs.', p: 229, veg: true, img: DISH('margherita'), tag: 'Classic' },
      { n: 'Kafe 9 Special Pizza', d: 'Loaded vegetables, extra cheese and a pinch of herbs.', p: 349, veg: true, img: DISH('special-pizza'), tag: 'House special' },
      { n: 'Paneer Tikka Pizza', d: 'Tandoori-style paneer, onion and capsicum.', p: 319, veg: true, img: DISH('paneer-tikka-pizza') },
      { n: 'Farmhouse Pizza', d: 'Onion, capsicum, tomato, sweet corn and olives.', p: 299, veg: true, img: DISH('farmhouse-pizza') },
      { n: 'Peri Peri Chicken Pizza', d: 'Spicy chicken, onion and a peri peri drizzle.', p: 349, veg: false, img: DISH('peri-peri-chicken-pizza'), tag: 'Spicy' },
      { n: 'Alfredo White Sauce Pasta', d: 'Creamy white sauce, herbs and cheese.', p: 269, veg: true, img: DISH('alfredo-pasta') },
      { n: 'Arrabbiata Red Sauce Pasta', d: 'Tangy tomato sauce with chilli and garlic.', p: 259, veg: true, img: DISH('arrabbiata-pasta'), tag: 'Spicy' },
      { n: 'Pesto Pasta', d: 'Basil pesto, olive oil and a crack of pepper.', p: 289, veg: true, img: DISH('pesto-pasta') },
      { n: 'Cheesy Chicken Pasta', d: 'Creamy cheese sauce with chicken and herbs.', p: 299, veg: false, img: DISH('cheesy-chicken-pasta') },
      { n: 'Cheesy Macaroni', d: 'Macaroni tossed in a gooey cheese sauce.', p: 239, veg: true, img: DISH('cheesy-macaroni') }
    ]
  },
  {
    id: 'sandwiches',
    name: 'Sandwiches',
    group: 'Kitchen',
    sub: 'Grilled until golden, veg and non-veg',
    banner: 'assets/img/cat-sandwiches.jpg',
    items: [
      { n: 'Veg Grilled Sandwich', d: 'Potato, cucumber, tomato and mint chutney.', p: 149, veg: true, img: DISH('veg-grilled-sandwich') },
      { n: 'Corn & Cheese Sandwich', d: 'Sweet corn and melted cheese in toasted bread.', p: 169, veg: true, img: DISH('corn-cheese-sandwich') },
      { n: 'Paneer Bhurji Sandwich', d: 'Spiced paneer bhurji with onion and coriander.', p: 179, veg: true, img: DISH('paneer-bhurji-sandwich') },
      { n: 'Cheese Chilli Toast', d: 'Open toast with cheese, chilli flakes and herbs.', p: 159, veg: true, img: DISH('cheese-chilli-toast') },
      { n: 'Veg Club Sandwich', d: 'Three layers of veggies and cheese.', p: 199, veg: true, img: DISH('veg-club-sandwich') },
      { n: 'Mushroom Cheese Sandwich', d: 'Sautéed mushrooms and melted cheese.', p: 179, veg: true, img: DISH('mushroom-cheese-sandwich') },
      { n: 'Chicken Tikka Sandwich', d: 'Juicy chicken tikka with onion and mint mayo.', p: 209, veg: false, img: DISH('chicken-tikka-sandwich'), tag: 'Bestseller' },
      { n: 'BBQ Chicken Sandwich', d: 'Shredded chicken in smoky barbecue sauce.', p: 219, veg: false, img: DISH('bbq-chicken-sandwich') },
      { n: 'Peri Peri Chicken Sandwich', d: 'Spicy peri peri chicken with lettuce.', p: 209, veg: false, img: DISH('peri-peri-chicken-sandwich'), tag: 'Spicy' }
    ]
  },
  {
    id: 'wraps',
    name: 'Wraps',
    group: 'Kitchen',
    sub: 'Rolled tight, easy to eat',
    banner: 'assets/img/cat-wraps.jpg',
    items: [
      { n: 'Veg Wrap', d: 'Crisp veggies, cheese and tangy sauce in a soft roti.', p: 169, veg: true, img: DISH('veg-wrap') },
      { n: 'Paneer Tikka Wrap', d: 'Tandoori paneer, onion and mint mayo.', p: 199, veg: true, img: DISH('paneer-tikka-wrap'), tag: 'Bestseller' },
      { n: 'Chicken Seekh Wrap', d: 'Seekh kebab, onion and chutney.', p: 229, veg: false, img: DISH('chicken-seekh-wrap') },
      { n: 'Peri Peri Chicken Wrap', d: 'Spicy chicken, lettuce and peri peri sauce.', p: 229, veg: false, img: DISH('peri-peri-chicken-wrap'), tag: 'Spicy' }
    ]
  },
  {
    id: 'bites',
    name: 'Quick Bites',
    group: 'Kitchen',
    sub: 'Snacks for the table',
    banner: 'assets/img/cat-bites.jpg',
    items: [
      { n: 'Masala Fries', d: 'Crisp fries tossed in house masala.', p: 129, veg: true, img: DISH('masala-fries'), tag: 'Bestseller' },
      { n: 'Peri Peri Fries', d: 'Fries with a fiery peri peri dust.', p: 139, veg: true, img: DISH('peri-peri-fries'), tag: 'Spicy' },
      { n: 'Cheese Garlic Bread', d: 'Toasted garlic bread with melted cheese.', p: 149, veg: true, img: DISH('cheese-garlic-bread') },
      { n: 'Cheesy Nachos', d: 'Corn nachos with cheese sauce and salsa.', p: 179, veg: true, img: DISH('cheesy-nachos') },
      { n: 'Onion Rings', d: 'Golden-fried onion rings with a dip.', p: 129, veg: true, img: DISH('onion-rings') },
      { n: 'Veg Cutlet', d: 'Crisp potato and vegetable cutlets with chutney.', p: 149, veg: true, img: DISH('veg-cutlet') },
      { n: 'Cheese Corn Nuggets', d: 'Bite-sized corn and cheese nuggets.', p: 169, veg: true, img: DISH('cheese-corn-nuggets') },
      { n: 'Chicken Nuggets', d: 'Crunchy chicken nuggets with mayo.', p: 199, veg: false, img: DISH('chicken-nuggets') },
      { n: 'Peri Peri Chicken Wings', d: 'Hot wings tossed in peri peri butter.', p: 229, veg: false, img: DISH('peri-peri-wings'), tag: 'Spicy' }
    ]
  },
  {
    id: 'maggi',
    name: 'Maggi',
    group: 'Kitchen',
    sub: 'Two-minute noodles, done right',
    banner: 'assets/img/cat-maggi.jpg',
    items: [
      { n: 'Plain Maggi', d: 'Classic Maggi, simple and hot.', p: 79, veg: true, img: DISH('plain-maggi') },
      { n: 'Butter Maggi', d: 'Maggi tossed in melting butter.', p: 99, veg: true, img: DISH('butter-maggi') },
      { n: 'Cheese Maggi', d: 'Maggi topped with a blanket of melted cheese.', p: 129, veg: true, img: DISH('cheese-maggi'), tag: 'Bestseller' },
      { n: 'Schezwan Maggi', d: 'Fiery Schezwan sauce with onion and capsicum.', p: 119, veg: true, img: DISH('schezwan-maggi'), tag: 'Spicy' },
      { n: 'Tandoori Maggi', d: 'Maggi in a smoky tandoori masala.', p: 129, veg: true, img: DISH('tandoori-maggi') }
    ]
  },
  {
    id: 'bun',
    name: 'Bun Maska',
    group: 'Bakery',
    sub: 'Soft bun, generous butter',
    banner: 'assets/img/cat-bun.jpg',
    items: [
      { n: 'Classic Bun Maska', d: 'Soft bun, salted butter, nothing else needed.', p: 69, veg: true, img: DISH('classic-bun-maska'), tag: 'Classic' },
      { n: 'Butter Jam Bun Maska', d: 'Butter and sweet jam on a toasted bun.', p: 89, veg: true, img: DISH('butter-jam-bun-maska') },
      { n: 'Cheesy Bun Maska', d: 'Warm bun with melted cheese and butter.', p: 109, veg: true, img: DISH('cheesy-bun-maska') },
      { n: 'Chocolate Bun Maska', d: 'Bun with butter, chocolate spread and cocoa.', p: 119, veg: true, img: DISH('chocolate-bun-maska') }
    ]
  }
];

const pad = (n) => String(n).padStart(2, '0');
const rupee = (n) => '\u20B9' + n;
const slug = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- element refs ---------- */

const tabsEl = document.getElementById('tabs');
const tabInk = document.getElementById('tabInk');
const listEl = document.getElementById('menuList');
const stageEl = document.getElementById('menuStage');
const bannerImg = document.getElementById('bannerImg');
const bannerKicker = document.getElementById('bannerKicker');
const bannerTitle = document.getElementById('bannerTitle');
const bannerCount = document.getElementById('bannerCount');
const searchEl = document.getElementById('menuSearch');
const searchClear = document.getElementById('searchClear');
const modal = document.getElementById('modal');
const modalImg = document.getElementById('modalImg');
const modalCat = document.getElementById('modalCat');
const modalName = document.getElementById('modalName');
const modalDesc = document.getElementById('modalDesc');
const modalPrice = document.getElementById('modalPrice');
const modalDiet = document.getElementById('modalDiet');
const modalDietText = document.getElementById('modalDietText');

let activeCat = MENU[0].id;
let lastFocus = null;

/* ---------- tabs ---------- */

function buildTabs() {
  const frag = document.createDocumentFragment();
  MENU.forEach((cat, i) => {
    const b = document.createElement('button');
    b.className = 'tab';
    b.type = 'button';
    b.id = `tab-${cat.id}`;
    b.dataset.id = cat.id;
    b.setAttribute('role', 'tab');
    b.setAttribute('aria-controls', 'menuList');
    b.setAttribute('aria-selected', i === 0 ? 'true' : 'false');
    b.tabIndex = i === 0 ? 0 : -1;
    b.innerHTML = `${esc(cat.name)}<em>${pad(cat.items.length)}</em>`;
    frag.appendChild(b);
  });
  tabsEl.appendChild(frag);
}

function moveInk(tab) {
  if (!tab) return;
  tabInk.style.width = `${tab.offsetWidth}px`;
  tabInk.style.transform = `translateX(${tab.offsetLeft}px)`;
}

function setActiveTab(id) {
  const on = tabsEl.querySelector(`.tab[data-id="${id}"]`);
  tabsEl.querySelectorAll('.tab').forEach((tab) => {
    const isOn = tab === on;
    tab.classList.toggle('active', isOn);
    tab.setAttribute('aria-selected', isOn ? 'true' : 'false');
    tab.tabIndex = isOn ? 0 : -1;
  });
  if (on) {
    moveInk(on);
    const target = on.offsetLeft - (tabsEl.clientWidth - on.offsetWidth) / 2;
    tabsEl.scrollTo({ left: Math.max(0, target), behavior: 'smooth' });
  }
  requestAnimationFrame(() => on && moveInk(on));
}

/* ---------- dish card ---------- */

function dishMarkup(item, animIndex, cat, dataIndex = animIndex) {
  const diet = item.veg
    ? '<span class="diet veg" title="Vegetarian" aria-label="Vegetarian"></span>'
    : '<span class="diet nonveg" title="Non-vegetarian" aria-label="Non-vegetarian"></span>';
  const tag = item.tag ? `<span class="dish-tag">${esc(item.tag)}</span>` : '';
  return `
    <article class="dish tilt" style="--i:${animIndex}">
      <button class="dish-btn" type="button" data-cat="${cat.id}" data-i="${dataIndex}" aria-label="View ${esc(item.n)}, ${esc(rupee(item.p))}">
        <div class="dish-media">
          <img src="${item.img}" alt="${esc(item.n)}" loading="lazy">
          <span class="dish-diet">${diet}</span>
          <span class="dish-price">${rupee(item.p)}</span>
          ${tag}
          <span class="dish-cue" aria-hidden="true">View</span>
        </div>
        <div class="dish-body">
          <h3 class="dish-name">${esc(item.n)}</h3>
          <p class="dish-desc">${esc(item.d)}</p>
        </div>
      </button>
    </article>`;
}

/* ---------- category view ---------- */

function showCategory(id, opts = {}) {
  const index = MENU.findIndex((c) => c.id === id);
  if (index < 0) return;
  const cat = MENU[index];
  activeCat = id;

  if (searchEl.value) {
    searchEl.value = '';
    searchClear.hidden = true;
  }
  stageEl.classList.remove('is-search');
  tabsEl.classList.remove('searching');
  setActiveTab(id);

  bannerImg.src = cat.banner;
  bannerImg.alt = `${cat.name} at Kafe 9`;
  bannerImg.classList.remove('swap');
  void bannerImg.offsetWidth;
  bannerImg.classList.add('swap');

  bannerKicker.textContent = `Section ${pad(index + 1)} \u00B7 ${cat.group}`;
  bannerTitle.textContent = cat.name;
  bannerCount.textContent = `${cat.items.length} ${cat.items.length === 1 ? 'item' : 'items'} \u00B7 ${cat.sub}`;

  listEl.setAttribute('aria-labelledby', `tab-${id}`);
  listEl.innerHTML = cat.items.map((item, i) => dishMarkup(item, i, cat)).join('');
  bindTilt(listEl);

  if (opts.openDish !== undefined) openDish(cat, opts.openDish);
}

/* ---------- search ---------- */

function runSearch(q) {
  const query = q.trim().toLowerCase();
  searchClear.hidden = !query;
  if (!query) {
    showCategory(activeCat);
    return;
  }

  const hits = [];
  MENU.forEach((cat) => {
    cat.items.forEach((item, i) => {
      const hay = `${item.n} ${item.d} ${cat.name} ${item.tag || ''}`.toLowerCase();
      if (query.split(/\s+/).every((word) => hay.includes(word))) hits.push({ cat, item, i });
    });
  });

  stageEl.classList.add('is-search');
  tabsEl.classList.add('searching');
  tabsEl.querySelectorAll('.tab').forEach((tab) => {
    tab.classList.remove('active');
    tab.setAttribute('aria-selected', 'false');
    tab.tabIndex = 0;
  });

  const summary = `<p class="search-summary">${hits.length
    ? `${hits.length} ${hits.length === 1 ? 'match' : 'matches'} for <strong>\u201C${esc(q.trim())}\u201D</strong>`
    : `No dishes found for <strong>\u201C${esc(q.trim())}\u201D</strong>. Try pizza, shake, coffee or maggi.`}</p>`;

  listEl.removeAttribute('aria-labelledby');
  listEl.innerHTML = summary + hits
    .map(({ cat, item, i }, k) => dishMarkup(item, k, cat, i))
    .join('');
  bindTilt(listEl);
}

/* ---------- dish modal ---------- */

function openDish(cat, index) {
  const dish = cat.items[index];
  if (!dish) return;
  lastFocus = document.activeElement;

  modalImg.src = dish.img;
  modalImg.alt = dish.n;
  modalCat.textContent = `${cat.name} \u00B7 ${cat.group}`;
  modalName.textContent = dish.n;
  modalDesc.textContent = dish.d;
  modalPrice.textContent = rupee(dish.p);
  modalDiet.className = `diet ${dish.veg ? 'veg' : 'nonveg'}`;
  modalDietText.textContent = dish.veg ? 'Vegetarian' : 'Non-vegetarian';

  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  document.body.classList.add('modal-open');
  setTimeout(() => modal.querySelector('.modal-close').focus(), 80);
}

function closeModal() {
  if (!modal.classList.contains('open')) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden', 'true');
  document.body.classList.remove('modal-open');
  if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus();
}

modal.addEventListener('click', (e) => {
  if (e.target.closest('[data-close]')) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeModal();
});

listEl.addEventListener('click', (e) => {
  const btn = e.target.closest('.dish-btn');
  if (!btn) return;
  const cat = MENU.find((c) => c.id === btn.dataset.cat);
  if (cat) openDish(cat, Number(btn.dataset.i));
});

/* ---------- tab events ---------- */

tabsEl.addEventListener('click', (e) => {
  const tab = e.target.closest('.tab');
  if (!tab) return;
  showCategory(tab.dataset.id);
});

tabsEl.addEventListener('keydown', (e) => {
  if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
  const tabs = [...tabsEl.querySelectorAll('.tab')];
  const current = tabs.findIndex((t) => t.classList.contains('active'));
  const base = current < 0 ? 0 : current;
  const next = tabs[(base + (e.key === 'ArrowRight' ? 1 : tabs.length - 1)) % tabs.length];
  next.focus();
  showCategory(next.dataset.id);
});

window.addEventListener('resize', () => {
  const active = tabsEl.querySelector('.tab.active');
  if (active) moveInk(active);
});
if (document.fonts && document.fonts.ready) {
  document.fonts.ready.then(() => {
    const active = tabsEl.querySelector('.tab.active');
    if (active) moveInk(active);
  });
}

/* ---------- search events ---------- */

let searchTimer;
searchEl.addEventListener('input', () => {
  clearTimeout(searchTimer);
  searchTimer = setTimeout(() => runSearch(searchEl.value), 140);
});
searchClear.addEventListener('click', () => {
  searchEl.value = '';
  runSearch('');
  searchEl.focus();
});

/* ---------- bestseller cards → dish modal ---------- */

document.querySelectorAll('.best-card').forEach((card) => {
  card.addEventListener('click', (e) => {
    e.preventDefault();
    const cat = MENU.find((c) => c.id === card.dataset.cat);
    if (!cat) return;
    const idx = cat.items.findIndex((it) => slug(it.n) === card.dataset.dish);
    if (idx >= 0) openDish(cat, idx);
  });
});

/* ---------- tilt (reactive cards) ---------- */

const canHover = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

function bindTilt(root) {
  if (!canHover) return;
  root.querySelectorAll('.tilt').forEach((card) => {
    if (card.dataset.tiltBound) return;
    card.dataset.tiltBound = '1';
    card.addEventListener('pointermove', (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--ry', `${(x * 8).toFixed(2)}deg`);
      card.style.setProperty('--rx', `${(-y * 8).toFixed(2)}deg`);
      card.classList.add('tilting');
    });
    card.addEventListener('pointerleave', () => {
      card.classList.remove('tilting');
      card.style.removeProperty('--rx');
      card.style.removeProperty('--ry');
    });
  });
}
bindTilt(document);

/* ---------- reveal on scroll ---------- */

const revealEls = document.querySelectorAll('.reveal');
[document.querySelector('.best-grid'), document.querySelector('.gallery-grid')].forEach((grid) => {
  if (!grid) return;
  [...grid.children].forEach((child, i) => child.style.setProperty('--d', `${i * 100}ms`));
});

if ('IntersectionObserver' in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('in');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -6% 0px' });
  revealEls.forEach((el) => io.observe(el));
} else {
  revealEls.forEach((el) => el.classList.add('in'));
}

/* ---------- nav, progress, parallax, spotlight ---------- */

const nav = document.getElementById('nav');
const progress = document.getElementById('progress');
const heroBg = document.getElementById('heroBg');
const spotlight = document.getElementById('spotlight');
const menuSection = document.getElementById('menu');

let ticking = false;
function onScroll() {
  const y = window.scrollY || window.pageYOffset;
  nav.classList.toggle('scrolled', y > 30);
  const max = document.documentElement.scrollHeight - window.innerHeight;
  progress.style.width = (max > 0 ? Math.min(y / max, 1) * 100 : 0) + '%';
  if (heroBg && y < window.innerHeight * 1.2) {
    heroBg.style.transform = `translate3d(0, ${(y * 0.22).toFixed(1)}px, 0)`;
  }
  ticking = false;
}
window.addEventListener('scroll', () => {
  if (!ticking) {
    ticking = true;
    requestAnimationFrame(onScroll);
  }
}, { passive: true });
onScroll();

if (menuSection && spotlight && canHover) {
  menuSection.addEventListener('pointermove', (e) => {
    const r = menuSection.getBoundingClientRect();
    spotlight.style.setProperty('--mx', `${((e.clientX - r.left) / r.width) * 100}%`);
    spotlight.style.setProperty('--my', `${((e.clientY - r.top) / r.height) * 100}%`);
  });
}

/* ---------- scroll spy ---------- */

const navLinks = [...document.querySelectorAll('.nav-links a')];
const spyTargets = navLinks
  .map((a) => document.querySelector(a.getAttribute('href')))
  .filter(Boolean);

if ('IntersectionObserver' in window && spyTargets.length) {
  const spy = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.forEach((a) => a.classList.toggle('active', a.getAttribute('href') === `#${entry.target.id}`));
    });
  }, { rootMargin: '-45% 0px -50% 0px', threshold: 0 });
  spyTargets.forEach((s) => spy.observe(s));
}

/* ---------- mobile nav ---------- */

const navToggle = document.getElementById('navToggle');
const navLinksEl = document.getElementById('navLinks');

function closeNav() {
  navLinksEl.classList.remove('open');
  navToggle.setAttribute('aria-expanded', 'false');
  navToggle.setAttribute('aria-label', 'Open menu');
}
navToggle.addEventListener('click', () => {
  const open = navLinksEl.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open);
  navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
});
navLinksEl.addEventListener('click', (e) => {
  if (e.target.closest('a')) closeNav();
});
document.addEventListener('click', (e) => {
  if (!nav.contains(e.target)) closeNav();
});

/* ---------- year ---------- */

const yearEl = document.getElementById('year');
if (yearEl) yearEl.textContent = new Date().getFullYear();

/* ---------- boot ---------- */

buildTabs();
showCategory(MENU[0].id);
