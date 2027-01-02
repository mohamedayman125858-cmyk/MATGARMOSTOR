/* =========================================================
   بيانات المنتجات — آيفونات بكل أنواعها وإصداراتها
   (صور من GSMArena + آلية fallback)
   ========================================================= */
const GSMArena = (model) => `https://fdn2.gsmarena.com/vv/bigpic/${model}.jpg`;

const IMG_IP16_DESERT = GSMArena("apple-iphone-16-pro-max");
const IMG_IP15_NATURAL = GSMArena("apple-iphone-15-pro-max");
const IMG_IP14_PURPLE  = GSMArena("apple-iphone-14-pro-max");
const IMG_IP13_SIERRA  = GSMArena("apple-iphone-13-pro-max");

const FALLBACK_IMG = "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-16-pro-max.jpg";

const WHATSAPP_PHONE = "201144082016";

const PRODUCTS = [
  // ===== سلسلة iPhone 16 =====
  {id:1,  name:"iPhone 16 Pro Max 1TB",   cat:"iPhone 16", price:85000, img:IMG_IP16_DESERT, desc:"تيتانيوم صحراوي - شريحة A18 Pro - كاميرا 48MP", badge:"الأكثر مبيعًا"},
  {id:2,  name:"iPhone 16 Pro Max 512GB", cat:"iPhone 16", price:76000, img:GSMArena("apple-iphone-16-pro-max"), desc:"تيتانيوم أسود - شاشة 6.9 بوصة ProMotion", badge:"جديد"},
  {id:3,  name:"iPhone 16 Pro Max 256GB", cat:"iPhone 16", price:69000, img:GSMArena("apple-iphone-16-pro-max"), desc:"تيتانيوم طبيعي - زر تحكم الكاميرا الجديد"},
  {id:4,  name:"iPhone 16 Pro 512GB",     cat:"iPhone 16", price:66000, img:GSMArena("apple-iphone-16-pro"), desc:"تيتانيوم أبيض - أداء فائق وتصوير 4K 120fps"},
  {id:5,  name:"iPhone 16 Pro 256GB",     cat:"iPhone 16", price:59500, img:GSMArena("apple-iphone-16-pro"), desc:"تيتانيوم أسود - شاشة 6.3 بوصة Super Retina"},
  {id:6,  name:"iPhone 16 Pro 128GB",     cat:"iPhone 16", price:54000, img:GSMArena("apple-iphone-16-pro"), desc:"تيتانيوم طبيعي - بطارية تدوم طوال اليوم"},
  {id:7,  name:"iPhone 16 Plus 256GB",    cat:"iPhone 16", price:51000, img:GSMArena("apple-iphone-16-plus"), desc:"أزرق بحري - شاشة 6.7 بوصة - شريحة A18"},
  {id:8,  name:"iPhone 16 Plus 128GB",    cat:"iPhone 16", price:46500, img:GSMArena("apple-iphone-16-plus"), desc:"وردي - تصميم أنيق وأداء سريع"},
  {id:9,  name:"iPhone 16 256GB",         cat:"iPhone 16", price:45500, img:GSMArena("apple-iphone-16"), desc:"أخضر زمردي - زر الإجراءات الذكي"},
  {id:10, name:"iPhone 16 128GB",         cat:"iPhone 16", price:41000, img:GSMArena("apple-iphone-16"), desc:"أسود - دعم Apple Intelligence"},

  // ===== سلسلة iPhone 15 =====
  {id:11, name:"iPhone 15 Pro Max 512GB", cat:"iPhone 15", price:64000, img:IMG_IP15_NATURAL, desc:"تيتانيوم طبيعي - تقريب بصري 5x", badge:"الأكثر مبيعًا"},
  {id:12, name:"iPhone 15 Pro Max 256GB", cat:"iPhone 15", price:58000, img:GSMArena("apple-iphone-15-pro-max"), desc:"تيتانيوم أزرق - شريحة A17 Pro - منفذ USB-C"},
  {id:13, name:"iPhone 15 Pro 256GB",     cat:"iPhone 15", price:51000, img:GSMArena("apple-iphone-15-pro"), desc:"تيتانيوم أسود - إطار خفيف وفائق المتانة"},
  {id:14, name:"iPhone 15 Pro 128GB",     cat:"iPhone 15", price:46500, img:GSMArena("apple-iphone-15-pro"), desc:"تيتانيوم أبيض - شاشة 120Hz ProMotion"},
  {id:15, name:"iPhone 15 Plus 256GB",    cat:"iPhone 15", price:44000, img:GSMArena("apple-iphone-15-plus"), desc:"وردي - Dynamic Island - كاميرا 48MP"},
  {id:16, name:"iPhone 15 Plus 128GB",    cat:"iPhone 15", price:39500, img:GSMArena("apple-iphone-15-plus"), desc:"أصفر فاتح - بطارية عملاقة وشاشة كبيرة"},
  {id:17, name:"iPhone 15 256GB",         cat:"iPhone 15", price:38500, img:GSMArena("apple-iphone-15"), desc:"أزرق - زجاج خلفي مصقول بالألوان"},
  {id:18, name:"iPhone 15 128GB",         cat:"iPhone 15", price:34500, img:GSMArena("apple-iphone-15"), desc:"أسود - شريحة A16 Bionic القوية"},

  // ===== سلسلة iPhone 14 =====
  {id:19, name:"iPhone 14 Pro Max 256GB", cat:"iPhone 14", price:48000, img:IMG_IP14_PURPLE, desc:"بنفسجي عميق - شاشة Always-On", badge:"عرض خاص"},
  {id:20, name:"iPhone 14 Pro Max 128GB", cat:"iPhone 14", price:44000, img:GSMArena("apple-iphone-14-pro-max"), desc:"ذهبي - كاميرا 48MP وتصوير سينمائي"},
  {id:21, name:"iPhone 14 Pro 256GB",     cat:"iPhone 14", price:42000, img:GSMArena("apple-iphone-14-pro"), desc:"أسود فلكي - Dynamic Island"},
  {id:22, name:"iPhone 14 Pro 128GB",     cat:"iPhone 14", price:38500, img:GSMArena("apple-iphone-14-pro"), desc:"فضي - شاشة Super Retina XDR"},
  {id:23, name:"iPhone 14 Plus 128GB",    cat:"iPhone 14", price:32500, img:GSMArena("apple-iphone-14-plus"), desc:"أزرق - بطارية هي الأفضل في فئتها"},
  {id:24, name:"iPhone 14 256GB",         cat:"iPhone 14", price:31000, img:GSMArena("apple-iphone-14"), desc:"أرجواني - ميزة اكتشاف الحوادث"},
  {id:25, name:"iPhone 14 128GB",         cat:"iPhone 14", price:28000, img:GSMArena("apple-iphone-14"), desc:"أبيض ستارلايت - أداء ثابت وكاميرا رائعة"},

  // ===== سلسلة iPhone 13 =====
  {id:26, name:"iPhone 13 Pro Max 256GB", cat:"iPhone 13", price:37500, img:IMG_IP13_SIERRA, desc:"أزرق سييرا - شاشة 120Hz وبطارية ممتازة", badge:"الأكثر طلبًا"},
  {id:27, name:"iPhone 13 Pro Max 128GB", cat:"iPhone 13", price:34000, img:GSMArena("apple-iphone-13-pro-max"), desc:"جرافيت - ثلاث كاميرات احترافية"},
  {id:28, name:"iPhone 13 Pro 256GB",     cat:"iPhone 13", price:32500, img:GSMArena("apple-iphone-13-pro"), desc:"أخضر ألبيني - تصوير ماكرو فائق الدقة"},
  {id:29, name:"iPhone 13 Pro 128GB",     cat:"iPhone 13", price:29500, img:GSMArena("apple-iphone-13-pro"), desc:"ذهبي - شريحة A15 Bionic بخمس أنوية رسومية"},
  {id:30, name:"iPhone 13 256GB",         cat:"iPhone 13", price:26500, img:GSMArena("apple-iphone-13"), desc:"ميدنايت - تصميم مدمج وكاميرا مزدوجة قطرية"},
  {id:31, name:"iPhone 13 128GB",         cat:"iPhone 13", price:23500, img:GSMArena("apple-iphone-13"), desc:"وردي - شاشة OLED ساطعة وبطارية محسنة"},
  {id:32, name:"iPhone 13 mini 128GB",    cat:"iPhone 13", price:21500, img:GSMArena("apple-iphone-13-mini"), desc:"أزرق - حجم صغير عملي بأداء فلاجشيب"},

  // ===== سلسلة iPhone 12 =====
  {id:33, name:"iPhone 12 Pro Max 256GB", cat:"iPhone 12", price:27500, img:GSMArena("apple-iphone-12-pro-max"), desc:"أزرق باسيفيك - حساس LiDAR وتصميم مسطح"},
  {id:34, name:"iPhone 12 Pro 128GB",     cat:"iPhone 12", price:23000, img:GSMArena("apple-iphone-12-pro"), desc:"جرافيت - دعم 5G وشحن MagSafe"},
  {id:35, name:"iPhone 12 128GB",         cat:"iPhone 12", price:18500, img:GSMArena("apple-iphone-12"), desc:"أسود - شاشة Ceramic Shield متينة"},
  {id:36, name:"iPhone 12 64GB",          cat:"iPhone 12", price:16500, img:GSMArena("apple-iphone-12"), desc:"أبيض - شريحة A14 Bionic"},
  {id:37, name:"iPhone 12 mini 128GB",    cat:"iPhone 12", price:15500, img:GSMArena("apple-iphone-12-mini"), desc:"أخضر - خفيف الوزن وسهل الاستخدام بيد واحدة"},

  // ===== سلسلة iPhone 11 =====
  {id:38, name:"iPhone 11 Pro Max 256GB", cat:"iPhone 11", price:20500, img:GSMArena("apple-iphone-11-pro-max"), desc:"أخضر داكن - بطارية ممتازة وثلاث كاميرات"},
  {id:39, name:"iPhone 11 Pro 64GB",      cat:"iPhone 11", price:17000, img:GSMArena("apple-iphone-11-pro"), desc:"رمادي فلكي - شاشة Super Retina XDR"},
  {id:40, name:"iPhone 11 128GB",         cat:"iPhone 11", price:14500, img:GSMArena("apple-iphone-11"), desc:"أبيض - أفضل قيمة مقابل سعر", badge:"اقتصادي"},
  {id:41, name:"iPhone 11 64GB",          cat:"iPhone 11", price:12800, img:GSMArena("apple-iphone-11"), desc:"أسود - كاميرا بزاوية فائقة الاتساع"},

  // ===== إصدارات SE & X =====
  {id:42, name:"iPhone SE (3rd Gen) 128GB", cat:"SE & X", price:15000, img:GSMArena("apple-iphone-se-3-2022"), desc:"ميدنايت - شريحة A15 Bionic وبصمة Touch ID"},
  {id:43, name:"iPhone XS Max 256GB",       cat:"SE & X", price:13500, img:GSMArena("apple-iphone-xs-max"), desc:"ذهبي - شاشة OLED كبيرة 6.5 بوصة"},
  {id:44, name:"iPhone XS 64GB",            cat:"SE & X", price:10800, img:GSMArena("apple-iphone-xs"), desc:"فضي - إطار ستانلس ستيل أنيق"},
  {id:45, name:"iPhone XR 128GB",           cat:"SE & X", price:10200, img:GSMArena("apple-iphone-xr"), desc:"أزرق - بطارية ممتازة وشاشة Liquid Retina"},
  {id:46, name:"iPhone X 64GB",             cat:"SE & X", price:9500,  img:GSMArena("apple-iphone-x"), desc:"رمادي فلكي - بداية جيل Face ID الكلاسيكي"}
];

