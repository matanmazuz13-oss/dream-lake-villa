/* וילה אגם החלומות, נוה זוהר | אתר לדוגמה
   הטקסטים, חוות הדעת והתמונות מהמודעה ב-Weekend */

const photo = (k) => `img/photos/${k}.webp`;
const thumb = (k) => `img/thumbs/${k}.webp`;

// ---------- הגדרות ----------
const BIZ = {
  key: "dream-lake-villa",
  phone: "053-587-8888",   // המספר בכפתור הוואטסאפ של המודעה
  wa: "972535878888",
  name: "וילה אגם החלומות",
  place: "נוה זוהר ים המלח",   // אין כתובת במודעה. כשיש מיקום מדויק: להוסיף lat ו-lng
};

// שם קובץ: [רוחב, גובה, כיתוב לפי מה שרואים בתמונה]
const P = (t) => [1350, 900, t], Q = (t) => [1200, 900, t];
const PHOTOS = {
  "pool-day": Q("הבריכה והג'קוזי מול ים המלח"), "pool-umbrella": P("הבריכה, המסך והשמשייה"), "pool-glass": P("הבריכה ומיטות השיזוף"), "pool-cloud": P("הבריכה ביום מעונן"), "jacuzzi-day": Q("הג'קוזי ליד הבריכה"), "terrace-day": Q("המרפסת והבריכה"), "terrace": P("המרפסת, הבריכה והג'קוזי"), "balcony": P("הכיסאות מול הבריכה"),
  "dusk": P("הבריכה והמסך בשעת ערב"), "night": P("הבריכה בלילה"), "night-terrace": P("המרפסת בלילה"), "glow": P("הספות המוארות"), "night-2": P("הבריכה והמסך בלילה"),
  "kitchen": P("המטבח והמנורה המתפתלת"), "kitchen-2": P("האי במטבח"), "kitchen-dining": P("המטבח ופינת האוכל"), "coffee": P("מכונת הקפה ומקרונים"), "macarons": P("כוס קפה ומקרונים"),
  "living": P("הסלון מול הנוף"), "living-view": P("הסלון והיציאה למרפסת"), "living-wide": P("הסלון ופינת האוכל"), "living-long": P("הסלון לכל אורכו"), "living-light": P("פינת האוכל והסלון ביום"), "living-night": P("הסלון בערב"), "living-night-2": P("השולחן הלבן בסלון"),
  "dining": P("פינת האוכל"), "table": P("השולחן הערוך"), "bedroom": P("חדר שינה"), "bedroom-night": P("חדר שינה עם יציאה למרפסת"), "sign": P("השלט בכניסה"),
};
// מה מוצג על המסך: [שם, תמונה]
const SCREEN = [["הסלון", "living-view"], ["המטבח", "kitchen"], ["חדר השינה", "bedroom"], ["פינת האוכל", "table"], ["הבריכה ביום", "pool-umbrella"], ["המרפסת בלילה", "night-terrace"]];

// הגלריה: [שם, קבוצה]
const GALLERY = [
  ["terrace", "out"], ["kitchen-2", "in"], ["night-2", "out"], ["living-view", "in"], ["jacuzzi-day", "out"], ["bedroom-night", "in"],
  ["pool-umbrella", "out"], ["dining", "in"], ["glow", "out"], ["living-wide", "in"], ["dusk", "out"], ["macarons", "in"],
  ["pool-day", "out"], ["living-night", "in"], ["balcony", "out"], ["kitchen", "in"], ["night", "out"], ["table", "in"],
  ["terrace-day", "out"], ["living-light", "in"], ["pool-glass", "out"], ["bedroom", "in"], ["sign", "out"], ["coffee", "in"],
  ["night-terrace", "out"], ["kitchen-dining", "in"], ["pool-cloud", "out"], ["living-long", "in"], ["living", "in"], ["living-night-2", "in"],
];
const GAL_TABS = [["all", "הכל"], ["out", "בחוץ"], ["in", "בפנים"]];

