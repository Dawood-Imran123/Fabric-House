'use strict';

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const icon = n => `<svg aria-hidden="true"><use href="#i-${n}"/></svg>`;
const money = n => 'Rs. ' + Number(n).toLocaleString('en-PK');
const product = id => PRODUCTS.find(p => p.id === id);
const read = (k, d) => {
  try {
    return JSON.parse(localStorage.getItem(k)) ?? d;
  } catch {
    return d;
  }
};
const write = (k, v) => {
  try {
    localStorage.setItem(k, JSON.stringify(v));
  } catch {}
};

let wishes = read('tdc-demo-wishes', []);
if (!Array.isArray(wishes)) wishes = [];
wishes = wishes.filter(id => product(id));

let cart = read('tdc-demo-cart', []);
if (!Array.isArray(cart)) cart = [];
cart = cart.filter(c => product(c.id)?.sizes.includes(c.size) && Number.isInteger(c.qty) && c.qty > 0 && c.qty <= 99);

let filter = 'All';
let hero = 0;
let fit = 0;
let panelType = '';
let selectedSize = '';
let selectedProduct = null;
let toastTimer;

function imageSet(img, key) {
  const source = IMAGES[key];
  if (!source) return;
  img.dataset.image = key;
  img.classList.remove('image-fallback');
  img.onerror = () => {
    img.onerror = null;
    img.classList.add('image-fallback');
    img.src = `assets/images/${source[1]}.svg`;
  };
  img.src = CDN + source[0];
}

function hydrate(root = document) {
  $$('img[data-image]', root).forEach(i => {
    if (!i.getAttribute('src')) imageSet(i, i.dataset.image);
  });
}

function img(key, alt, cls = '') {
  return `<img class="${cls}" data-image="${key}" alt="${alt}" loading="lazy">`;
}

function price(p) {
  return `<span class="price">${money(p.price)}${p.old ? ` <del>${money(p.old)}</del>` : ''}</span>`;
}

function card(p) {
  return `<article class="product-card"><div class="product-photo media">${img(p.image, p.name, 'product-main')}${p.alt ? img(p.alt, `${p.name} alternate view`, 'product-hover') : ''}<span class="product-badge">${p.badge}</span><button class="wish-btn ${wishes.includes(p.id) ? 'active' : ''}" data-wish="${p.id}" aria-label="Save ${p.name} to wishlist" aria-pressed="${wishes.includes(p.id)}">${icon('heart')}</button><button class="quick-add" data-quick="${p.id}">Quick add ${icon('plus')}</button></div><div class="product-info"><div><h3><button class="product-name" data-quick="${p.id}" style="border:0;background:none;padding:0;text-align:left;font:inherit">${p.name}</button></h3><p><span class="swatch" style="background:${p.swatch}"></span>${p.color}</p></div>${price(p)}</div></article>`;
}

function getSliderTrack(id = 'product-grid') {
  return document.getElementById(id);
}

function getSliderStep(track) {
  if (!track) return 0;
  const cardEl = track.querySelector('.product-card');
  if (!cardEl) return track.clientWidth * 0.9;
  const styles = getComputedStyle(track);
  const gap = parseFloat(styles.columnGap || styles.gap || 0);
  return cardEl.getBoundingClientRect().width + gap;
}

function updateSliderButtons(id = 'product-grid') {
  const track = getSliderTrack(id);
  if (!track) return;

  const canScroll = track.scrollWidth > track.clientWidth + 8;
  const atStart = track.scrollLeft <= 8;
  const atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 8;

  $$(`[data-target="${id}"]`).forEach(btn => {
    const isPrev = Number(btn.dataset.scroll) < 0;
    btn.disabled = !canScroll || (isPrev ? atStart : atEnd);
  });
}

function slideTrack(id, direction) {
  const track = getSliderTrack(id);
  if (!track) return;

  const step = getSliderStep(track);
  const approxVisible = Math.max(1, Math.round(track.clientWidth / step));
  const moveBy = step * Math.max(1, approxVisible - 1);

  track.scrollBy({
    left: moveBy * direction,
    behavior: 'smooth'
  });
}

function renderProducts() {
  const list = PRODUCTS.filter(p => filter === 'All' || p.type === filter || p.category === filter);
  const grid = $('#product-grid');
  grid.innerHTML = list.map(card).join('');
  hydrate(grid);
  grid.scrollLeft = 0;

  $$('#filters button').forEach(b => {
    b.classList.toggle('active', b.dataset.filter === filter);
    b.setAttribute('aria-pressed', String(b.dataset.filter === filter));
  });

  requestAnimationFrame(() => updateSliderButtons('product-grid'));
}