/* =========================================================
   الحالة
   ========================================================= */
let cart = JSON.parse(localStorage.getItem("peacock_cart_v2") || "[]");
let activeCat = "الكل";
let searchTerm = "";

const $ = s => document.querySelector(s);
const grid = $("#grid");
const filtersEl = $("#filters");
const cartBody = $("#cartBody");
const cartCount = $("#cartCount");
const cartTotal = $("#cartTotal");
const toast = $("#toast");
const detailEl = $("#productDetail");

/* =========================================================
   Loader — Cinematic Intro (60fps)
   ========================================================= */
(function initCinematicIntro() {
  const loader = $("#loader");
  const canvas = $("#fxCanvas");
  if (!loader || !canvas) return;
  const ctx = canvas.getContext("2d");

  let audioCtx = null;
  let soundEnabled = false;
  let rafId = null;
  let warpSpeed = 2;
  let w = 0, h = 0;

  const soundBtn = $("#soundBtn");
  const introCore = $("#introCore");
  const counter = $("#counter");
  const statusText = $("#statusText");
  const barFill = $("#barFill");
  const shockwave = $("#shockwave");
  const nameWrap = $("#nameWrap");
  const nameText = $("#nameText");
  const huds = document.querySelectorAll("#loader .hud-corner");

  function initAudio() {
    if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
    if (audioCtx.state === "suspended") audioCtx.resume();
  }

  soundBtn?.addEventListener("click", (e) => {
    e.stopPropagation();
    initAudio();
    soundEnabled = !soundEnabled;
    soundBtn.textContent = soundEnabled ? "Sound: On" : "Sound: Off";
  });

  function playTick(freq) {
    if (!soundEnabled || !audioCtx) return;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
    gain.gain.setValueAtTime(0.025, audioCtx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.04);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start();
    osc.stop(audioCtx.currentTime + 0.04);
  }

  function playBassDrop() {
    if (!soundEnabled || !audioCtx) return;
    const now = audioCtx.currentTime;
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.frequency.setValueAtTime(135, now);
    osc.frequency.exponentialRampToValueAtTime(34, now + 0.7);
    gain.gain.setValueAtTime(0.35, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(now);
    osc.stop(now + 0.9);
  }

  const stars = [];
  const sparks = [];

  function resize() {
    w = canvas.width = window.innerWidth;
    h = canvas.height = window.innerHeight;
  }
  window.addEventListener("resize", resize);
  resize();

  for (let i = 0; i < 65; i++) {
    stars.push({
      x: (Math.random() - 0.5) * w * 2,
      y: (Math.random() - 0.5) * h * 2,
      z: Math.random() * w
    });
  }

  function spawnBurst() {
    const colors = ["#00f2ff", "#ff007f", "#7000ff", "#00ff88"];
    for (let i = 0; i < 45; i++) {
      const a = Math.random() * Math.PI * 2;
      const s = Math.random() * 9 + 2.5;
      sparks.push({
        x: w / 2,
        y: h / 2,
        vx: Math.cos(a) * s,
        vy: Math.sin(a) * s,
        life: 1,
        color: colors[i % colors.length]
      });
    }
  }

  function loop() {
    ctx.clearRect(0, 0, w, h);
    const cx = w / 2, cy = h / 2;

    ctx.fillStyle = "rgba(180, 240, 255, 0.75)";
    for (let i = 0; i < stars.length; i++) {
      const st = stars[i];
      st.z -= warpSpeed;
      if (st.z <= 1) {
        st.x = (Math.random() - 0.5) * w * 2;
        st.y = (Math.random() - 0.5) * h * 2;
        st.z = w;
      }
      const k = 128 / st.z;
      const px = st.x * k + cx;
      const py = st.y * k + cy;
      if (px >= 0 && px <= w && py >= 0 && py <= h) {
        const size = Math.min(2.6, (1 - st.z / w) * 2.8);
        ctx.fillRect(px, py, size, size);
      }
    }

    for (let i = sparks.length - 1; i >= 0; i--) {
      const sp = sparks[i];
      sp.x += sp.vx;
      sp.y += sp.vy;
      sp.vx *= 0.95;
      sp.vy *= 0.95;
      sp.life -= 0.024;
      if (sp.life <= 0) {
        sparks.splice(i, 1);
        continue;
      }
      ctx.globalAlpha = sp.life;
      ctx.fillStyle = sp.color;
      ctx.fillRect(sp.x, sp.y, 3, 3);
    }
    ctx.globalAlpha = 1;

    rafId = requestAnimationFrame(loop);
  }
  loop();

  function scrambleName() {
    const finalWord = "El Tawous ";
    const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";
    let it = 0;
    const iv = setInterval(() => {
      nameText.textContent = finalWord
        .split("")
        .map((c, i) => (i < it ? finalWord[i] : chars[Math.floor(Math.random() * chars.length)]))
        .join("");
      if (it >= finalWord.length) clearInterval(iv);
      it += 0.45;
    }, 40);
  }

  function startSequence() {
    huds.forEach(el => el.classList.add("show"));
    warpSpeed = 3.5;
    let progress = 0;
    introCore?.classList.add("active");

    const timer = setInterval(() => {
      progress += 4;
      if (progress > 40 && progress < 80) {
        statusText.textContent = "ALIGNING CORE";
        warpSpeed = 11;
      } else if (progress >= 80 && progress < 100) {
        statusText.textContent = "WARP ENGAGED";
        warpSpeed = 24;
      }
      if (progress >= 100) {
        clearInterval(timer);
        statusText.textContent = "ACCESS GRANTED";
        counter.textContent = "100%";
        barFill.style.width = "100%";
        setTimeout(launchHero, 280);
        return;
      }
      counter.textContent = String(progress).padStart(2, "0") + "%";
      barFill.style.width = progress + "%";
      playTick(400 + progress * 4);
    }, 45);
  }

  function launchHero() {
    introCore?.classList.remove("active");
    warpSpeed = 32;

    setTimeout(() => {
      playBassDrop();
      spawnBurst();
      shockwave?.classList.add("boom");
      nameWrap?.classList.add("show");
      scrambleName();
      setTimeout(() => { warpSpeed = 1.6; }, 800);
    }, 180);

    setTimeout(() => {
      loader.classList.add("hide");
      setTimeout(() => {
        if (rafId) cancelAnimationFrame(rafId);
      }, 750);
    }, 3300);
  }

  window.addEventListener("load", () => {
    setTimeout(startSequence, 150);
  });
})();

/* =========================================================
   Header scroll + Back to top
   ========================================================= */
const header = $("#header");
const toTop = $("#toTop");
window.addEventListener("scroll", () => {
  if(window.scrollY > 40){
    header?.classList.add("scrolled");
    toTop?.classList.add("show");
  } else {
    header?.classList.remove("scrolled");
    toTop?.classList.remove("show");
  }
});
toTop?.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

/* =========================================================
   Reveal on scroll
   ========================================================= */
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting){
      entry.target.classList.add("reveal");
      observer.unobserve(entry.target);
    }
  });
}, {threshold:0.1});

