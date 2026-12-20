/* =========================================================
   MA'LUMOTLAR (haqiqiy poster rasmlari bilan)
========================================================= */
const IMG = "https://image.tmdb.org/t/p/w500";

const DEFAULT_CONTENT = [
  {
    id: 1,
    title: "Interstellar",
    type: "movie",
    genre: "Fantastika",
    year: 2014,
    rating: 8.7,
    duration: "2h 49m",
    poster: IMG + "/gEU2QniE6E77NI6lCU6MxlNBvIx.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/rAiYTfKGqDCRIIqo664sY9XZIvQ.jpg",
    desc: "Koinot sirlarini ochishga qaratilgan hayratlanarli sayohat. Insoniyatning kelajagi uchun kurash.",
    video: "https://www.youtube.com/embed/zSWdZVtXT7E"
  },
  {
    id: 2,
    title: "Inception",
    type: "movie",
    genre: "Fantastika",
    year: 2010,
    rating: 8.8,
    duration: "2h 28m",
    poster: IMG + "/oYuLEt3zVCKq57qu2F8dT7NIa6f.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/s3TBrRGB1iav7gFOCNx3H31MoES.jpg",
    desc: "Tushlar olamida o'g'irlik qiluvchi professional jamoaning murakkab missiyasi.",
    video: "https://www.youtube.com/embed/YoHD9XEInc0"
  },
  {
    id: 3,
    title: "The Dark Knight",
    type: "movie",
    genre: "Jangari",
    year: 2008,
    rating: 9.0,
    duration: "2h 32m",
    poster: IMG + "/qJ2tW6WMUDux911r6m7haRef0WH.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/hqkIcbrOHL86UncnHIsHVcVmzue.jpg",
    desc: "Batman Joker bilan kurashda Gotham shahrini saqlab qolishga harakat qiladi.",
    video: "https://www.youtube.com/embed/EXeTwQWrcwY"
  },
  {
    id: 4,
    title: "Breaking Bad",
    type: "series",
    genre: "Drama",
    year: 2008,
    rating: 9.5,
    duration: "5 fasl",
    poster: IMG + "/ggFHVNu6YYI5L9pCfOacjizRGt.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/tsRy63Mu5cu8etL1X7ZLyf7UP1M.jpg",
    desc: "Kimyo o'qituvchisi o'z hayotini tubdan o'zgartiradi va giyohvand moddalar ishlab chiqarishga kirishadi.",
    video: "https://www.youtube.com/embed/HhesaQXLuRY"
  },
  {
    id: 5,
    title: "Stranger Things",
    type: "series",
    genre: "Fantastika",
    year: 2016,
    rating: 8.7,
    duration: "4 fasl",
    poster: IMG + "/49WJfeN0moxb9IPfGn8AIqMGskD.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/56v2KjBlU4XaOv9rVYEQypROD7P.jpg",
    desc: "Kichik shaharchada g'ayritabiiy hodisalar sodir bo'ladi va do'stlar sirni ochishga kirishadi.",
    video: "https://www.youtube.com/embed/b9EkMc79ZSU"
  },
  {
    id: 6,
    title: "Parasite",
    type: "movie",
    genre: "Drama",
    year: 2019,
    rating: 8.5,
    duration: "2h 12m",
    poster: IMG + "/7IiTTgloJzvGI1TAYymCfbfl3vT.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/TU9NIjwzjoKPwQHoHshkFcQUCG.jpg",
    desc: "Kambag'al oila boy oilaning uyiga kirib, murakkab vaziyatga tushib qoladi.",
    video: "https://www.youtube.com/embed/5xH0HfJHsaY"
  },
  {
    id: 7,
    title: "The Matrix",
    type: "movie",
    genre: "Fantastika",
    year: 1999,
    rating: 8.7,
    duration: "2h 16m",
    poster: IMG + "/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/fNG7i7RqMErkcqhohV2a6cV1QxE.jpg",
    desc: "Haqiqat va illyuziya o'rtasidagi chegara haqida mashhur film.",
    video: "https://www.youtube.com/embed/vKQi3bBA1y8"
  },
  {
    id: 8,
    title: "Joker",
    type: "movie",
    genre: "Drama",
    year: 2019,
    rating: 8.4,
    duration: "2h 2m",
    poster: IMG + "/udDclJoHjfjb8Ekgsd4FDteOkCU.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/n6bUvigpRFqSwmPp1QmY7YhLzKc.jpg",
    desc: "Muvaffaqiyatsiz komikning aqldan ozishi va Jokerga aylanishi tarixi.",
    video: "https://www.youtube.com/embed/zAGVQLHvwOY"
  },
  {
    id: 9,
    title: "Game of Thrones",
    type: "series",
    genre: "Jangari",
    year: 2011,
    rating: 9.2,
    duration: "8 fasl",
    poster: IMG + "/1XS1oqL89opfnbLl8WnZY1O1uJx.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/suopoADq0k8YZr4dQXcU6pToj6s.jpg",
    desc: "Taxt uchun kurash, xiyonat va dramaga to'la epik serial.",
    video: "https://www.youtube.com/embed/KPLWWIOCOOQ"
  },
  {
    id: 10,
    title: "Dune",
    type: "movie",
    genre: "Fantastika",
    year: 2021,
    rating: 8.0,
    duration: "2h 35m",
    poster: IMG + "/d5NXSklXo0qyIYkgV94XAgMIckC.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/jYEW5xZkZk2WTrdbMGAPFuBqbDc.jpg",
    desc: "Cho'l sayyorasida kechuvchi epik ilmiy-fantastik film.",
    video: "https://www.youtube.com/embed/n9xhJrPXop4"
  },
  {
    id: 11,
    title: "The Office",
    type: "series",
    genre: "Komediya",
    year: 2005,
    rating: 9.0,
    duration: "9 fasl",
    poster: IMG + "/7DJKHzAi83BmQrWLrYYOqcoKfhR.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/kd4MwyFcwU0RV3lD0Ghq1LBnF4Q.jpg",
    desc: "Ofis ishchilarining kulgili va mazmunli kundalik hayoti.",
    video: "https://www.youtube.com/embed/L-cNIR_QhJQ"
  },
  {
    id: 12,
    title: "Dark",
    type: "series",
    genre: "Detektiv",
    year: 2017,
    rating: 8.8,
    duration: "3 fasl",
    poster: IMG + "/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/3lBDg3i6nn5R2NKFCJ6oKyUo2j5.jpg",
    desc: "Vaqt sayohati va kichik shahardagi sirli yo'qolishlar haqida nemis seriali.",
    video: "https://www.youtube.com/embed/rrwycJ08PSA"
  },
  {
    id: 13,
    title: "The Godfather",
    type: "movie",
    genre: "Drama",
    year: 1972,
    rating: 9.2,
    duration: "2h 55m",
    poster: IMG + "/3bhkrj58Vtu7enYsRolD1fZdja1.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/tmU7Q8pd2UQ6rYpB4s6H5pQ9q6K.jpg",
    desc: "Italiya mafiya oilasining kuch va sadoqat haqidagi epik hikoyasi.",
    video: "https://www.youtube.com/embed/UaVTIH8mujA"
  },
  {
    id: 14,
    title: "Pulp Fiction",
    type: "movie",
    genre: "Detektiv",
    year: 1994,
    rating: 8.9,
    duration: "2h 34m",
    poster: IMG + "/d5iIlFn5s0ImszYzBPb8JPIfbXD.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/suaEOtk1N1sgg2MTM7oZd2cfVp3.jpg",
    desc: "Bir-biri bilan bog'langan jinoyat hikoyalari to'plami.",
    video: "https://www.youtube.com/embed/s7EdQ4FqbhY"
  },
  {
    id: 15,
    title: "The Shawshank Redemption",
    type: "movie",
    genre: "Drama",
    year: 1994,
    rating: 9.3,
    duration: "2h 22m",
    poster: IMG + "/9cqNxx0GxF0bflZmeSMuL5tnGzr.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/kXfqcdQKsToO0OUXHcrrNCHDBzO.jpg",
    desc: "Qamoqxonada umid va do'stlik haqidagi mashhur film.",
    video: "https://www.youtube.com/embed/PLl99DlL6b4"
  },
  {
    id: 16,
    title: "Avatar",
    type: "movie",
    genre: "Fantastika",
    year: 2009,
    rating: 7.9,
    duration: "2h 42m",
    poster: IMG + "/kyeqWdyUXW608qlYkRqosgbbJyK.jpg",
    backdrop: "https://image.tmdb.org/t/p/original/vL5LR6WdxWPjLPFRLe133jXWsh5.jpg",
    desc: "Pandora sayyorasidagi hayratlanarli olam va insoniyat kurashi.",
    video: "https://www.youtube.com/embed/5PSNL1qE6VY"
  }
];

