/* =========================================================
   1) بيانات المنتجات (60 منتج)
   ========================================================= */
const PRODUCTS = [ // مصفوفة كل المنتجات
  // ===== ساعات =====
  {id:1,  name:"ساعة ذهبية كلاسيك", cat:"ساعات", price:4500, emoji:"⌚", desc:"ساعة أنيقة بتصميم فاخر", badge:"الأكثر مبيعًا"}, // منتج 1
  {id:2,  name:"ساعة رياضية أنيقة",  cat:"ساعات", price:2800, emoji:"⏱️", desc:"مقاومة للماء بتصميم عصري"},                    // منتج 2
  {id:3,  name:"ساعة جلد بني",       cat:"ساعات", price:3200, emoji:"⌚", desc:"سوار جلد طبيعي فاخر"},                          // منتج 3
  {id:4,  name:"ساعة ذكية عصرية",    cat:"ساعات", price:5500, emoji:"⌚", desc:"شاشة AMOLED وبطارية طويلة", badge:"جديد"},      // منتج 4
  {id:5,  name:"ساعة مينا سوداء",    cat:"ساعات", price:3900, emoji:"⌚", desc:"تصميم كلاسيكي أنيق"},                          // منتج 5
  {id:6,  name:"ساعة كرونوغراف",     cat:"ساعات", price:6200, emoji:"⏱️", desc:"ثلاث عدادات بدقة عالية"},                       // منتج 6
  {id:7,  name:"ساعة نحيفة نسائية",  cat:"ساعات", price:2500, emoji:"⌚", desc:"خفيفة وأنيقة على المعصم"},                      // منتج 7
  {id:8,  name:"ساعة غواص ذهبية",    cat:"ساعات", price:7800, emoji:"⌚", desc:"مقاومة للضغط حتى 200م"},                        // منتج 8

  // ===== عطور =====
  {id:9,  name:"عطر الطاووس الملكي", cat:"عطور",  price:1200, emoji:"🧴", desc:"عطر شرقي بثبات طويل", badge:"الأكثر مبيعًا"},   // منتج 9
  {id:10, name:"عطر ورد المساء",     cat:"عطور",  price:950,  emoji:"🌹", desc:"مزيج زهري ناعم"},                               // منتج 10
  {id:11, name:"عطر عود فاخر",       cat:"عطور",  price:1800, emoji:"🪵", desc:"عود أصلي برائحة غنية"},                         // منتج 11
  {id:12, name:"عطر مسك أبيض",       cat:"عطور",  price:750,  emoji:"🤍", desc:"نقاء ونعومة تدوم"},                             // منتج 12
  {id:13, name:"عطر فانيليا دافئ",   cat:"عطور",  price:680,  emoji:"🍦", desc:"حلاوة دافئة للمساء"},                           // منتج 13
  {id:14, name:"عطر حمضيات منعش",    cat:"عطور",  price:620,  emoji:"🍋", desc:"انتعاش صباحي رائع"},                            // منتج 14
  {id:15, name:"عطر خشبي رجالي",     cat:"عطور",  price:1100, emoji:"🌲", desc:"رائحة رجولية جذابة"},                           // منتج 15
  {id:16, name:"عطر زهري نسائي",     cat:"عطور",  price:890,  emoji:"🌸", desc:"أنوثة ونعومة"},                                 // منتج 16

  // ===== إكسسوارات =====
  {id:17, name:"نظارة شمسية ذهبية",  cat:"إكسسوارات", price:850,  emoji:"🕶️", desc:"حماية UV400 بإطار فاخر"},                   // منتج 17
  {id:18, name:"محفظة جلد طبيعي",    cat:"إكسسوارات", price:600,  emoji:"👛", desc:"جلد أصلي بتشطيب يدوي"},                      // منتج 18
  {id:19, name:"حزام جلد فاخر",      cat:"إكسسوارات", price:450,  emoji:"🪢", desc:"إبزيم معدني بتصميم راقٍ"},                   // منتج 19
  {id:20, name:"نظارة قراءة أنيقة",  cat:"إكسسوارات", price:380,  emoji:"👓", desc:"عدسات مريحة وإطار خفيف"},                    // منتج 20
  {id:21, name:"ولاعة معدنية",       cat:"إكسسوارات", price:320,  emoji:"🔥", desc:"تصميم فاخر بلمسة ذهبية"},                    // منتج 21
  {id:22, name:"قلم حبر فاخر",       cat:"إكسسوارات", price:550,  emoji:"🖊️", desc:"كتابة سلسة ومظهر راقٍ"},                     // منتج 22
  {id:23, name:"مفتاح سيارة جلد",    cat:"إكسسوارات", price:280,  emoji:"🔑", desc:"حماية أنيقة للمفتاح"},                       // منتج 23
  {id:24, name:"وشاح حريري",         cat:"إكسسوارات", price:420,  emoji:"🧣", desc:"حرير ناعم بألوان راقية"},                     // منتج 24

  // ===== حقائب =====
  {id:25, name:"حقيبة يد فاخرة",     cat:"حقائب", price:2300, emoji:"👜", desc:"تصميم عصري وخامات ممتازة"},                     // منتج 25
  {id:26, name:"حقيبة ظهر جلد",      cat:"حقائب", price:1400, emoji:"🎒", desc:"مساحة واسعة وتصميم أنيق"},                       // منتج 26
  {id:27, name:"حقيبة كروس صغيرة",   cat:"حقائب", price:950,  emoji:"👝", desc:"عملية وأنيقة للتنقل"},                           // منتج 27
  {id:28, name:"حقيبة سفر كبيرة",    cat:"حقائب", price:3100, emoji:"🧳", desc:"عجلات صامتة وقفل آمن"},                          // منتج 28
  {id:29, name:"حقيبة لابتوب",       cat:"حقائب", price:1200, emoji:"💼", desc:"حماية ممتازة للجهاز"},                          // منتج 29
  {id:30, name:"حقيبة كتف كلاسيك",   cat:"حقائب", price:1750, emoji:"👜", desc:"تصميم خالد يناسب كل الإطلالات"},                 // منتج 30
  {id:31, name:"حقيبة رياضية",       cat:"حقائب", price:800,  emoji:"🎒", desc:"خفيفة ومتينة للتمرين"},                          // منتج 31
  {id:32, name:"حقيبة يد سهرة",      cat:"حقائب", price:2100, emoji:"👛", desc:"لمعة أنيقة للمناسبات"},                          // منتج 32

  // ===== مجوهرات =====
  {id:33, name:"قلادة ذهبية",        cat:"مجوهرات", price:1800, emoji:"📿", desc:"ذهب عيار 18 بقفل آمن"},                        // منتج 33
  {id:34, name:"خاتم ألماس",         cat:"مجوهرات", price:5200, emoji:"💍", desc:"ألماس طبيعي بلمعة ساحرة", badge:"حصري"},       // منتج 34
  {id:35, name:"أسورة فضية",         cat:"مجوهرات", price:700,  emoji:"📿", desc:"فضة عيار 925"},                                // منتج 35
  {id:36, name:"أقراط لؤلؤ",         cat:"مجوهرات", price:1100, emoji:"💎", desc:"لؤلؤ طبيعي أنيق"},                             // منتج 36
  {id:37, name:"سلسلة رقبة رقيقة",   cat:"مجوهرات", price:650,  emoji:"📿", desc:"تصميم بسيط وراقٍ"},                            // منتج 37
  {id:38, name:"خاتم زواج ذهبي",     cat:"مجوهرات", price:4800, emoji:"💍", desc:"تصميم كلاسيكي خالد"},                          // منتج 38
  {id:39, name:"أسورة ذهبية",        cat:"مجوهرات", price:2600, emoji:"📿", desc:"لمعة ذهبية جذابة"},                            // منتج 39
  {id:40, name:"دبوس ربطة عنق",      cat:"مجوهرات", price:380,  emoji:"📌", desc:"لمسة رسمية أنيقة"},                            // منتج 40

  // ===== أحذية =====
  {id:41, name:"حذاء جلد رسمي",      cat:"أحذية", price:1900, emoji:"👞", desc:"جلد طبيعي مريح"},                                // منتج 41
  {id:42, name:"حذاء رياضي عصري",    cat:"أحذية", price:1500, emoji:"👟", desc:"خفيف ومريح للاستخدام اليومي"},                  // منتج 42
  {id:43, name:"كعب عالي أنيق",      cat:"أحذية", price:1700, emoji:"👠", desc:"تصميم راقٍ للمناسبات"},                          // منتج 43
  {id:44, name:"حذاء لوفر",          cat:"أحذية", price:1300, emoji:"🥿", desc:"سهل اللبس وأنيق"},                               // منتج 44
  {id:45, name:"بوت جلد",            cat:"أحذية", price:2200, emoji:"🥾", desc:"متين ودافئ للشتاء"},                             // منتج 45
  {id:46, name:"صندل جلدي",          cat:"أحذية", price:900,  emoji:"🩴", desc:"خفيف للصيف"},                                    // منتج 46
  {id:47, name:"حذاء رسمي أسود",     cat:"أحذية", price:2100, emoji:"👞", desc:"لمسة رسمية مثالية"},                            // منتج 47
  {id:48, name:"حذاء نسائي مسطح",    cat:"أحذية", price:1100, emoji:"🥿", desc:"مريح وخفيف"},                                    // منتج 48

  // ===== عناية =====
  {id:49, name:"طقم عناية بالبشرة",  cat:"عناية", price:800,  emoji:"🧴", desc:"خطوات كاملة لبشرة نضرة"},                       // منتج 49
  {id:50, name:"كريم مرطب فاخر",     cat:"عناية", price:450,  emoji:"🧴", desc:"ترطيب عميق يدوم"},                               // منتج 50
  {id:51, name:"زيت شعر مغذي",       cat:"عناية", price:380,  emoji:"🧴", desc:"لمعان وقوة للشعر"},                              // منتج 51
  {id:52, name:"عطر جسم فاخر",       cat:"عناية", price:320,  emoji:"🧴", desc:"رائحة منعشة تدوم"},                              // منتج 52
  {id:53, name:"طقم هدايا عناية",    cat:"عناية", price:1100, emoji:"🎁", desc:"هدية مثالية لمن تحب"},                           // منتج 53
  {id:54, name:"مقشر جسم طبيعي",     cat:"عناية", price:280,  emoji:"🧴", desc:"نعومة طبيعية"},                                  // منتج 54
  {id:55, name:"ماسك وجه فاخر",      cat:"عناية", price:350,  emoji:"🧴", desc:"تنظيف عميق ونضارة"},                             // منتج 55
  {id:56, name:"زيت عطري للجسم",     cat:"عناية", price:400,  emoji:"🧴", desc:"استرخاء وتهدئة"},                                // منتج 56

  // ===== ديكور =====
  {id:57, name:"مصباح طاولة فاخر",   cat:"ديكور", price:1300, emoji:"🪔", desc:"إضاءة دافئة وتصميم أنيق"},                      // منتج 57
  {id:58, name:"مزهرية سيراميك",     cat:"ديكور", price:550,  emoji:"🏺", desc:"لمسة فنية للمنزل"},                              // منتج 58
  {id:59, name:"ساعة حائط كلاسيك",   cat:"ديكور", price:700,  emoji:"🕰️", desc:"تصميم خالد هادئ"},                              // منتج 59
  {id:60, name:"لوحة فنية مؤطرة",    cat:"ديكور", price:900,  emoji:"🖼️", desc:"لمسة فنية لجدرانك"},                            // منتج 60
];