// חוות דעת מהמודעה ב-Weekend, מילה במילה: [שם, תאריך, כותרת, טקסט]
const REVIEWS = [
  ["ליאל כ.", "11.06.2025", "החוויה הכי טובה שחווינו", "מקום מהמם ברמה הגבוהה ביותר, עיצוב מושלם ונופש ברמה של חול! לא הרגשנו בארץ. השירות היה מושלם"],
  ["ארז אברהם פ.", "17.08.2025", "מקום מדהים הוילה הכי טובה שהיינו בה!", "מיקום מושלם עם כל הפינוקים שצריך פרטיות מוחלטת ברירה כיפית לילדים ומאיה האלופה שדאגה לנו."],
];

// ---------- עזרים ----------
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const waLink = (text) => `https://wa.me/${BIZ.wa}${text ? "?text=" + encodeURIComponent(text) : ""}`;
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const esc = (s) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const pic = (k, size = "") => { const [w, h, c] = PHOTOS[k]; return `<img src="${thumb(k)}" width="${w}" height="${h}" alt="${esc(c)}" loading="lazy" ${size}>`; };

$$("[data-wa]").forEach((a) => { a.href = waLink(a.dataset.wa); a.target = "_blank"; a.rel = "noopener"; });
$$("[data-tel]").forEach((a) => { a.href = "tel:" + BIZ.phone.replace(/-/g, ""); });
const WHERE = BIZ.lat ? `${BIZ.lat},${BIZ.lng}` : encodeURIComponent(BIZ.place);
$("#waze").href = `https://waze.com/ul?${BIZ.lat ? "ll" : "q"}=${WHERE}&navigate=yes`;
$("#gmaps").href = `https://www.google.com/maps/search/?api=1&query=${WHERE}`;

// ---------- the opening: a few photos that fade into each other ----------
(() => {
  const hero = $(".hero"), imgs = $$(".slides img"), nav = $(".dots"), HOLD = 5500, FADE = 1500;
  let cur = 0, want = 0, z = 1, timer = 0, stopped = reduce, seen = true;
  nav.innerHTML = imgs.map((im, i) => `<button type="button" data-i="${i}" aria-label="${esc(im.alt)}"></button>`).join("")
    + (reduce ? "" : `<button type="button" class="hold"><svg viewBox="0 0 24 24" aria-hidden="true"><path class="p1" d="M9 6v12M15 6v12"/><path class="p2" d="M9 6.500v11l8.500-5.500z"/></svg></button>`);
  const hold = $(".hold", nav), dots = $$("[data-i]", nav);
  const mark = (n) => dots.forEach((b, i) => b.setAttribute("aria-pressed", i === n));
  const load = (n) => { const im = imgs[n]; if (im.dataset.src) { im.src = im.dataset.src; delete im.dataset.src; } return im.decode().catch(() => {}); };
  const settle = () => imgs.forEach((im, i) => { im.classList.toggle("on", i === cur); i === cur ? im.removeAttribute("aria-hidden") : im.setAttribute("aria-hidden", "true"); });
  const go = async (n) => {
    want = n; clearTimeout(timer);
    await load(n);
    if (want !== n) return;
    mark(n);
    if (n !== cur) {
      cur = n; const im = imgs[n];
      im.style.zIndex = ++z; im.classList.add("on");       // the new photo fades in over the old one
      if (!reduce) await im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: FADE, easing: "ease-in-out" }).finished;
      if (cur !== n) return;
      settle();
    }
    next();
  };
  const next = () => {
    clearTimeout(timer);
    if (stopped || !seen || document.hidden) return;
    const n = (cur + 1) % imgs.length; load(n);
    timer = setTimeout(() => go(n), HOLD);
  };
  const label = () => { if (hold) { hold.setAttribute("aria-label", stopped ? "המשך החלפת התמונות" : "עצירת החלפת התמונות"); hold.classList.toggle("off", stopped); } };
  nav.addEventListener("click", (e) => {
    const b = e.target.closest("button"); if (!b) return;
    if (b === hold) { stopped = !stopped; label(); next(); } else go(+b.dataset.i);
  });
  let x0 = null, y0 = 0;
  hero.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  hero.addEventListener("touchend", (e) => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.5) go((want + (dx > 0 ? 1 : -1) + imgs.length) % imgs.length);
  });
  document.addEventListener("visibilitychange", next);
  new IntersectionObserver(([e]) => { seen = e.isIntersecting; next(); }).observe(hero);
  mark(0); settle(); label();
})();

