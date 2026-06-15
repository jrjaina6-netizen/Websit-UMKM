/* ============================================================
   NUSANTARA CRAFT — JavaScript
   ============================================================ */

/* ---- DATA PRODUK ---- */
const produkData = [
  {
    id: 1,
    nama: "Batik Tulis Parang Klasik",
    kategori: "batik",
    deskripsi:
      "Motif parang tradisional, dikerjakan dengan canting oleh pengrajin senior.",
    harga: "Rp 450.000",
    emoji: "🎋",
    warna: "#3D2314",
    badge: "Terlaris",
  },
  {
    id: 2,
    nama: "Batik Cap Mega Mendung",
    kategori: "batik",
    deskripsi:
      "Motif awan khas Cirebon dengan warna indigo alami yang memukau.",
    harga: "Rp 280.000",
    emoji: "☁️",
    warna: "#2C4A7A",
    badge: null,
  },
  {
    id: 3,
    nama: "Tas Rotan Anyam Premium",
    kategori: "kerajinan",
    deskripsi:
      "Anyaman rotan pilihan dengan finishing natural, cocok untuk gaya kasual hingga formal.",
    harga: "Rp 195.000",
    emoji: "👜",
    warna: "#5C7A3E",
    badge: "Baru",
  },
  {
    id: 4,
    nama: "Batik Tulis Sidomukti",
    kategori: "batik",
    deskripsi:
      "Motif kebesaran Keraton Solo dengan filosofi kemakmuran dan kebahagiaan.",
    harga: "Rp 620.000",
    emoji: "🌸",
    warna: "#8B4513",
    badge: "Premium",
  },
  {
    id: 5,
    nama: "Gelang Kayu Ukir Jati",
    kategori: "aksesori",
    deskripsi:
      "Aksesori elegan dari kayu jati pilihan dengan ukiran motif kawung.",
    harga: "Rp 85.000",
    emoji: "⭕",
    warna: "#6B4226",
    badge: null,
  },
  {
    id: 6,
    nama: "Tempat Pensil Bambu",
    kategori: "kerajinan",
    deskripsi: "Kerajinan bambu multifungsi, ramah lingkungan dan tahan lama.",
    harga: "Rp 65.000",
    emoji: "🎍",
    warna: "#4A7C3F",
    badge: null,
  },
  {
    id: 7,
    nama: "Kalung Batik Perak",
    kategori: "aksesori",
    deskripsi: "Kalung unik perpaduan kain batik dan rangka perak handmade.",
    harga: "Rp 135.000",
    emoji: "📿",
    warna: "#7A6050",
    badge: "Terlaris",
  },
  {
    id: 8,
    nama: "Batik Tulis Kawung",
    kategori: "batik",
    deskripsi:
      "Simbol kesempurnaan dalam motif kawung, pilihan populer untuk busana resmi.",
    harga: "Rp 390.000",
    emoji: "🌀",
    warna: "#2D1B10",
    badge: null,
  },
];

/* ---- DATA TESTIMONI ---- */
const testiData = [
  {
    teks: "Kualitasnya luar biasa! Batik tulis yang saya pesan terasa sangat halus dan motifnya sangat detail. Saya sudah beli 3 kali dan selalu puas.",
    nama: "Dewi Rahayu",
    lokasi: "Jakarta",
    bintang: 5,
    avatar: "👩",
  },
  {
    teks: "Tas rotannya kece banget dan packagingnya rapi sekali. Sangat recommended untuk hadiah. Respon admin juga cepat dan ramah.",
    nama: "Ahmad Fauzi",
    lokasi: "Surabaya",
    bintang: 5,
    avatar: "👨",
  },
  {
    teks: "Sudah order batik untuk kondangan dan banyak yang memuji. Warnanya tidak pudar meski sudah dicuci beberapa kali. Sertifikat keaslian juga disertakan.",
    nama: "Sri Wulandari",
    lokasi: "Yogyakarta",
    bintang: 5,
    avatar: "👩‍🦱",
  },
  {
    teks: "Pengiriman cepat ke Bali. Kalung batik peraknya cantik sekali, sudah jadi koleksi favorit saya. Harga sangat worth it!",
    nama: "Made Sari",
    lokasi: "Bali",
    bintang: 5,
    avatar: "👩‍🦳",
  },
  {
    teks: "Produknya autentik dan berkualitas tinggi. Senang bisa mendukung pengrajin lokal sekaligus mendapat produk yang indah.",
    nama: "Budi Santoso",
    lokasi: "Bandung",
    bintang: 5,
    avatar: "🧑",
  },
];