/* =========================================================
   2) الحالة العامة (State)
   ========================================================= */
let cart = JSON.parse(localStorage.getItem("peacock_cart_v2") || "[]"); // استرجاع السلة من التخزين المحلي
let activeCat = "الكل";   // الفئة المختارة حاليًا
let searchTerm = "";      // نص البحث الحالي

/* اختصار لاختيار عنصر من DOM */
const $ = s => document.querySelector(s); // دالة مساعدة

/* مراجع العناصر المهمة في الصفحة */
const grid = $("#grid");               // شبكة المنتجات
const filtersEl = $("#filters");       // أزرار الفلترة
const cartBody = $("#cartBody");       // جسم السلة
const cartCount = $("#cartCount");     // عداد السلة
const cartTotal = $("#cartTotal");     // إجمالي السلة
const toast = $("#toast");             // رسالة Toast

/* =========================================================
   3) شاشة التحميل
   ========================================================= */
window.addEventListener("load", () => {              // عند تحميل الصفحة بالكامل
  setTimeout(() => $("#loader").classList.add("hide"), 800); // إخفاء Loader بعد 0.8 ثانية
});

/* =========================================================
   4) تأثير الهيدر وزر العودة للأعلى
   ========================================================= */
const header = $("#header"); // مرجع الهيدر
const toTop = $("#toTop");   // مرجع زر العودة