// ---------- header + drawer ----------
const io = new IntersectionObserver(([e]) => document.body.classList.toggle("past-hero", !e.isIntersecting), { rootMargin: "-120px 0px 0px" });
io.observe($(".hero h1"));
const drawer = $(".drawer");
const openDrawer = (o) => { drawer.classList.toggle("open", o); document.body.classList.toggle("no-scroll", o); $(".burger").setAttribute("aria-expanded", o); if (o) $(".drawer .x").focus(); };
$(".burger").onclick = () => openDrawer(true);
$(".drawer .x").onclick = () => { openDrawer(false); $(".burger").focus(); };
drawer.addEventListener("click", (e) => { if (e.target === drawer || e.target.closest("a")) openDrawer(false); });
addEventListener("keydown", (e) => { if (e.key !== "Escape") return; if (drawer.classList.contains("open")) openDrawer(false); closeLb(); });

// ---------- a frame with photos that change ----------
const frame = (box, onShow, enter = (im) => im.animate([{ opacity: 0 }, { opacity: 1 }], { duration: 450, easing: "ease" })) => {
  let list = [], at = 0, z = 0;
  const show = async (n) => {
    const me = ++z; at = (n + list.length) % list.length;
    const [w, h, c] = PHOTOS[list[at]], im = new Image(w, h);
    onShow(c, at, list.length);
    im.alt = c; im.src = photo(list[at]);
    await im.decode().catch(() => {});
    if (me !== z) return;
    const old = $$("img", box); box.prepend(...old, im);
    if (old.length && !reduce) await enter(im, box).finished;
    old.forEach((o) => o.remove());
  };
  box.addEventListener("click", (e) => {
    const d = e.target.closest("[data-d]"), zoom = e.target.closest(".zoom");
    if (d) show(at + +d.dataset.d); else if (zoom) openLb(list, at, zoom);
  });
  let x0 = null, y0 = 0;
  box.addEventListener("touchstart", (e) => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive: true });
  box.addEventListener("touchend", (e) => { if (x0 === null) return; const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0; x0 = null; if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5 && list.length > 1) show(at + (dx > 0 ? 1 : -1)); });
  return (l) => { list = l; const s = $(".steps", box); if (s) s.hidden = l.length < 2; show(0); };
};
const near = (el, fn) => new IntersectionObserver(([e], o) => { if (e.isIntersecting) { o.disconnect(); fn(); } }, { rootMargin: "700px" }).observe(el);

$$("[data-open]").forEach((b) => (b.onclick = () => openLb(b.dataset.open.split(","), 0, b)));

// ---------- reviews ----------
if ($(".revs")) $(".revs").innerHTML = REVIEWS.map(([n, d, h, t]) => `<article><h3>${esc(h)}</h3><p>${esc(t)}</p><footer><b>${esc(n)}</b> <span>${esc(d)}</span></footer></article>`).join("");

// ---------- gallery + lightbox ----------
const gal = $(".gal"), FIRST = 10, tabs = $(".gallery .gal-tabs"), moreBtn = $("#more");
let shown = [], expanded = false;
tabs.innerHTML = GAL_TABS.map(([id, t], i) => `<button type="button" data-tab="${id}" aria-pressed="${i === 0}">${t}</button>`).join("");
const drawGal = (tab) => {
  shown = GALLERY.filter((g) => tab === "all" || g[1] === tab).map(([k]) => k);
  const cut = expanded || tab !== "all" ? shown.length : FIRST;
  gal.innerHTML = shown.map((k, i) => `<button type="button" data-i="${i}" ${i >= cut ? "hidden" : ""} aria-label="הגדלה: ${esc(PHOTOS[k][2])}">${pic(k)}</button>`).join("");
  moreBtn.parentElement.hidden = cut >= shown.length;
};
tabs.addEventListener("click", (e) => { const b = e.target.closest("button"); if (!b) return; $$("button", tabs).forEach((x) => x.setAttribute("aria-pressed", x === b)); drawGal(b.dataset.tab); });
moreBtn.onclick = () => { expanded = true; $$(".gal [hidden]").forEach((b) => (b.hidden = false)); moreBtn.parentElement.hidden = true; };
drawGal("all");
gal.addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) openLb(shown, +b.dataset.i, b); });