function renderBest() {
  const el = $('#best-grid');
  el.innerHTML = ['straight', 'baggy', 'shirt', 'jacket'].map(id => card(product(id))).join('');
  hydrate(el);
}

function toast(message) {
  const el = $('#toast');
  el.textContent = message;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), 2500);
}

function counts() {
  $('#wish-count').textContent = wishes.length;
  $('#bag-count').textContent = cart.reduce((n, c) => n + c.qty, 0);
  $$('[data-wish]').forEach(b => {
    const yes = wishes.includes(b.dataset.wish);
    b.classList.toggle('active', yes);
    b.setAttribute('aria-pressed', String(yes));
  });
}

function toggleWish(id) {
  if (!product(id)) return;
  const yes = wishes.includes(id);
  wishes = yes ? wishes.filter(x => x !== id) : [...wishes, id];
  write('tdc-demo-wishes', wishes);
  counts();
  toast(yes ? 'Removed from your wishlist' : 'Saved to your wishlist');
  if (panelType === 'wishlist' && $('#panel').open) renderPanel();
}

function mini(p, extra = '') {
  return `<div class="mini-item">${img(p.image, p.name)}<div><h3>${p.name}</h3><p>${p.color} · ${money(p.price)}</p>${extra}</div><button class="icon-btn" data-quick="${p.id}" aria-label="View ${p.name}">${icon('up')}</button></div>`;
}

function renderPanel() {
  const body = $('#panel-body');
  const title = $('#panel-title');

  if (panelType === 'menu') {
    title.textContent = 'Explore TDC';
    body.innerHTML = `<nav class="panel-menu"><a href="#new-in">New arrivals</a><a href="#denim">Denim</a><a href="#linen">Linen</a><a href="#essentials">Essentials</a><a href="#fit">Find your fit</a><a href="#kids">Kids</a><a href="#accessories">Accessories</a><a href="#style">The journal</a><button data-panel="wishlist">Wishlist (${wishes.length})</button><a href="https://thedenimcompany.pk/account">Account ↗</a></nav>`;
  } else if (panelType === 'search') {
    title.textContent = 'Search the collection';
    body.innerHTML = `<label for="search-input" class="eyebrow">Find your next favourite</label><input type="search" id="search-input" placeholder="Try baggy, denim, jacket…" autocomplete="off"><div id="search-results"></div>`;
    renderSearch('');
  } else if (panelType === 'wishlist') {
    title.textContent = `Wishlist (${wishes.length})`;
    body.innerHTML = wishes.length
      ? wishes.map(id => mini(product(id), `<button data-wish="${id}">Remove</button>`)).join('')
      : '<p class="empty">Your wishlist is empty. Save the pieces you love using the heart icon.</p><button class="btn-solid" data-close>Continue exploring</button>';
  } else {
    title.textContent = `Shopping bag (${cart.reduce((n, c) => n + c.qty, 0)})`;
    if (!cart.length) {
      body.innerHTML = '<p class="empty">Your bag is empty. Discover your next everyday favourite.</p><button class="btn-solid" data-close>Continue shopping</button>';
    } else {
      body.innerHTML = cart.map((c, i) => {
        const p = product(c.id);
        return `<div class="mini-item">${img(p.image, p.name)}<div><h3>${p.name}</h3><p>${c.size} / ${p.color}</p><strong>${money(p.price * c.qty)}</strong><div class="quantity"><button data-qty="${i}" data-change="-1" aria-label="Decrease quantity">−</button><span>${c.qty}</span><button data-qty="${i}" data-change="1" aria-label="Increase quantity">+</button></div></div><button data-remove="${i}" aria-label="Remove ${p.name}">${icon('close')}</button></div>`;
      }).join('') + `<div class="cart-total"><span>Subtotal</span><span>${money(cart.reduce((n, c) => n + product(c.id).price * c.qty, 0))}</span></div><p class="empty" style="padding:0 0 20px">Demo cart only. Shipping, stock and payments are not connected.</p><a class="btn-solid" href="https://thedenimcompany.pk/collections/new-arrivals">Visit live store ${icon('up')}</a>`;
    }
  }

  hydrate(body);
}