window.addEventListener("scroll", () => { // عند التمرير
  if(window.scrollY > 40){                // لو تجاوزنا 40 بكسل
    header.classList.add("scrolled");     // تكبير/تغميق الهيدر
    toTop.classList.add("show");          // إظهار زر العودة
  } else {
    header.classList.remove("scrolled");  // إرجاع الهيدر
    toTop.classList.remove("show");       // إخفاء الزر
  }
});

toTop.addEventListener("click", () => window.scrollTo({top:0, behavior:"smooth"})); // العودة الناعمة للأعلى

/* =========================================================
   5) مراقب ظهور الكروت عند التمرير
   ========================================================= */
const observer = new IntersectionObserver(entries => { // مراقب التقاطع
  entries.forEach(entry => {
    if(entry.isIntersecting){                 // لو العنصر ظاهر في الشاشة
      entry.target.classList.add("reveal");   // أضف كلاس الظهور
      observer.unobserve(entry.target);       // توقف عن مراقبته
    }
  });
}, {threshold:0.1}); // يظهر عند 10% من العنصر

/* =========================================================
   6) الفلترة والبحث
   ========================================================= */
function categories(){ // إرجاع قائمة الفئات
  return ["الكل", ...new Set(PRODUCTS.map(p => p.cat))]; // "الكل" + الفئات الفريدة
}