const lb = $(".lb"), lbImg = $(".lb img"), lbCap = $(".lb figcaption");
let lbList = [], li = 0, lbFrom = null;
function showLb(n) { li = (n + lbList.length) % lbList.length; const k = lbList[li]; lbImg.src = photo(k); lbImg.alt = PHOTOS[k][2]; lbCap.textContent = `${PHOTOS[k][2]} (${li + 1} מתוך ${lbList.length})`; }
function openLb(list, i, from) { lbList = list; lbFrom = from; showLb(i); lb.classList.add("open"); document.body.classList.add("no-scroll"); $(".lb .x").focus(); }
function closeLb() { if (!lb.classList.contains("open")) return; lb.classList.remove("open"); document.body.classList.remove("no-scroll"); lbFrom && lbFrom.focus(); }
$(".lb .x").onclick = closeLb;
$(".lb .pv").onclick = () => showLb(li - 1);
$(".lb .nx").onclick = () => showLb(li + 1);
lb.addEventListener("click", (e) => { if (e.target === lb || e.target.tagName === "FIGURE") closeLb(); });
addEventListener("keydown", (e) => { if (!lb.classList.contains("open")) return; if (e.key === "ArrowLeft") showLb(li + 1); if (e.key === "ArrowRight") showLb(li - 1); });
let lx = null;
lb.addEventListener("touchstart", (e) => (lx = e.touches[0].clientX), { passive: true });
lb.addEventListener("touchend", (e) => { if (lx === null) return; const dx = e.changedTouches[0].clientX - lx; if (Math.abs(dx) > 40) showLb(li + (dx > 0 ? 1 : -1)); lx = null; });