const GENRES = ["Barchasi", "Fantastika", "Jangari", "Drama", "Komediya", "Detektiv", "Qo'rqinchli", "Animatsiya", "Hujjatli"];

/* =========================================================
   SAQLASH (localStorage)
========================================================= */
const Store = {
  get(key, def) {
    try {
      const v = localStorage.getItem("vup_" + key);
      return v ? JSON.parse(v) : def;
    } catch {
      return def;
    }
  },
  set(key, val) {
    localStorage.setItem("vup_" + key, JSON.stringify(val));
  }
};

let content = Store.get("content", DEFAULT_CONTENT);
let favorites = Store.get("favorites", []);
let history = Store.get("history", []);
let profile = Store.get("profile", {
  name: "Foydalanuvchi",
  email: "user@verunapelicula.uz",
  lang: "uz"
});

let currentView = "home";
let catalogFilter = { genre: "Barchasi", type: "all" };
let currentDetailId = null;
let currentPlayerId = null;
let playerInterval = null;

/* =========================================================
   YORDAMCHI FUNKSIYALAR
========================================================= */
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);

function toast(msg) {
  const t = $("#toast");
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(t._tid);
  t._tid = setTimeout(() => t.classList.remove("show"), 2200);
}

function getItem(id) {
  return content.find(c => c.id === id);
}