/* ============================================================
   INIT
   ============================================================ */
document.addEventListener("DOMContentLoaded", () => {
  initNavbar();
  initProduk();
  initTestimoni();
  initScrollReveal();
  initCounters();
  initForm();
  initHamburger();
});

/* ---- NAVBAR ---- */
function initNavbar() {
  const navbar = document.getElementById("navbar");
  window.addEventListener("scroll", () => {
    if (window.scrollY > 60) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }
  });

  // Smooth scroll for nav links
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        const offset = 80;
        const top =
          target.getBoundingClientRect().top + window.scrollY - offset;
        window.scrollTo({ top, behavior: "smooth" });
        // Close mobile menu if open
        document.getElementById("navLinks").classList.remove("open");
        document.getElementById("hamburger").classList.remove("open");
      }
    });
  });
}

/* ---- HAMBURGER MENU ---- */
function initHamburger() {
  const btn = document.getElementById("hamburger");
  const links = document.getElementById("navLinks");
  btn.addEventListener("click", () => {
    btn.classList.toggle("open");
    links.classList.toggle("open");
  });
}

/* ---- PRODUK CARDS ---- */
function initProduk() {
  renderProduk("semua");

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".filter-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      const cat = btn.dataset.cat;
      renderProduk(cat);
    });
  });
}

function renderProduk(cat) {
  const grid = document.getElementById("produkGrid");
  const filtered =
    cat === "semua" ? produkData : produkData.filter((p) => p.kategori === cat);

  grid.innerHTML = "";
  filtered.forEach((p, i) => {
    const card = document.createElement("div");
    card.className = "produk-card";
    card.style.animationDelay = `${i * 0.07}s`;
    card.style.animation = "fadeInUp .5s ease both";
    card.innerHTML = `
      <div class="card-img" style="background:${p.warna}20;">
        <span style="font-size:3.5rem">${p.emoji}</span>
        ${p.badge ? `<span class="card-badge">${p.badge}</span>` : ""}
      </div>
      <div class="card-body">
        <p class="card-cat">${p.kategori}</p>
        <h3 class="card-name">${p.nama}</h3>
        <p class="card-desc">${p.deskripsi}</p>
        <div class="card-footer">
          <span class="card-price">${p.harga}</span>
          <button class="card-btn" onclick="addToCart('${p.nama}')">+ Pesan</button>
        </div>
      </div>
    `;
    grid.appendChild(card);
  });
}

function addToCart(nama) {
  showToast(`🛒 "${nama}" ditambahkan!`);
}

function showToast(msg) {
  let toast = document.getElementById("toast");
  if (!toast) {
    toast = document.createElement("div");
    toast.id = "toast";
    toast.style.cssText = `
      position:fixed; bottom:2rem; left:50%; transform:translateX(-50%) translateY(20px);
      background:#3D2314; color:#FDFAF4; padding:.75rem 1.5rem;
      border-radius:50px; font-size:.85rem; font-weight:600;
      box-shadow:0 8px 32px rgba(0,0,0,.2); z-index:9999;
      opacity:0; transition:all .3s ease;
      white-space:nowrap;
    `;
    document.body.appendChild(toast);
  }
  toast.textContent = msg;
  toast.style.opacity = "1";
  toast.style.transform = "translateX(-50%) translateY(0)";
  clearTimeout(toast._timer);
  toast._timer = setTimeout(() => {
    toast.style.opacity = "0";
    toast.style.transform = "translateX(-50%) translateY(20px)";
  }, 2800);
}