// ---------- date picker for the contact form (opens on click) ----------
const DAY = 864e5;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const parse = (d) => Date.UTC(+d.slice(0, 4), +d.slice(5, 7) - 1, +d.slice(8, 10));
const heDate = (d) => d.split("-").reverse().join(".");
(() => {
  const dp = $(".dp"), root = $(".dp-box", dp), months = $(".cal-months", root), sum = $(".cal-sum", root);
  const ok = $(".dp-ok", root), clr = $(".cal-clear", root);
  const MONTHS = ["ינואר", "פברואר", "מרץ", "אפריל", "מאי", "יוני", "יולי", "אוגוסט", "ספטמבר", "אוקטובר", "נובמבר", "דצמבר"];
  const now = new Date(), first = iso(Date.UTC(now.getFullYear(), now.getMonth(), now.getDate()));
  const last = iso(Date.UTC(now.getFullYear() + 1, now.getMonth(), now.getDate()));
  let y = +first.slice(0, 4), m = +first.slice(5, 7) - 1, cin = null, cout = null, lastFocus, closeT;
  const count = () => (innerWidth <= 700 ? 1 : 2);
  const monthHtml = (yy, mm) => {
    const start = Date.UTC(yy, mm, 1), days = new Date(Date.UTC(yy, mm + 1, 0)).getUTCDate(), pad = new Date(start).getUTCDay();
    let h = `<div class="cal-m"><h3>${MONTHS[mm]} ${yy}</h3><div class="cal-g"><b>א</b><b>ב</b><b>ג</b><b>ד</b><b>ה</b><b>ו</b><b>ש</b>${"<span></span>".repeat(pad)}`;
    for (let i = 0; i < days; i++) {
      const d = iso(start + i * DAY), cls = [], out = d < first || d > last;
      const canOut = cin && !cout && d > cin;
      if (out) cls.push("off");
      if (canOut) cls.push("can-out");
      if (d === cin) cls.push("cin"); if (d === cout) cls.push("cout");
      if (cin && cout && d > cin && d < cout) cls.push("mid");
      h += `<button type="button" data-d="${d}" class="${cls.join(" ")}" ${out ? "disabled" : ""} aria-label="${heDate(d)}" aria-pressed="${d === cin || d === cout}">${i + 1}${d === cin ? "<em>הגעה</em>" : d === cout ? "<em>עזיבה</em>" : ""}</button>`;
    }
    return h + "</div></div>";
  };
  const fill = () => {
    $("#cin").value = cin || ""; $("#cout").value = cout || "";
    $$(".date-field").forEach((b) => {
      const v = b.dataset.dp === "cin" ? cin : cout;
      $("span", b).textContent = v ? heDate(v) : "בחרו תאריך";
      b.classList.toggle("has", !!v);
    });
  };
  const draw = () => {
    let h = "", yy = y, mm = m;
    for (let k = 0; k < count(); k++) { h += monthHtml(yy, mm); mm++; if (mm > 11) { mm = 0; yy++; } }
    months.innerHTML = h;
    $(".cal-prev", root).disabled = `${y}-${String(m + 1).padStart(2, "0")}` <= first.slice(0, 7);
    $(".cal-next", root).disabled = `${yy}-${String(mm + 1).padStart(2, "0")}` > last.slice(0, 7);
    const n = cin && cout ? (parse(cout) - parse(cin)) / DAY : 0;
    sum.innerHTML = !cin ? "" : !cout ? `הגעה: <b>${heDate(cin)}</b>, בחרו תאריך עזיבה`
      : `הגעה: <b>${heDate(cin)}</b>, עזיבה: <b>${heDate(cout)}</b>, ${n === 1 ? "לילה אחד" : n + " לילות"}`;
    ok.hidden = !(cin && cout); clr.hidden = !cin;
    const stIn = $(".st-in", root), stOut = $(".st-out", root);
    stIn.className = "st-in " + (cin ? "done" : "now");
    stOut.className = "st-out " + (cout ? "done" : cin ? "now" : "");
    $("small", stIn).textContent = cin ? heDate(cin) : "בחרו יום";
    $("small", stOut).textContent = cout ? heDate(cout) : cin ? "עכשיו בחרו יום" : "בחרו יום";
    root.classList.toggle("picking-out", !!(cin && !cout));
  };
  const open = (which, from) => {
    lastFocus = from; clearTimeout(closeT);
    if (which === "cin" && cin && cout) { cin = null; cout = null; }   // start over from the arrival day
    if (which === "cout" && cin) cout = null;
    const at = (which === "cout" && cin) || cin || first;
    y = +at.slice(0, 4); m = +at.slice(5, 7) - 1;
    draw(); fill();
    dp.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => dp.classList.add("open"));
    $(".dp-x", root).focus();
  };
  const close = () => {
    clearTimeout(closeT);
    if (cin && !cout) { cin = null; fill(); }   // an arrival day alone is not kept
    dp.classList.remove("open"); if ($(".bk").hidden) document.body.classList.remove("no-scroll");
    setTimeout(() => (dp.hidden = true), 250);
    lastFocus && lastFocus.focus();
  };
  $$(".date-field").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); open(b.dataset.dp, b); }));
  // the label text above each field opens it too
  $$(".form .lbl").forEach((l) => l.addEventListener("click", (e) => { if (!e.target.closest(".date-field")) $(".date-field", l).click(); }));
  months.addEventListener("click", (e) => {
    const b = e.target.closest("button[data-d]"); if (!b || b.disabled) return;
    const d = b.dataset.d;
    if (cin && !cout && d > cin) { cout = d; fill(); draw(); closeT = setTimeout(close, 900); }
    else { cin = d; cout = null; fill(); draw(); const st = $(".st-out", root); st.classList.remove("pulse"); void st.offsetWidth; st.classList.add("pulse"); }
  });
  months.addEventListener("mouseover", (e) => {
    const b = e.target.closest("button[data-d]");
    $$(".pv", months).forEach((x) => x.classList.remove("pv"));
    if (!b || !cin || cout || !b.classList.contains("can-out")) return;
    $$("button[data-d]", months).forEach((x) => { if (x.dataset.d > cin && x.dataset.d <= b.dataset.d) x.classList.add("pv"); });
  });
  months.addEventListener("mouseleave", () => $$(".pv", months).forEach((x) => x.classList.remove("pv")));
  const step = (k) => { m += k * count(); while (m > 11) { m -= 12; y++; } while (m < 0) { m += 12; y--; } draw(); };
  $(".cal-prev", root).onclick = () => step(-1);
  $(".cal-next", root).onclick = () => step(1);
  clr.onclick = () => { clearTimeout(closeT); cin = null; cout = null; fill(); draw(); };
  ok.onclick = close;
  $(".dp-x", root).onclick = close;
  dp.addEventListener("click", (e) => { if (e.target === dp) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && !dp.hidden) close(); });
  let w = innerWidth; addEventListener("resize", () => { if ((w <= 700) !== (innerWidth <= 700)) { w = innerWidth; if (!dp.hidden) draw(); } });
})();