function escapeHTML(value) {
  return String(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function normalizeVideoUrl(rawUrl) {
  const value = (rawUrl || "").trim();
  if (!value) return "";

  try {
    const url = new URL(value, window.location.href);
    const host = url.hostname.replace(/^www\./, "").toLower();

    if (host === "youtu.be") {
      const id = url.pathname.split("/").filter(Boolean)[0];
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : "";
    }

    if (host === "youtube.com" || host === "m.youtube.com" || host === "music.youtube.com") {
      let id = "";
      if (url.pathname.startsWith("/embed/")) {
        id = url.pathname.split("/")[2];
      } else if (url.pathname === "/watch") {
        id = url.searchParams.get("v") || "";
      } else if (url.pathname.startsWith("/shorts/")) {
        id = url.pathname.split("/")[2];
      }
      return id ? `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}` : "";
    }

    if (url.protocol === "http:" || url.protocol === "https:") {
      return url.href;
    }
  } catch {
    return "";
  }

  return "";
}

function posterHTML(item) {
  const fallback = "linear-gradient(135deg, #2a1a4a, #0a0a0f)";
  const initial = item.title.charAt(0).toUpperCase();

  if (item.poster) {
    return `<div class="card-poster">
      <img src="${item.poster}" alt="${item.title}" loading="lazy"
        onerror="this.style.display='none';this.parentElement.style.background='${fallback}';this.parentElement.innerHTML+='<div style=\\'position:absolute;inset:0;display:grid;place-items:center;font-size:44px;font-weight:800;color:#fff\\'>${initial}</div>'">
    </div>`;
  }

  return `<div class="card-poster" style="display:grid;place-items:center;font-size:44px;font-weight:800;color:#fff;background:${fallback}">${initial}</div>`;
}

function cardHTML(item, showFav = true) {
  const isFav = favorites.includes(item.id);
  return `<div class="card" data-id="${item.id}">
    ${showFav ? `<div class="card-fav ${isFav ? 'on' : ''}" data-fav="${item.id}">${isFav ? '♥' : '♡'}</div>` : ''}
    <div class="card-rating">⭐ ${item.rating}</div>
    ${posterHTML(item)}
    <div class="card-info">
      <div class="card-title">${item.title}</div>
      <div class="card-meta">
        <span class="card-type">${item.type === 'movie' ? 'Film' : 'Serial'}</span>
        <span>${item.year}</span>
      </div>
    </div>
  </div>`;
}

function renderGrid(container, items, emptyText = "Hech narsa topilmadi") {
  if (!items.length) {
    container.innerHTML = `<div class="empty"><div class="emoji">🎬</div><p>${emptyText}</p></div>`;
    return;
  }
  container.innerHTML = items.map(it => cardHTML(it)).join("");
}

/* =========================================================
   KO'RINISHNI ALMASHTIRISH
========================================================= */
function showView(view) {
  $$(".view").forEach(v => v.classList.remove("active"));
  const el = $("#view-" + view);
  if (el) el.classList.add("active");
  $$("#nav button").forEach(b => b.classList.toggle("active", b.dataset.view === view));
  currentView = view;

  if (view === "home") renderHome();
  if (view === "catalog") renderCatalog();
  if (view === "favorites") renderFavorites();
  if (view === "history") renderHistory();
  if (view === "profile") renderProfile();
  if (view === "admin") renderAdmin();

  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   BOSH SAHIFA
========================================================= */
function renderHome() {
  const popular = [...content].sort((a, b) => b.rating - a.rating).slice(0, 8);
  const newest = [...content].sort((a, b) => b.year - a.year).slice(0, 8);

  renderGrid($("#popularGrid"), popular);
  renderGrid($("#newGrid"), newest);

  const continueItems = history
    .filter(h => h.progress > 0 && h.progress < 95)
    .map(h => getItem(h.id))
    .filter(Boolean)
    .slice(0, 8);

  renderGrid($("#continueGrid"), continueItems, "Hozircha tomosha qilinayotgan kino yo'q");

  const hero = content[0] || { title: "Ver una película", desc: "Premium kino platformasi", id: null };
  $("#heroTitle").textContent = hero.title;
  $("#heroDesc").textContent = hero.desc;

  const heroBg = $("#heroBg");
  if (hero.backdrop || hero.poster) {
    heroBg.style.backgroundImage = `url('${hero.backdrop || hero.poster}')`;
  }

  $("#heroPlay").onclick = () => hero.id && openPlayer(hero.id);
  $("#heroInfo").onclick = () => hero.id && openDetail(hero.id);
}

/* =========================================================
   KATALOG
========================================================= */
function renderCatalog() {
  const gf = $("#genreFilters");
  gf.innerHTML = GENRES.map(g =>
    `<button class="chip ${catalogFilter.genre === g ? 'active' : ''}" data-genre="${g}">${g}</button>`
  ).join("");

  $$("#typeFilters .chip").forEach(c =>
    c.classList.toggle("active", c.dataset.type === catalogFilter.type)
  );

  let items = [...content];
  if (catalogFilter.genre !== "Barchasi") items = items.filter(i => i.genre === catalogFilter.genre);
  if (catalogFilter.type !== "all") items = items.filter(i => i.type === catalogFilter.type);
  items.sort((a, b) => b.rating - a.rating);

  renderGrid($("#catalogGrid"), items);
}

/* =========================================================
   SEVIMLILAR
========================================================= */
function renderFavorites() {
  const items = content.filter(c => favorites.includes(c.id));
  renderGrid($("#favGrid"), items, "Sevimli kinolaringiz yo'q. Kartochkadagi ♡ tugmasini bosing");
}

/* =========================================================
   TARIX
========================================================= */
function renderHistory() {
  const items = history
    .map(h => ({ ...getItem(h.id), _h: h }))
    .filter(x => x && x.id)
    .sort((a, b) => (b._h?.date || 0) - (a._h?.date || 0));

  if (!items.length) {
    $("#historyGrid").innerHTML = `<div class="empty"><div class="emoji">🕐</div><p>Tomosha tarixi bo'sh</p></div>`;
    return;
  }

  $("#historyGrid").innerHTML = items.map(it => {
    const h = it._h;
    return `<div class="card" data-id="${it.id}" style="position:relative">
      <div class="card-rating">⭐ ${it.rating}</div>
      ${posterHTML(it)}
      <div class="card-info">
        <div class="card-title">${it.title}</div>
        <div class="card-meta">
          <span class="card-type">${it.type === 'movie' ? 'Film' : 'Serial'}</span>
          <span>${h ? h.progress + '%' : '0%'}</span>
        </div>
        <div style="height:4px;background:rgba(255,255,255,.1);border-radius:4px;margin-top:8px;overflow:hidden">
          <div style="height:100%;width:${h ? h.progress : 0}%;background:linear-gradient(90deg,var(--purple),var(--red))"></div>
        </div>
      </div>
    </div>`;
  }).join("");
}

/* =========================================================
   BATAFSIL
========================================================= */
function openDetail(id) {
  const item = getItem(id);
  if (!item) return;
  currentDetailId = id;

  const posterEl = $("#detailPoster");
  posterEl.innerHTML = item.poster
    ? `<img src="${item.poster}" alt="${item.title}" onerror="this.parentElement.style.background='linear-gradient(135deg,#2a1a4a,#0a0a0f)';this.parentElement.innerHTML='<div style=\\'width:100%;height:100%;display:grid;place-items:center;font-size:60px;font-weight:800;color:#fff\\'>${item.title.charAt(0)}</div>'">`
    : `<div style="width:100%;height:100%;display:grid;place-items:center;font-size:60px;font-weight:800;color:#fff;background:linear-gradient(135deg,#2a1a4a,#0a0a0f)">${item.title.charAt(0)}</div>`;

  $("#detailTitle").textContent = item.title;
  $("#detailDesc").textContent = item.desc;

  $("#detailMeta").innerHTML = `
    <span class="rating">⭐ ${item.rating}</span>
    <span>${item.type === 'movie' ? 'Film' : 'Serial'}</span>
    <span>${item.genre}</span>
    <span>${item.year}</span>
    <span>${item.duration}</span>
  `;

  const isFav = favorites.includes(id);
  $("#detailFav").textContent = isFav ? '♥ Sevimlilarda' : '♡ Sevimlilarga';
  $("#detailFav").onclick = () => toggleFav(id, true);
  $("#detailPlay").onclick = () => openPlayer(id);
  $("#detailTrailer").onclick = () => openPlayer(id, true);

  $$(".view").forEach(v => v.classList.remove("active"));
  $("#view-detail").classList.add("active");
  $$("#nav button").forEach(b => b.classList.remove("active"));
  currentView = "detail";
  window.scrollTo({ top: 0, behavior: "smooth" });
}

/* =========================================================
   PLAYER
========================================================= */
function openPlayer(id, trailer = false) {
  const item = getItem(id);
  if (!item) return;
  currentPlayerId = id;

  $("#playerTitle").textContent = item.title + (trailer ? " — Treyler" : "");
  $("#playerDesc").textContent = item.desc;

  const screen = $("#playerScreen");
  screen.classList.remove("playing");
  screen.innerHTML = `
    <div class="bg-poster" id="playerBg"></div>
    <button class="play-big" id="playBig">▶</button>
  `;

  const bg = $("#playerBg");
  if (item.backdrop || item.poster) {
    bg.style.backgroundImage = `url('${item.backdrop || item.poster}')`;
  }

  $("#progressFill").style.width = "0%";
  $("#playerTime").textContent = "00:00 / 00:00";

  addHistory(id, 0);

  $$(".view").forEach(v => v.classList.remove("active"));
  $("#view-player").classList.add("active");
  $$("#nav button").forEach(b => b.classList.remove("active"));
  currentView = "player";
  window.scrollTo({ top: 0, behavior: "smooth" });

  const startPlayback = () => {
    const scr = $("#playerScreen");
    scr.classList.add("playing");

    const videoUrl = normalizeVideoUrl(item.video);
    if (videoUrl) {
      const separator = videoUrl.includes("?") ? "&" : "?";
      scr.innerHTML = `<iframe src="${escapeHTML(videoUrl)}${separator}autoplay=1&rel=0" title="${escapeHTML(item.title)} videosi" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen" allowfullscreen></iframe>`;
    } else {
      scr.innerHTML = `<div style="color:#fff;font-size:18px;text-align:center;padding:20px;position:relative;z-index:2">
        🎬 <b>${item.title}</b><br>
        <small style="color:#9a9aae">Video manba mavjud emas</small>
      </div>`;
    }

    startProgress();
  };

  const pb = $("#playBig");
  if (pb) pb.onclick = startPlayback;
  $("#playerPlayBtn").onclick = startPlayback;

  $("#playerBack").onclick = () => {
    stopProgress();
    if (currentDetailId) openDetail(currentDetailId);
    else showView("home");
  };
}

function startProgress() {
  stopProgress();
  let sec = 0;
  const total = 5400;

  playerInterval = setInterval(() => {
    sec += 5;
    const pct = Math.min(100, (sec / total) * 100);
    $("#progressFill").style.width = pct + "%";
    $("#playerTime").textContent = `${fmt(sec)} / ${fmt(total)}`;
    if (currentPlayerId) addHistory(currentPlayerId, Math.round(pct));
    if (pct >= 100) stopProgress();
  }, 500);
}

function stopProgress() {
  if (playerInterval) {
    clearInterval(playerInterval);
    playerInterval = null;
  }
}

function fmt(s) {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, '0')}:${String(sec).padStart(2, '0')}`;
}

/* =========================================================
   SEVIMLILAR / TARIX
========================================================= */
function toggleFav(id, fromDetail = false) {
  const idx = favorites.indexOf(id);

  if (idx > -1) {
    favorites.splice(idx, 1);
    toast("Sevimlilardan olindi");
  } else {
    favorites.push(id);
    toast("Sevimlilarga qo'shildi");
  }

  Store.set("favorites", favorites);

  if (fromDetail && currentDetailId === id) {
    const isFav = favorites.includes(id);
    $("#detailFav").textContent = isFav ? '♥ Sevimlilarda' : '♡ Sevimlilarga';
  }

  if (currentView === "favorites") renderFavorites();
  if (currentView === "home") renderHome();
  if (currentView === "catalog") renderCatalog();
}

function addHistory(id, progress) {
  const idx = history.findIndex(h => h.id === id);

  if (idx > -1) {
    history[idx].progress = Math.max(history[idx].progress, progress);
    history[idx].date = Date.now();
  } else {
    history.push({ id, progress, date: Date.now() });
  }

  Store.set("history", history);
}

/* =========================================================
   PROFIL
========================================================= */
function renderProfile() {
  $("#profileName").textContent = profile.name;
  $("#profileEmail").textContent = profile.email;
  $("#profileAvatar").textContent = profile.name.charAt(0).toUpperCase();
  $("#profileNameInput").value = profile.name;
  $("#profileEmailInput").value = profile.email;
  $("#profileLang").value = profile.lang;

  $("#statFav").textContent = favorites.length;
  $("#statHistory").textContent = history.length;
  $("#statTotal").textContent = content.length;
}

function saveProfile() {
  profile.name = $("#profileNameInput").value.trim() || "Foydalanuvchi";
  profile.email = $("#profileEmailInput").value.trim() || "user@verunapelicula.uz";
  profile.lang = $("#profileLang").value;

  Store.set("profile", profile);
  renderProfile();
  toast("Profil saqlandi ✅");
}

/* =========================================================
   ADMIN
========================================================= */
function renderAdmin() {
  const tbody = $("#adminTable");

  if (!content.length) {
    tbody.innerHTML = `<tr><td colspan="7" style="text-align:center;color:var(--muted)">Kontent yo'q</td></tr>`;
    return;
  }

  tbody.innerHTML = content.map(c => `
    <tr>
      <td>
        <div style="width:44px;height:62px;border-radius:6px;overflow:hidden;background:#2a1a4a">
          ${c.poster ? `<img src="${c.poster}" style="width:100%;height:100%;object-fit:cover" onerror="this.style.display='none'">` : ''}
        </div>
      </td>
      <td><b>${c.title}</b></td>
      <td>${c.type === 'movie' ? 'Film' : 'Serial'}</td>
      <td>${c.genre}</td>
      <td>${c.year}</td>
      <td>⭐ ${c.rating}</td>
      <td>
        <button class="btn-sm danger" data-del="${c.id}">O'chirish</button>
      </td>
    </tr>
  `).join("");
}

