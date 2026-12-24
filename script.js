/* =========================================================
   بيانات المنتجات — 60 منتج مع صور
   ========================================================= */
const PRODUCTS = [
  // ===== ساعات =====
  {id:1,  name:"ساعة ذهبية كلاسيك", cat:"ساعات", price:4500, img:"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=600&q=80", desc:"ساعة أنيقة بتصميم فاخر", badge:"الأكثر مبيعًا"},
  {id:2,  name:"ساعة رياضية أنيقة",  cat:"ساعات", price:2800, img:"https://images.unsplash.com/photo-1524805444758-089113d48a6d?w=600&q=80", desc:"مقاومة للماء بتصميم عصري"},
  {id:3,  name:"ساعة جلد بني",       cat:"ساعات", price:3200, img:"https://images.unsplash.com/photo-1547996160-81dfa63595aa?w=600&q=80", desc:"سوار جلد طبيعي فاخر"},
  {id:4,  name:"ساعة ذكية عصرية",    cat:"ساعات", price:5500, img:"https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=600&q=80", desc:"شاشة AMOLED وبطارية طويلة", badge:"جديد"},
  {id:5,  name:"ساعة مينا سوداء",    cat:"ساعات", price:3900, img:"https://images.unsplash.com/photo-1522312346375-d1a52e2b99b3?w=600&q=80", desc:"تصميم كلاسيكي أنيق"},
  {id:6,  name:"ساعة كرونوغراف",     cat:"ساعات", price:6200, img:"https://images.unsplash.com/photo-1539874754764-5a96559165b0?w=600&q=80", desc:"ثلاث عدادات بدقة عالية"},
  {id:7,  name:"ساعة نحيفة نسائية",  cat:"ساعات", price:2500, img:"https://images.unsplash.com/photo-1508057198894-247b23fe5ade?w=600&q=80", desc:"خفيفة وأنيقة على المعصم"},
  {id:8,  name:"ساعة غواص ذهبية",    cat:"ساعات", price:7800, img:"https://images.unsplash.com/photo-1526045431048-f857369baa09?w=600&q=80", desc:"مقاومة للضغط حتى 200م"},

  // ===== عطور =====
  {id:9,  name:"عطر الطاووس الملكي", cat:"عطور",  price:1200, img:"https://images.unsplash.com/photo-1541643600914-78b084683601?w=600&q=80", desc:"عطر شرقي بثبات طويل", badge:"الأكثر مبيعًا"},
  {id:10, name:"عطر ورد المساء",     cat:"عطور",  price:950,  img:"https://images.unsplash.com/photo-1592945403244-b3fbafd7f539?w=600&q=80", desc:"مزيج زهري ناعم"},
  {id:11, name:"عطر عود فاخر",       cat:"عطور",  price:1800, img:"https://images.unsplash.com/photo-1587017539504-67cfbddac569?w=600&q=80", desc:"عود أصلي برائحة غنية"},
  {id:12, name:"عطر مسك أبيض",       cat:"عطور",  price:750,  img:"https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&q=80", desc:"نقاء ونعومة تدوم"},
  {id:13, name:"عطر فانيليا دافئ",   cat:"عطور",  price:680,  img:"https://images.unsplash.com/photo-1557170334-a9632e77c6e4?w=600&q=80", desc:"حلاوة دافئة للمساء"},
  {id:14, name:"عطر حمضيات منعش",    cat:"عطور",  price:620,  img:"https://images.unsplash.com/photo-1615634260167-c8cdede054de?w=600&q=80", desc:"انتعاش صباحي رائع"},
  {id:15, name:"عطر خشبي رجالي",     cat:"عطور",  price:1100, img:"https://images.unsplash.com/photo-1523293182086-7651a899d37f?w=600&q=80", desc:"رائحة رجولية جذابة"},
  {id:16, name:"عطر زهري نسائي",     cat:"عطور",  price:890,  img:"https://images.unsplash.com/photo-1588405748880-12d1d2a59f75?w=600&q=80", desc:"أنوثة ونعومة"},

  // ===== إكسسوارات =====
  {id:17, name:"نظارة شمسية ذهبية",  cat:"إكسسوارات", price:850,  img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=600&q=80", desc:"حماية UV400 بإطار فاخر"},
  {id:18, name:"محفظة جلد طبيعي",    cat:"إكسسوارات", price:600,  img:"https://images.unsplash.com/photo-1627123424574-724758594e93?w=600&q=80", desc:"جلد أصلي بتشطيب يدوي"},
  {id:19, name:"حزام جلد فاخر",      cat:"إكسسوارات", price:450,  img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", desc:"إبزيم معدني بتصميم راقٍ"},
  {id:20, name:"نظارة قراءة أنيقة",  cat:"إكسسوارات", price:380,  img:"https://images.unsplash.com/photo-1574258495973-f010dfbb5371?w=600&q=80", desc:"عدسات مريحة وإطار خفيف"},
  {id:21, name:"ولاعة معدنية",       cat:"إكسسوارات", price:320,  img:"https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&q=80", desc:"تصميم فاخر بلمسة ذهبية"},
  {id:22, name:"قلم حبر فاخر",       cat:"إكسسوارات", price:550,  img:"https://images.unsplash.com/photo-1585336261022-680e295ce3fe?w=600&q=80", desc:"كتابة سلسة ومظهر راقٍ"},
  {id:23, name:"مفتاح سيارة جلد",    cat:"إكسسوارات", price:280,  img:"https://images.unsplash.com/photo-1582139329536-e7284fece509?w=600&q=80", desc:"حماية أنيقة للمفتاح"},
  {id:24, name:"وشاح حريري",         cat:"إكسسوارات", price:420,  img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=600&q=80", desc:"حرير ناعم بألوان راقية"},

  // ===== حقائب =====
  {id:25, name:"حقيبة يد فاخرة",     cat:"حقائب", price:2300, img:"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=600&q=80", desc:"تصميم عصري وخامات ممتازة"},
  {id:26, name:"حقيبة ظهر جلد",      cat:"حقائب", price:1400, img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", desc:"مساحة واسعة وتصميم أنيق"},
  {id:27, name:"حقيبة كروس صغيرة",   cat:"حقائب", price:950,  img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=600&q=80", desc:"عملية وأنيقة للتنقل"},
  {id:28, name:"حقيبة سفر كبيرة",    cat:"حقائب", price:3100, img:"https://images.unsplash.com/photo-1565026057447-bc90a3dceb87?w=600&q=80", desc:"عجلات صامتة وقفل آمن"},
  {id:29, name:"حقيبة لابتوب",       cat:"حقائب", price:1200, img:"https://images.unsplash.com/photo-1547949003-9792a18a2601?w=600&q=80", desc:"حماية ممتازة للجهاز"},
  {id:30, name:"حقيبة كتف كلاسيك",   cat:"حقائب", price:1750, img:"https://images.unsplash.com/photo-1590874103328-eac38a683ce7?w=600&q=80", desc:"تصميم خالد يناسب كل الإطلالات"},
  {id:31, name:"حقيبة رياضية",       cat:"حقائب", price:800,  img:"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=600&q=80", desc:"خفيفة ومتينة للتمرين"},
  {id:32, name:"حقيبة يد سهرة",      cat:"حقائب", price:2100, img:"https://images.unsplash.com/photo-1566150905458-1bf1fc113f0d?w=600&q=80", desc:"لمعة أنيقة للمناسبات"},

  // ===== مجوهرات =====
  {id:33, name:"قلادة ذهبية",        cat:"مجوهرات", price:1800, img:"https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=600&q=80", desc:"ذهب عيار 18 بقفل آمن"},
  {id:34, name:"خاتم ألماس",         cat:"مجوهرات", price:5200, img:"https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=600&q=80", desc:"ألماس طبيعي بلمعة ساحرة", badge:"حصري"},
  {id:35, name:"أسورة فضية",         cat:"مجوهرات", price:700,  img:"https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=600&q=80", desc:"فضة عيار 925"},
  {id:36, name:"أقراط لؤلؤ",         cat:"مجوهرات", price:1100, img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=600&q=80", desc:"لؤلؤ طبيعي أنيق"},
  {id:37, name:"سلسلة رقبة رقيقة",   cat:"مجوهرات", price:650,  img:"https://images.unsplash.com/photo-1611652022419-a9419f74343d?w=600&q=80", desc:"تصميم بسيط وراقٍ"},
  {id:38, name:"خاتم زواج ذهبي",     cat:"مجوهرات", price:4800, img:"https://images.unsplash.com/photo-1603561591411-07134e71a2a9?w=600&q=80", desc:"تصميم كلاسيكي خالد"},
  {id:39, name:"أسورة ذهبية",        cat:"مجوهرات", price:2600, img:"https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=600&q=80", desc:"لمعة ذهبية جذابة"},
  {id:40, name:"دبوس ربطة عنق",      cat:"مجوهرات", price:380,  img:"https://images.unsplash.com/photo-1598532163257-ae3c6b2524b6?w=600&q=80", desc:"لمسة رسمية أنيقة"},

  // ===== أحذية =====
  {id:41, name:"حذاء جلد رسمي",      cat:"أحذية", price:1900, img:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80", desc:"جلد طبيعي مريح"},
  {id:42, name:"حذاء رياضي عصري",    cat:"أحذية", price:1500, img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600&q=80", desc:"خفيف ومريح للاستخدام اليومي"},
  {id:43, name:"كعب عالي أنيق",      cat:"أحذية", price:1700, img:"https://images.unsplash.com/photo-1543163521-1bf539c55dd2?w=600&q=80", desc:"تصميم راقٍ للمناسبات"},
  {id:44, name:"حذاء لوفر",          cat:"أحذية", price:1300, img:"https://images.unsplash.com/photo-1533867617858-e7b97e060509?w=600&q=80", desc:"سهل اللبس وأنيق"},
  {id:45, name:"بوت جلد",            cat:"أحذية", price:2200, img:"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?w=600&q=80", desc:"متين ودافئ للشتاء"},
  {id:46, name:"صندل جلدي",          cat:"أحذية", price:900,  img:"https://images.unsplash.com/photo-1603487742131-4160ec999306?w=600&q=80", desc:"خفيف للصيف"},
  {id:47, name:"حذاء رسمي أسود",     cat:"أحذية", price:2100, img:"https://images.unsplash.com/photo-1614252369475-531eba835eb1?w=600&q=80", desc:"لمسة رسمية مثالية"},
  {id:48, name:"حذاء نسائي مسطح",    cat:"أحذية", price:1100, img:"https://images.unsplash.com/photo-1560769629-975ec94e6a86?w=600&q=80", desc:"مريح وخفيف"},

  // ===== عناية =====
  {id:49, name:"طقم عناية بالبشرة",  cat:"عناية", price:800,  img:"https://images.unsplash.com/photo-1556228720-195a672e8a03?w=600&q=80", desc:"خطوات كاملة لبشرة نضرة"},
  {id:50, name:"كريم مرطب فاخر",     cat:"عناية", price:450,  img:"https://images.unsplash.com/photo-1620916566398-39f1143ab7be?w=600&q=80", desc:"ترطيب عميق يدوم"},
  {id:51, name:"زيت شعر مغذي",       cat:"عناية", price:380,  img:"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=600&q=80", desc:"لمعان وقوة للشعر"},
  {id:52, name:"عطر جسم فاخر",       cat:"عناية", price:320,  img:"https://images.unsplash.com/photo-1600857062241-98e5dba7f214?w=600&q=80", desc:"رائحة منعشة تدوم"},
  {id:53, name:"طقم هدايا عناية",    cat:"عناية", price:1100, img:"https://images.unsplash.com/photo-1549465220-1a8b9238cd48?w=600&q=80", desc:"هدية مثالية لمن تحب"},
  {id:54, name:"مقشر جسم طبيعي",     cat:"عناية", price:280,  img:"https://images.unsplash.com/photo-1556228578-8c89e6adf883?w=600&q=80", desc:"نعومة طبيعية"},
  {id:55, name:"ماسك وجه فاخر",      cat:"عناية", price:350,  img:"https://images.unsplash.com/photo-1596755389378-c31d21fd1273?w=600&q=80", desc:"تنظيف عميق ونضارة"},
  {id:56, name:"زيت عطري للجسم",     cat:"عناية", price:400,  img:"https://images.unsplash.com/photo-1608571423902-eed4a5ad8108?w=600&q=80", desc:"استرخاء وتهدئة"},

  // ===== ديكور =====
  {id:57, name:"مصباح طاولة فاخر",   cat:"ديكور", price:1300, img:"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=600&q=80", desc:"إضاءة دافئة وتصميم أنيق"},
  {id:58, name:"مزهرية سيراميك",     cat:"ديكور", price:550,  img:"https://images.unsplash.com/photo-1578500494198-246f612d3b3d?w=600&q=80", desc:"لمسة فنية للمنزل"},
  {id:59, name:"ساعة حائط كلاسيك",   cat:"ديكور", price:700,  img:"https://images.unsplash.com/photo-1563861826100-9cb868fdbe1c?w=600&q=80", desc:"تصميم خالد هادئ"},
  {id:60, name:"لوحة فنية مؤطرة",    cat:"ديكور", price:900,  img:"https://images.unsplash.com/photo-1513519245088-0e12902e5a38?w=600&q=80", desc:"لمسة فنية لجدرانك"},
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

/* =========================================================
   Loader
   ========================================================= */
window.addEventListener("load", () => {
  setTimeout(() => $("#loader").classList.add("hide"), 800);
});

/* =========================================================
   Header scroll + Back to top
   ========================================================= */
const header = $("#header");
const toTop = $("#toTop");
window.addEventListener("scroll", () => {
  if(window.scrollY > 40){
    header.classList.add("scrolled");
    toTop.classList.add("show");
  } else {
    header.classList.remove("scrolled");
    toTop.classList.remove("show");
  }
});
toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"}));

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
  filtersEl.innerHTML = categories().map(c =>
    `<button class="chip ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>`
  ).join("");
}

function filtered(){
  return PRODUCTS.filter(p => {
    const okCat = activeCat === "الكل" || p.cat === activeCat;
    const okSearch = p.name.includes(searchTerm) || p.desc.includes(searchTerm);
    return okCat && okSearch;
  });
}

/* =========================================================
   عرض المنتجات — بالصور
   ========================================================= */
function renderProducts(){
  const list = filtered();
  if(!list.length){
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">لا توجد نتائج مطابقة 🔍</p>`;
    return;
  }
  grid.innerHTML = list.map(p => `
    <div class="card">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""}
      <div class="thumb">
        <img src="${p.img}" alt="${p.name}" loading="lazy">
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
  cartCount.textContent = count;
  cartTotal.textContent = cartTotalPrice().toLocaleString() + " ج.م";

  if(!cart.length){
    cartBody.innerHTML = `<p class="empty">السلة فارغة 🛒<br>ابدأ التسوق الآن</p>`;
    return;
  }

  cartBody.innerHTML = cart.map(it => {
    const p = PRODUCTS.find(x => x.id === it.id);
    if(!p) return "";
    return `
      <div class="cart-item">
        <div class="ci-thumb"><img src="${p.img}" alt="${p.name}"></div>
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
  toast.textContent = msg;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200);
}

/* =========================================================
   الأحداث
   ========================================================= */
filtersEl.addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if(!chip) return;
  activeCat = chip.dataset.cat;
  renderFilters();
  renderProducts();
});

$("#searchInput").addEventListener("input", e => {
  searchTerm = e.target.value.trim();
  renderProducts();
});

grid.addEventListener("click", e => {
  const btn = e.target.closest(".add");
  if(!btn) return;
  addToCart(Number(btn.dataset.id));
  btn.textContent = "✓ تمت";
  btn.classList.add("added");
  setTimeout(() => {
    btn.textContent = "أضف للسلة";
    btn.classList.remove("added");
  }, 1200);
});

cartBody.addEventListener("click", e => {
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
$("#openCart").addEventListener("click", () => {
  drawer.classList.add("open");
  overlay.classList.add("open");
});
$("#closeCart").addEventListener("click", closeCart);
overlay.addEventListener("click", closeCart);
function closeCart(){
  drawer.classList.remove("open");
  overlay.classList.remove("open");
}

$("#checkoutBtn").addEventListener("click", () => {
  if(!cart.length){
    showToast("⚠️ السلة فارغة");
    return;
  }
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
renderCart();