// ---------- "בדיקת זמינות" opens the same form in a dialog ----------
(() => {
  const bk = $(".bk"), box = $(".bk-box", bk), form = $(".form-box"), home = $(".form-home");
  let from = null;
  const open = (a) => {
    from = a;
    home.style.minHeight = home.offsetHeight + "px";       // the page keeps its height while the form is away
    box.appendChild(form);
    bk.hidden = false; document.body.classList.add("no-scroll");
    requestAnimationFrame(() => bk.classList.add("open"));
    $(".bk-x", bk).focus();
  };
  const close = () => {
    if (bk.hidden) return;
    bk.classList.remove("open"); document.body.classList.remove("no-scroll");
    setTimeout(() => { bk.hidden = true; home.appendChild(form); home.style.minHeight = ""; }, 250);
    from && from.focus();
  };
  $$("[data-book]").forEach((a) => a.addEventListener("click", (e) => { e.preventDefault(); open(a); }));
  $(".bk-x", bk).onclick = close;
  bk.addEventListener("click", (e) => { if (e.target === bk) close(); });
  addEventListener("keydown", (e) => { if (e.key === "Escape" && $(".dp").hidden) close(); });
})();

// ---------- form -> WhatsApp ----------
$(".form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const lines = [`שלום, אשמח לבדוק זמינות ב${BIZ.name}`];
  if (f.get("villa")) lines.push("וילה: " + f.get("villa"));
  if (f.get("name")) lines.push("שם: " + f.get("name"));
  if (f.get("cin")) lines.push(`תאריכים: ${heDate(f.get("cin"))}${f.get("cout") ? " עד " + heDate(f.get("cout")) : ""}`);
  if (f.get("adults")) lines.push("מבוגרים: " + f.get("adults"));
  if (f.get("kids")) lines.push("ילדים: " + f.get("kids"));
  if (f.get("msg")) lines.push(f.get("msg"));
  open(waLink(lines.join("\n")), "_blank", "noopener");
});

// ---------- cookie notice ----------
(() => {
  const c = $(".cookie"), KEY = BIZ.key + "-cookies-2";
  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  if (saved) return;
  document.body.classList.add("cookie-open");
  setTimeout(() => { c.hidden = false; requestAnimationFrame(() => c.classList.add("in")); }, 1200);
  const close = (v) => { try { localStorage.setItem(KEY, v); } catch (e) {} c.classList.remove("in"); document.body.classList.remove("cookie-open"); setTimeout(() => (c.hidden = true), 400); };
  $(".ok", c).onclick = () => close("yes");
  $(".no", c).onclick = () => close("no");
})();

// ---------- accessibility ----------
const a11y = $(".a11y");
$(".a11y-btn").onclick = () => { const o = a11y.classList.toggle("open"); $(".a11y-btn").setAttribute("aria-expanded", o); };
$$(".a11y [data-cls]").forEach((b) => (b.onclick = () => { const on = document.body.classList.toggle(b.dataset.cls); b.setAttribute("aria-pressed", on); }));