function renderSearch(q) {
  const target = $('#search-results');
  if (!target) return;

  const terms = q.trim().toLowerCase().split(/\s+/).filter(Boolean);
  const results = PRODUCTS.filter(p => terms.every(t => `${p.name} ${p.color} ${p.type} ${p.category}`.toLowerCase().includes(t)));

  target.innerHTML = `<p class="eyebrow">${q ? `${results.length} MATCHES` : 'EXPLORE THE COLLECTION'}</p>` + (results.length ? results.map(p => mini(p)).join('') : '<p class="empty">No matching products. Try another search.</p>');
  hydrate(target);
}

function openPanel(type) {
  panelType = type;
  closeMega();
  if ($('#quick').open) $('#quick').close();
  renderPanel();
  if (!$('#panel').open) $('#panel').showModal();
  if (type === 'search') $('#search-input').focus();
}

function openQuick(id) {
  const p = product(id);
  if (!p) return;

  selectedProduct = p;
  selectedSize = p.sizes.length === 1 ? p.sizes[0] : '';

  if ($('#panel').open) $('#panel').close();

  $('#quick-body').innerHTML = `<div class="quick-layout"><div class="quick-picture media">${img(p.image, p.name)}</div><div class="quick-info"><p class="eyebrow">${p.category} / ${p.color}</p><h2 id="quick-title">${p.name}</h2>${price(p)}<p>${p.description}</p><span class="eyebrow">SELECT SIZE</span><div class="sizes">${p.sizes.map(s => `<button data-size="${s}" class="${s === selectedSize ? 'active' : ''}" aria-pressed="${s === selectedSize}">${s}</button>`).join('')}</div><p class="size-error" role="status"></p><button class="btn-solid" id="add-to-bag">Add to bag ${icon('bag')}</button><a class="text-link" href="https://thedenimcompany.pk/products/${p.slug}">View original product ${icon('up')}</a></div></div>`;

  hydrate($('#quick-body'));
  if (!$('#quick').open) $('#quick').showModal();
}

function addToBag() {
  if (!selectedProduct || !selectedSize) {
    $('.size-error').textContent = 'Please select a size first.';
    return;
  }

  const item = cart.find(c => c.id === selectedProduct.id && c.size === selectedSize);
  if (item) item.qty = Math.min(99, item.qty + 1);
  else cart.push({ id: selectedProduct.id, size: selectedSize, qty: 1 });

  write('tdc-demo-cart', cart);
  counts();
  openPanel('bag');
}

function closeMega() {
  $('#mega').hidden = true;
  $('#mega-toggle').setAttribute('aria-expanded', 'false');
}

function setHero(index, animate = true) {
  hero = (index + CAMPAIGNS.length) % CAMPAIGNS.length;
  const s = CAMPAIGNS[hero];
  const heroVisual = $('.hero-visual');

  $('#hero-kicker').textContent = s.kicker;
  $('#hero-index').textContent = `0${hero + 1} / 03`;
  $('#hero-label').textContent = s.label;
  $('#hero-title').innerHTML = s.title;
  $('#hero-description').textContent = s.description;
  $('#hero-photo-caption').textContent = s.caption;
  $('#hero-link').href = s.href;
  $('#hero-link').innerHTML = s.cta + ' ' + icon('up');

  imageSet($('#hero-image'), s.image);
  heroVisual.style.setProperty('--hero-image-position', s.focus || 'center 42%');
  heroVisual.style.setProperty('--hero-image-position-mobile', s.mobileFocus || s.focus || 'center 28%');

  $$('#slide-indicators button').forEach((b, i) => {
    b.classList.toggle('active', i === hero);
    b.setAttribute('aria-pressed', String(i === hero));
  });

  if (animate && window.gsap && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    gsap.fromTo('.hero-main', { opacity: 0.25, y: 12 }, { opacity: 1, y: 0, duration: 0.45, overwrite: true });
  }
}

function setFit(index) {
  fit = index;
  const f = FITS[fit];

  $('#fit-number').textContent = `0${fit + 1} / THE FIT`;
  $('#fit-title').textContent = f.title + '.';
  $('#fit-desc').textContent = f.desc;
  $('#fit-marker').style.left = f.marker + '%';
  $('#fit-image').alt = f.title + ' denim fit';
  imageSet($('#fit-image'), f.image);

  $$('#fit-tabs button').forEach((b, i) => {
    b.classList.toggle('active', i === fit);
    b.setAttribute('aria-pressed', String(i === fit));
  });
}

