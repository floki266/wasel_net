// ===== جلب بيانات المستخدم والمزود =====
const user = JSON.parse(localStorage.getItem("currentUser"));
const providerSession = JSON.parse(localStorage.getItem("providerSession"));

const navHome = document.getElementById("navHome");
const navAccount = document.getElementById("navAccount");

navHome.addEventListener("click", () => {
  window.location.href = "home.html";
});

navAccount.addEventListener("click", () => {
  window.location.href = "home.html#account";
});


// منع الدخول بدون تسجيل
if (!user || !providerSession) {
  window.location.href = "home.html";
}

// بيانات المزود المختار
const provider = providerSession.provider;

// ===== تعبئة بيانات الواجهة =====
document.getElementById("providerName").innerText =
  `حسابي في ${provider.name}`;

document.getElementById("providerBrand").innerText = provider.name;

document.getElementById("userName").innerText =
  user.name && user.name.trim() !== "" ? user.name : "مستخدم";


// ===== الباقات =====
const packages = {
  normal: [
    { speed: "20", price: "15,000" },
    { speed: "50", price: "25,000", featured: true },
    { speed: "100", price: "40,000" }
  ],
  monthly: [
    { speed: "50", price: "25,000" },
    { speed: "100", price: "70,000", featured: true },
    { speed: "200", price: "130,000" }
  ],
  yearly: [
    { speed: "50", price: "240,000" },
    { speed: "100", price: "400,000", featured: true },
    { speed: "200", price: "600,000" }
  ]
};


// ===== عرض الباقات =====
function showPackages(type) {

  // تفعيل التبويب
  document.querySelectorAll(".tab").forEach(tab =>
    tab.classList.remove("active")
  );
  event.target.classList.add("active");

  const grid = document.getElementById("packagesGrid");
  grid.innerHTML = "";

  packages[type].forEach(pkg => {
    const card = document.createElement("div");
    card.className =
      "package-card" + (pkg.featured ? " featured" : "");

    card.innerHTML = `
      <h3>${pkg.speed} ميجا</h3>
      <p>${pkg.price} دينار</p>
      <button onclick="subscribePackage('${type}', '${pkg.speed}', '${pkg.price}')">
        اشتراك الآن
      </button>
    `;

    grid.appendChild(card);
  });
}


// ===== الاشتراك في باقة =====
function subscribePackage(type, speed, price) {

  const subscription = {
    provider: provider.name,
    type,
    speed,
    price
  };

  // حفظ الاشتراك للمستخدم
  user.subscription = subscription;
  localStorage.setItem("currentUser", JSON.stringify(user));

  let users = JSON.parse(localStorage.getItem("users")) || [];
  users = users.map(u => u.phone === user.phone ? user : u);
  localStorage.setItem("users", JSON.stringify(users));

  alert(`تم الاشتراك بنجاح في باقة ${speed} ميجا`);
}


// ===== تشغيل افتراضي =====
showPackages("normal");