// ---------- the bar turns solid after the opening photo ----------
new IntersectionObserver(([e]) => $(".head").classList.toggle("solid", !e.isIntersecting), { rootMargin: "-110px 0px 0px" }).observe($(".hero"));

// ---------- the big screen by the pool shows the villa's own photos, and so does its reflection ----------
(() => {
  const sec = $(".screen"), sc = $(".scene"), tv = $(".tv"), wa = $(".water"), ch = $(".ch"), W0 = 640, H0 = 300;
  // corners in the photo, 1348 x 900: the screen, and its reflection turned over
  const TV = [[140.5, 511.7], [389.5, 511.7], [388.2, 625.4], [137, 632.5]], WA = [[133.7, 781], [388.7, 775], [388, 657.5], [135, 666.5]];
  const quad = (w, h, [a, b, c, d]) => {
    const dx1 = b[0] - c[0], dx2 = d[0] - c[0], sx = a[0] - b[0] + c[0] - d[0], dy1 = b[1] - c[1], dy2 = d[1] - c[1], sy = a[1] - b[1] + c[1] - d[1];
    const k = dx1 * dy2 - dx2 * dy1, g = (sx * dy2 - dx2 * sy) / k, m = (dx1 * sy - sx * dy1) / k;
    return `matrix3d(${[(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (d[0] - a[0] + m * d[0]) / h, (d[1] - a[1] + m * d[1]) / h, 0, m / h, 0, 0, 1, 0, a[0], a[1], 0, 1].join(",")})`;
  };
  const fit = () => {
    const W = sec.clientWidth, H = sec.clientHeight, phone = W < 760;
    const k = phone ? Math.max(H / 900, W * .88 / 249) : Math.max(W / 1348, H / 900) * Math.min(1.42, Math.max(1.12, 1500 / W * 1.25));
    const x = Math.min(0, Math.max(W - 1348 * k, W * (phone ? .5 : .27) - 264 * k)), y = Math.min(0, Math.max(H - 900 * k, H * (phone ? .45 : .55) - 572 * k));
    sc.style.transform = `translate(${x}px,${y}px) scale(${k})`;
  };
  tv.style.transform = quad(W0, H0, TV); wa.style.transform = quad(W0, H0, WA);
  addEventListener("resize", fit); fit();

  ch.innerHTML = SCREEN.map(([t], i) => `<button type="button" aria-pressed="${!i}">${esc(t)}</button>`).join("");
  const B = $$("button", ch), T = [$$("img", tv), $$("img", wa)];
  let n = -1, side = 0, timer, own = false;
  const show = (i) => {
    if (i === n) return; n = i; side ^= 1; sec.dataset.n = i;
    B.forEach((b, j) => b.setAttribute("aria-pressed", j === i));
    const src = photo(SCREEN[i][1]), pre = new Image();
    const put = () => { if (n === i) T.forEach((im) => { im[side].src = src; im[side].classList.add("on"); im[side ^ 1].classList.remove("on"); }); };
    pre.onload = put; pre.src = src;
  };
  B.forEach((b, i) => (b.onclick = () => { own = true; clearInterval(timer); show(i); }));
  tv.onclick = () => { own = true; clearInterval(timer); openLb(SCREEN.map(([, k]) => k), n, tv); };
  near(sec, () => show(0));
  if (!reduce) new IntersectionObserver(([e]) => { clearInterval(timer); if (e.isIntersecting && !own) timer = setInterval(() => show((n + 1) % SCREEN.length), 3600); }, { threshold: .4 }).observe(sec);
})();

// ---------- the looped lamp lights up at the bottom of the page ----------
(() => {
  const l = $(".lamp"); if (reduce) return l.classList.add("on");
  new IntersectionObserver(([e], o) => { if (e.isIntersecting) { l.classList.add("on"); o.disconnect(); } }, { threshold: .3 }).observe(l);
})();