function renderFilters(){ // رسم أزرار الفلترة
  filtersEl.innerHTML = categories().map(c => // لكل فئة
    `<button class="chip ${c===activeCat?'active':''}" data-cat="${c}">${c}</button>` // زر مع كلاس active لو مختار
  ).join(""); // دمج
}

function filtered(){ // إرجاع المنتجات المفلترة
  return PRODUCTS.filter(p => { // تصفية
    const okCat = activeCat === "الكل" || p.cat === activeCat;           // مطابقة الفئة
    const okSearch = p.name.includes(searchTerm) || p.desc.includes(searchTerm); // مطابقة البحث
    return okCat && okSearch; // يجب تحقق الشرطين
  });
}

/* =========================================================
   7) عرض المنتجات
   ========================================================= */
function renderProducts(){ // رسم كروت المنتجات
  const list = filtered(); // المنتجات المعروضة
  if(!list.length){ // لو مفيش نتائج
    grid.innerHTML = `<p style="grid-column:1/-1;text-align:center;color:var(--muted);padding:40px">لا توجد نتائج مطابقة 🔍</p>`;
    return;
  }
  grid.innerHTML = list.map(p => ` <!-- لكل منتج -->
    <div class="card">
      ${p.badge ? `<span class="badge">${p.badge}</span>` : ""} <!-- شارة إن وجدت -->
      <div class="thumb"><span class="emoji">${p.emoji}</span></div> <!-- أيقونة المنتج -->
      <div class="card-body">
        <span class="cat">${p.cat}</span> <!-- الفئة -->
        <h3>${p.name}</h3> <!-- الاسم -->
        <p class="desc">${p.desc}</p> <!-- الوصف -->
        <div class="price-row">
          <span class="price">${p.price.toLocaleString()} ج.م</span> <!-- السعر -->
          <button class="add" data-id="${p.id}">أضف للسلة</button> <!-- زر الإضافة -->
        </div>
      </div>
    </div>
  `).join(""); // دمج الكروت

  grid.querySelectorAll(".card").forEach(card => observer.observe(card)); // مراقبة كل كارت للظهور
}

/* =========================================================
   8) إدارة السلة
   ========================================================= */
function saveCart(){ // حفظ السلة في المتصفح
  localStorage.setItem("peacock_cart_v2", JSON.stringify(cart));
}

function addToCart(id){ // إضافة منتج للسلة
  const p = PRODUCTS.find(x => x.id === id); // البحث عن المنتج
  if(!p) return;                              // لو مش موجود
  const item = cart.find(x => x.id === id);   // لو موجود بالفعل
  if(item) item.qty++;                        // زيادة الكمية
  else cart.push({id, qty:1});                // أو أضف عنصر جديد
  saveCart();                                 // حفظ
  renderCart();                               // إعادة رسم السلة
  showToast(`✅ تمت إضافة "${p.name}"`);      // إشعار
}

function changeQty(id, delta){ // تغيير الكمية
  const item = cart.find(x => x.id === id);   // العثور على العنصر
  if(!item) return;                           // لو غير موجود
  item.qty += delta;                          // تعديل الكمية
  if(item.qty <= 0) cart = cart.filter(x => x.id !== id); // حذف لو صفر
  saveCart();                                 // حفظ
  renderCart();                               // إعادة رسم
}

function removeItem(id){ // حذف عنصر
  cart = cart.filter(x => x.id !== id);       // تصفية
  saveCart();                                 // حفظ
  renderCart();                               // إعادة رسم
}

function cartTotalPrice(){ // حساب إجمالي السلة
  return cart.reduce((sum, it) => {           // تجميع
    const p = PRODUCTS.find(x => x.id === it.id); // المنتج
    return sum + (p ? p.price * it.qty : 0); // السعر × الكمية
  }, 0);
}