function adminAdd() {
  const title = $("#adminTitle").value.trim();

  if (!title) {
    toast("Nomini kiriting!");
    return;
  }

  const newItem = {
    id: Date.now(),
    title,
    type: $("#adminType").value,
    genre: $("#adminGenre").value,
    year: parseInt($("#adminYear").value) || new Date().getFullYear(),
    rating: parseFloat($("#adminRating").value) || 7.0,
    duration: $("#adminDuration").value.trim() || "—",
    poster: $("#adminPoster").value.trim() || "",
    backdrop: $("#adminPoster").value.trim() || "",
    desc: $("#adminDesc").value.trim() || "Tavsif yo'q",
    video: normalizeVideoUrl($("#adminVideo").value.trim())
  };

  content.unshift(newItem);
  Store.set("content", content);

  ["adminTitle", "adminYear", "adminRating", "adminDuration", "adminDesc", "adminVideo", "adminPoster"]
    .forEach(id => $("#" + id).value = "");

  renderAdmin();
  toast("Kontent qo'shildi ✅");
}

function adminDelete(id) {
  if (!confirm("Rostdan ham o'chirmoqchimisiz?")) return;

  content = content.filter(c => c.id !== id);
  Store.set("content", content);

  favorites = favorites.filter(f => f !== id);
  Store.set("favorites", favorites);

  history = history.filter(h => h.id !== id);
  Store.set("history", history);

  renderAdmin();
  toast("O'chirildi");
}