$('#filters').innerHTML = ['All', 'Jeans', 'Jackets', 'Shirts', 'Accessories'].map(s => `<button data-filter="${s}">${s}</button>`).join('');
$('#fit-tabs').innerHTML = FITS.map((f, i) => `<button data-fit="${i}">${f.title}</button>`).join('');
$('#slide-indicators').innerHTML = CAMPAIGNS.map((s, i) => `<button data-slide="${i}" aria-label="Campaign ${i + 1}: ${s.kicker}"></button>`).join('');
$('#look-items').innerHTML = ['jacket', 'baggy'].map(id => {
  const p = product(id);
  return `<div class="look-item">${img(p.image, p.name)}<div><h4>${p.name}</h4><p>${money(p.price)}</p></div><button class="icon-btn" data-quick="${id}" aria-label="View ${p.name}">${icon('plus')}</button></div>`;
}).join('');

renderProducts();
renderBest();
hydrate();
setHero(0, false);
setFit(0);
counts();
$('#year').textContent = new Date().getFullYear();

$('#hero-prev').addEventListener('click', () => setHero(hero - 1));
$('#hero-next').addEventListener('click', () => setHero(hero + 1));
$('#fit-shop').addEventListener('click', () => {
  if (fit === 0 || fit === 1 || fit === 2) {
    openQuick(FITS[fit].product);
  } else {
    filter = 'Jeans';
    renderProducts();
    $('#new-in').scrollIntoView({ behavior: 'smooth' });
  }
});

$('#mega-toggle').addEventListener('click', () => {
  const open = $('#mega').hidden;
  $('#mega').hidden = !open;
  $('#mega-toggle').setAttribute('aria-expanded', String(open));
});

$('#newsletter-form').addEventListener('submit', e => {
  e.preventDefault();
  $('#newsletter-status').textContent = 'Thanks! Demo signup successful. No data was sent.';
  e.target.reset();
});

$('#panel').addEventListener('close', () => {
  if (!$('#panel').open) panelType = '';
});

$('#panel-body').addEventListener('input', e => {
  if (e.target.id === 'search-input') renderSearch(e.target.value);
});

const productGrid = $('#product-grid');
if (productGrid) {
  productGrid.addEventListener('scroll', () => updateSliderButtons('product-grid'), { passive: true });
}

for (const d of [$('#panel'), $('#quick')]) {
  d.addEventListener('click', e => {
    if (e.target === d) {
      const r = d.getBoundingClientRect();
      if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close();
    }
  });
}

document.addEventListener('click', e => {
  const b = e.target.closest('button,a');
  if (!b) {
    if (!e.target.closest('.header')) closeMega();
    return;
  }

  const d = b.dataset;

  if ('panel' in d) {
    openPanel(d.panel);
    return;
  }
  if ('close' in d) {
    $('#panel').close();
    return;
  }
  if ('quickClose' in d) {
    $('#quick').close();
    return;
  }
  if ('wish' in d) {
    toggleWish(d.wish);
    return;
  }
  if ('quick' in d) {
    openQuick(d.quick);
    return;
  }
  if ('filter' in d) {
    filter = d.filter;
    renderProducts();
    return;
  }
  if ('fit' in d) {
    setFit(+d.fit);
    return;
  }
  if ('slide' in d) {
    setHero(+d.slide);
    return;
  }
  if ('size' in d) {
    selectedSize = d.size;
    $$('.sizes button').forEach(x => {
      x.classList.toggle('active', x.dataset.size === selectedSize);
      x.setAttribute('aria-pressed', String(x.dataset.size === selectedSize));
    });
    $('.size-error').textContent = '';
    return;
  }
  if (b.id === 'add-to-bag') {
    addToBag();
    return;
  }
  if ('qty' in d || 'remove' in d) {
    const i = +(d.qty ?? d.remove);
    if (!cart[i]) return;

    if ('remove' in d) {
      cart.splice(i, 1);
    } else {
      cart[i].qty = Math.min(99, cart[i].qty + +d.change);
      if (cart[i].qty <= 0) cart.splice(i, 1);
    }

    write('tdc-demo-cart', cart);
    counts();
    renderPanel();
    return;
  }
  if ('scroll' in d) {
    slideTrack(d.target, +d.scroll);
    return;
  }
  if (b.matches('a[href^="#"]')) {
    if (d.filterLink) {
      filter = d.filterLink;
      renderProducts();
    }
    if ($('#panel').open) $('#panel').close();
    closeMega();
  } else if (!b.closest('.header')) {
    closeMega();
  }
});

document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMega();
});

window.addEventListener('resize', () => {
  if (innerWidth <= 900) closeMega();
  updateSliderButtons('product-grid');
});