/* =========================================================
   الفلترة والبحث
   ========================================================= */
function categories(){
  return ["الكل", ...new Set(PRODUCTS.map(p => p.cat))];
}

function renderFilters(){
  if(!filtersEl) return;
  filtersEl.innerHTML = categories().map(c =>
    `<button class="chip ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>`
  ).join("");
}

function filtered(){
  return PRODUCTS.filter(p => {
    const okCat = activeCat === "الكل" || p.cat === activeCat;
    const okSearch = p.name.toLowerCase().includes(searchTerm.toLowerCase()) || p.desc.toLowerCase().includes(searchTerm.toLowerCase());
    return okCat && okSearch;
  });
}

/* =========================================================
   عرض المنتجات — بالصور (مع fallback)
   ========================================================= */
function renderProducts(){
  if(!grid) return;
  const list = filtered();
  if(!list.length){
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">لا توجد نتائج مطابقة 🔍</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="card" data-id="${p.id}" style="cursor:pointer">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <div class="thumb">
        <img src="${p.img}" alt="${p.name}" loading="lazy"
             onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
      </div>
      <div class="card-body">
        <span class="cat">${p.cat}</span>
        <h3>${p.name}</h3>
        <p class="desc">${p.desc}</p>
        <div class="price-row">
          <span class="price">${p.price.toLocaleString()} ج.م</span>
          <button class="add" data-id="${p.id}">أضف للسلة</button>
        </div>
      </div>
    </div>
  `).join("");

  grid.querySelectorAll(".card").forEach(card => observer.observe(card));
}

/* =========================================================
   صفحة تفاصيل المنتج (product.html)
   ========================================================= */
function renderProductDetail(){
  if(!detailEl) return;
  const id = Number(new URLSearchParams(location.search).get("id"));
  const p = PRODUCTS.find(x => x.id === id) || PRODUCTS[0];
  if(!p){
    detailEl.innerHTML = `<p class="empty">المنتج غير موجود.</p>`;
    return;
  }

  document.title = `${p.name} — El TAWOUS`;
  const waText = encodeURIComponent(`مرحبا، أرغب في طلب: ${p.name} (${p.price.toLocaleString()} ج.م)`);

  detailEl.innerHTML = `
    <div class="detail-img">
      <img src="${p.img}" alt="${p.name}" onerror="this.onerror=null;this.src='${FALLBACK_IMG}'">
    </div>
    <div>
      <div class="detail-cat">${p.cat}</div>
      <h1 class="detail-title">${p.name}</h1>
      <div class="detail-price">${p.price.toLocaleString()} ج.م</div>
      <p class="detail-desc">${p.desc}</p>
      <div class="detail-actions">
        <button class="btn-primary" id="detailAddBtn" type="button">🛒 أضف إلى السلة</button>
        <a class="btn-wa" target="_blank" rel="noopener noreferrer" href="https://wa.me/${WHATSAPP_PHONE}?text=${waText}">💬 اطلب عبر واتساب</a>
      </div>
    </div>
  `;

  $("#detailAddBtn")?.addEventListener("click", (e) => {
    const btn = e.currentTarget;
    addToCart(p.id);
    btn.textContent = "✓ تمت الإضافة";
    setTimeout(() => { btn.textContent = "🛒 أضف إلى السلة"; }, 1200);
  });
}

/* =========================================================
   السلة
   ========================================================= */
function saveCart(){
  localStorage.setItem("peacock_cart_v2", JSON.stringify(cart));
}

function addToCart(id){
  const p = PRODUCTS.find(x => x.id === id);
  if(!p) return;
  const item = cart.find(x => x.id === id);
  if(item) item.qty++;
  else cart.push({id, qty:1});
  saveCart();
  renderCart();
  showToast(`✅ تمت إضافة "${p.name}"`);
}

function changeQty(id, delta){
  const item = cart.find(x => x.id === id);
  if(!item) return;
  item.qty += delta;
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id);
  saveCart();
  renderCart();
}

function removeItem(id){
  cart = cart.filter(x => x.id !== id);
  saveCart();
  renderCart();
}

function cartTotalPrice(){
  return cart.reduce((sum, it) => {
    const p = PRODUCTS.find(x => x.id === it.id);
    return sum + (p ? p.price * it.qty : 0);
  }, 0);
}

function renderCart(){
  const count = cart.reduce((s, it) => s + it.qty, 0);
  if(cartCount) cartCount.textContent = count;
  if(cartTotal) cartTotal.textContent = cartTotalPrice().toLocaleString() + " ج.م";
  if(!cartBody) return;

  if(!cart.length){
    cartBody.innerHTML = `<p class="empty">السلة فارغة 🛒<br>ابدأ التسوق الآن</p>`;
    return;
  }

  cartBody.innerHTML = cart.map(it => {
    const p = PRODUCTS.find(x => x.id === it.id);
    if(!p) return "";
    return `
      <div class="cart-item">
        <div class="ci-thumb"><img src="${p.img}" alt="${p.name}"
             onerror="this.onerror=null;this.src='${FALLBACK_IMG}'"></div>
        <div class="ci-info">
          <h4>${p.name}</h4>
          <span>${(p.price * it.qty).toLocaleString()} ج.م</span>
        </div>
        <div class="qty">
          <button data-qty="${p.id}" data-delta="-1">−</button>
          <span>${it.qty}</span>
          <button data-qty="${p.id}" data-delta="1">+</button>
        </div>
        <button class="remove" data-remove="${p.id}">🗑</button>
      </div>
    `;
  }).join("");
}

/* =========================================================
   Toast
   ========================================================= */
let toastTimer;
function showToast(msg){
  if(!toast) return;
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* =========================================================
   الأحداث
   ========================================================= */
filtersEl?.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if(!chip) return;
  activeCat = chip.dataset.cat;
  renderFilters();
  renderProducts();
});

$("#searchInput")?.addEventListener("input", e => {
  searchTerm = e.target.value.trim();
  renderProducts();
});

grid?.addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if(btn){
    addToCart(Number(btn.dataset.id));
    btn.textContent = "✓ تمت";
    btn.classList.add("added");
    setTimeout(() => {
      btn.textContent = "أضف للسلة";
      btn.classList.remove("added");
    }, 1200);
    return;
  }

  const card = e.target.closest(".card[data-id]");
  if(card){
    location.href = `product.html?id=${encodeURIComponent(card.dataset.id)}`;
  }
});

cartBody?.addEventListener("click", e => {
  const q = e.target.closest("[data-qty]");
  if(q){
    changeQty(Number(q.dataset.qty), Number(q.dataset.delta));
    return;
  }
  const r = e.target.closest("[data-remove]");
  if(r) removeItem(Number(r.dataset.remove));
});

const overlay = $("#overlay");
const drawer = $("#drawer");
$("#openCart")?.addEventListener("click", () => {
  drawer?.classList.add("open");
  overlay?.classList.add("open");
});
$("#closeCart")?.addEventListener("click", closeCart);
overlay?.addEventListener("click", closeCart);
function closeCart(){
  drawer?.classList.remove("open");
  overlay?.classList.remove("open");
}

function buildWhatsAppOrderMessage(){
  const lines = [
    "مرحبا، أرغب في إتمام طلب شراء من متجر الطاووس:",
    ""
  ];
  cart.forEach((it, idx) => {
    const p = PRODUCTS.find(x => x.id === it.id);
    if(!p) return;
    lines.push(`${idx + 1}. ${p.name} × ${it.qty} = ${(p.price * it.qty).toLocaleString()} ج.م`);
  });
  lines.push("", `الإجمالي الكلي: ${cartTotalPrice().toLocaleString()} ج.م`);
  return lines.join("\n");
}

$("#checkoutBtn")?.addEventListener("click", () => {
  if(!cart.length){
    showToast("⚠️ السلة فارغة");
    return;
  }
  const waUrl = `https://wa.me/${WHATSAPP_PHONE}?text=${encodeURIComponent(buildWhatsAppOrderMessage())}`;
  window.open(waUrl, "_blank", "noopener,noreferrer");
  showToast("🎉 تم تأكيد طلبك! شكرًا لتسوقك من الطاووس");
  cart = [];
  saveCart();
  renderCart();
  closeCart();
});

/* =========================================================
   التشغيل
   ========================================================= */
renderFilters();
renderProducts();
renderProductDetail();
renderCart();