function renderCart(){ // رسم السلة
  const count = cart.reduce((s, it) => s + it.qty, 0); // مجموع الكميات
  cartCount.textContent = count;                        // تحديث العداد
  cartTotal.textContent = cartTotalPrice().toLocaleString() + " ج.م"; // تحديث الإجمالي

  if(!cart.length){ // لو فاضية
    cartBody.innerHTML = `<p class="empty">السلة فارغة 🛒<br>ابدأ التسوق الآن</p>`; // رسالة
    return;
  }

  cartBody.innerHTML = cart.map(it => { // لكل عنصر
    const p = PRODUCTS.find(x => x.id === it.id); // المنتج
    if(!p) return ""; // لو مش موجود
    return `
      <div class="cart-item">
        <div class="ci-thumb">${p.emoji}</div> <!-- أيقونة -->
        <div class="ci-info">
          <h4>${p.name}</h4> <!-- الاسم -->
          <span>${(p.price * it.qty).toLocaleString()} ج.م</span> <!-- سعر العنصر × الكمية -->
        </div>
        <div class="qty">
          <button data-qty="${p.id}" data-delta="-1">−</button> <!-- تقليل -->
          <span>${it.qty}</span> <!-- الكمية -->
          <button data-qty="${p.id}" data-delta="1">+</button> <!-- زيادة -->
        </div>
        <button class="remove" data-remove="${p.id}">🗑</button> <!-- حذف -->
      </div>
    `;
  }).join("");
}

/* =========================================================
   9) رسالة Toast
   ========================================================= */
let toastTimer; // مؤقت الإخفاء
function showToast(msg){ // عرض إشعار
  toast.textContent = msg;             // النص
  toast.classList.add("show");         // إظهار
  clearTimeout(toastTimer);            // إلغاء المؤقت السابق
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2200); // إخفاء بعد 2.2 ثانية
}

/* =========================================================
   10) الأحداث (Events)
   ========================================================= */

/* فلترة عند الضغط على زر */
filtersEl.addEventListener("click", e => {
  const chip = e.target.closest(".chip"); // الزر المضغوط
  if(!chip) return;                        // لو مش زر
  activeCat = chip.dataset.cat;            // تحديث الفئة
  renderFilters();                         // إعادة رسم الفلاتر
  renderProducts();                        // إعادة رسم المنتجات
});

/* بحث عند الكتابة */
$("#searchInput").addEventListener("input", e => {
  searchTerm = e.target.value.trim();      // النص المكتوب
  renderProducts();                        // إعادة رسم المنتجات
});

/* إضافة للسلة عند الضغط */
grid.addEventListener("click", e => {
  const btn = e.target.closest(".add");    // الزر المضغوط
  if(!btn) return;                          // لو مش زر
  addToCart(Number(btn.dataset.id));        // إضافة المنتج
  btn.textContent = "✓ تمت";                // نص مؤقت
  btn.classList.add("added");               // كلاس أخضر
  setTimeout(() => {                        // إرجاع الزر
    btn.textContent = "أضف للسلة";
    btn.classList.remove("added");
  }, 1200);
});

/* التحكم في الكمية أو الحذف من السلة */
cartBody.addEventListener("click", e => {
  const q = e.target.closest("[data-qty]"); // زر + أو −
  if(q){
    changeQty(Number(q.dataset.qty), Number(q.dataset.delta)); // تعديل الكمية
    return;
  }
  const r = e.target.closest("[data-remove]"); // زر الحذف
  if(r) removeItem(Number(r.dataset.remove));  // حذف العنصر
});

/* فتح/إغلاق السلة */
const overlay = $("#overlay"); // طبقة التعتيم
const drawer = $("#drawer");   // لوحة السلة

$("#openCart").addEventListener("click", () => { // زر الفتح
  drawer.classList.add("open");                  // إظهار السلة
  overlay.classList.add("open");                 // إظهار التعتيم
});

$("#closeCart").addEventListener("click", closeCart); // زر الإغلاق
overlay.addEventListener("click", closeCart);         // الضغط على التعتيم
function closeCart(){ // إغلاق السلة
  drawer.classList.remove("open");
  overlay.classList.remove("open");
}

/* إتمام الشراء */
$("#checkoutBtn").addEventListener("click", () => {
  if(!cart.length){                        // لو فاضية
    showToast("⚠️ السلة فارغة");
    return;
  }
  showToast("🎉 تم تأكيد طلبك! شكرًا لتسوقك من الطاووس"); // رسالة نجاح
  cart = [];                               // تفريغ السلة
  saveCart();                              // حفظ
  renderCart();                            // إعادة رسم
  closeCart();                             // إغلاق
});

/* =========================================================
   11) التشغيل الأولي
   ========================================================= */
renderFilters();   // رسم أزرار الفلترة
renderProducts();  // رسم المنتجات
renderCart();      // رسم السلة