/* =========================================================
   QIDIRUV
========================================================= */
let searchTimeout = null;

function handleSearch(e) {
  const q = e.target.value.trim().toLowerCase();
  clearTimeout(searchTimeout);

  searchTimeout = setTimeout(() => {
    if (!q) {
      showView("home");
      return;
    }

    const results = content.filter(c =>
      c.title.toLowerCase().includes(q) ||
      c.genre.toLowerCase().includes(q)
    );

    showView("catalog");
    catalogFilter = { genre: "Barchasi", type: "all" };
    renderCatalog();
    renderGrid($("#catalogGrid"), results, `"${q}" bo'yicha hech narsa topilmadi`);
  }, 250);
}

/* =========================================================
   HODISALAR
========================================================= */
function bindEvents() {
  $$("#nav button").forEach(b => {
    b.onclick = () => showView(b.dataset.view);
  });

  $("#searchInput").addEventListener("input", handleSearch);

  document.addEventListener("click", e => {
    const favBtn = e.target.closest("[data-fav]");
    if (favBtn) {
      e.stopPropagation();
      toggleFav(parseInt(favBtn.dataset.fav));
      return;
    }

    const delBtn = e.target.closest("[data-del]");
    if (delBtn) {
      adminDelete(parseInt(delBtn.dataset.del));
      return;
    }

    const card = e.target.closest(".card[data-id]");
    if (card) {
      const id = parseInt(card.dataset.id);
      if (currentView !== "player") openDetail(id);
    }
  });

  $("#detailBack").onclick = () => showView("home");

  $("#genreFilters").addEventListener("click", e => {
    const chip = e.target.closest("[data-genre]");
    if (!chip) return;
    catalogFilter.genre = chip.dataset.genre;
    renderCatalog();
  });

  $("#typeFilters").addEventListener("click", e => {
    const chip = e.target.closest("[data-type]");
    if (!chip) return;
    catalogFilter.type = chip.dataset.type;
    renderCatalog();
  });

  $("#profileSave").onclick = saveProfile;
  $("#adminAdd").onclick = adminAdd;
}

/* =========================================================
   ISHGA TUSHIRISH
========================================================= */
function init() {
  bindEvents();
  showView("home");
  renderProfile();
}

init();