/* ---- TESTIMONI SLIDER ---- */
let testiIndex = 0;
let testiAuto;

function initTestimoni() {
  const track = document.getElementById("testiTrack");
  const dotsContainer = document.getElementById("testiDots");

  testiData.forEach((t) => {
    const card = document.createElement("div");
    card.className = "testi-card";
    card.innerHTML = `
      <div class="testi-quote">"</div>
      <p class="testi-text">${t.teks}</p>
      <div class="testi-author">
        <div class="testi-avatar">${t.avatar}</div>
        <div>
          <div class="testi-stars">${"★".repeat(t.bintang)}</div>
          <div class="testi-name">${t.nama}</div>
          <div class="testi-loc">${t.lokasi}</div>
        </div>
      </div>
    `;
    track.appendChild(card);
  });

  // Dots
  const totalDots = Math.ceil(testiData.length / getVisibleCount());
  for (let i = 0; i < testiData.length; i++) {
    const dot = document.createElement("button");
    dot.className = "dot" + (i === 0 ? " active" : "");
    dot.setAttribute("aria-label", `Testimoni ${i + 1}`);
    dot.addEventListener("click", () => goToTesti(i));
    dotsContainer.appendChild(dot);
  }

  testiAuto = setInterval(() => {
    const next = (testiIndex + 1) % testiData.length;
    goToTesti(next);
  }, 4000);

  track.addEventListener("mouseenter", () => clearInterval(testiAuto));
  track.addEventListener("mouseleave", () => {
    testiAuto = setInterval(() => {
      const next = (testiIndex + 1) % testiData.length;
      goToTesti(next);
    }, 4000);
  });
}

function getVisibleCount() {
  if (window.innerWidth < 640) return 1;
  if (window.innerWidth < 960) return 2;
  return 3;
}

function goToTesti(idx) {
  testiIndex = idx;
  const track = document.getElementById("testiTrack");
  const cardWidth = track.querySelector(".testi-card").offsetWidth + 24; // gap
  track.style.transform = `translateX(-${idx * cardWidth}px)`;
  document.querySelectorAll(".dot").forEach((d, i) => {
    d.classList.toggle("active", i === idx);
  });
}

/* ---- SCROLL REVEAL ---- */
function initScrollReveal() {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 },
  );

  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

/* ---- ANIMATED COUNTERS ---- */
function initCounters() {
  const counters = document.querySelectorAll(".stat-num");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          animateCounter(e.target);
          observer.unobserve(e.target);
        }
      });
    },
    { threshold: 0.5 },
  );
  counters.forEach((c) => observer.observe(c));
}

function animateCounter(el) {
  const target = parseInt(el.dataset.target);
  const duration = 1800;
  const step = target / (duration / 16);
  let current = 0;
  const timer = setInterval(() => {
    current += step;
    if (current >= target) {
      el.textContent = target.toLocaleString("id-ID");
      clearInterval(timer);
    } else {
      el.textContent = Math.floor(current).toLocaleString("id-ID");
    }
  }, 16);
}

/* ---- FORM ---- */
function initForm() {
  const form = document.getElementById("kontakForm");
  const success = document.getElementById("formSuccess");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const nama = document.getElementById("nama").value.trim();
    const email = document.getElementById("email").value.trim();
    const pesan = document.getElementById("pesan").value.trim();

    if (!nama || !email || !pesan) {
      showToast("⚠️ Mohon lengkapi semua field.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showToast("⚠️ Format email tidak valid.");
      return;
    }

    // Simulate sending
    const btn = form.querySelector("button[type='submit']");
    btn.textContent = "Mengirim...";
    btn.disabled = true;

    setTimeout(() => {
      form.reset();
      btn.textContent = "Kirim Pesan ✦";
      btn.disabled = false;
      success.classList.add("show");
      setTimeout(() => success.classList.remove("show"), 5000);
    }, 1200);
  });
}
