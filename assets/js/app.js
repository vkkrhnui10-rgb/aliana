/* Eliana storefront — shared behaviour: header, mega menu, drawers, cart, quick add, pages. */
(function () {
  "use strict";
  /* accessibility preferences saved by the toolbar are applied before anything else */
  try { (JSON.parse(localStorage.getItem("eliana-a11y") || "[]") || []).forEach(function (k) { if (/^a11y-[a-z0-9]+$/.test(k)) document.documentElement.classList.add(k); }); } catch (e) {}
  function reduced() { return matchMedia("(prefers-reduced-motion: reduce)").matches || document.documentElement.classList.contains("a11y-still"); }
  var D = window.ELIANA, $ = function (s, r) { return (r || document).querySelector(s); },
      $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var page = document.body.getAttribute("data-page") || "";
  var params = new URLSearchParams(location.search);

  /* ---------- icons (drawn for Eliana: one thin 1.2 stroke throughout) ---------- */
  var P = {
    search: '<circle cx="10.8" cy="10.8" r="6.6"/><path d="m15.6 15.6 4.9 4.9"/>',
    bag: '<path d="M5 8.2h14l-1.1 12.3H6.1L5 8.2Z"/><path d="M9 8.2V6.6a3 3 0 0 1 6 0v1.6"/>',
    user: '<circle cx="12" cy="8.4" r="3.9"/><path d="M4.4 20.6c.9-3.7 3.7-5.6 7.6-5.6s6.7 1.9 7.6 5.6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    chev: '<path d="m6 9.5 6 6 6-6"/>',
    expand: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    filter: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
    sort: '<path d="M7 4v16M7 20l-3-3M7 20l3-3"/><path d="M13 6h7M13 11h5M13 16h3"/>',
    left: '<path d="m14.5 6-6 6 6 6"/>',
    right: '<path d="m9.5 6 6 6-6 6"/>',
    menu: '<path d="M4 7h16M4 12h16M10 17h10"/>',
    truck: '<path d="M3 6.8h11v9.4H3zM14 9.8h4l3 3.2v3.2h-7"/><circle cx="7" cy="17.6" r="1.7"/><circle cx="17.4" cy="17.6" r="1.7"/>',
    pin: '<path d="M12 21s-6.6-5.6-6.6-11a6.6 6.6 0 0 1 13.2 0c0 5.4-6.6 11-6.6 11Z"/><circle cx="12" cy="10" r="2.3"/>',
    swap: '<path d="M7 4 3.5 7.5 7 11"/><path d="M3.5 7.5H17a3.5 3.5 0 0 1 0 7h-1"/><path d="m17 20 3.5-3.5L17 13"/><path d="M20.5 16.5H7a3.5 3.5 0 0 1 0-7h1"/>',
    gift: '<path d="M4.5 10.5h15v9.5h-15zM3.5 7.5h17v3h-17zM12 7.5V20"/><path d="M12 7.5c-1.2-2.8-4.8-3.4-4.8-1.4 0 1.2 2 1.4 4.8 1.4Zm0 0c1.2-2.8 4.8-3.4 4.8-1.4 0 1.2-2 1.4-4.8 1.4Z"/>',
    phone: '<path d="M6.6 3.6h3l1.5 4-2 1.3a11 11 0 0 0 6 6l1.3-2 4 1.5v3a2 2 0 0 1-2.2 2A16.4 16.4 0 0 1 4.6 5.8a2 2 0 0 1 2-2.2Z"/>',
    mail: '<rect x="3.5" y="5.5" width="17" height="13"/><path d="m4 6.5 8 6.2 8-6.2"/>',
    "b-ig": '<path d="M7.0301.084c-1.2768.0602-2.1487.264-2.911.5634-.7888.3075-1.4575.72-2.1228 1.3877-.6652.6677-1.075 1.3368-1.3802 2.127-.2954.7638-.4956 1.6365-.552 2.914-.0564 1.2775-.0689 1.6882-.0626 4.947.0062 3.2586.0206 3.6671.0825 4.9473.061 1.2765.264 2.1482.5635 2.9107.308.7889.72 1.4573 1.388 2.1228.6679.6655 1.3365 1.0743 2.1285 1.38.7632.295 1.6361.4961 2.9134.552 1.2773.056 1.6884.069 4.9462.0627 3.2578-.0062 3.668-.0207 4.9478-.0814 1.28-.0607 2.147-.2652 2.9098-.5633.7889-.3086 1.4578-.72 2.1228-1.3881.665-.6682 1.0745-1.3378 1.3795-2.1284.2957-.7632.4966-1.636.552-2.9124.056-1.2809.0692-1.6898.063-4.948-.0063-3.2583-.021-3.6668-.0817-4.9465-.0607-1.2797-.264-2.1487-.5633-2.9117-.3084-.7889-.72-1.4568-1.3876-2.1228C21.2982 1.33 20.628.9208 19.8378.6165 19.074.321 18.2017.1197 16.9244.0645 15.6471.0093 15.236-.005 11.977.0014 8.718.0076 8.31.0215 7.0301.0839m.1402 21.6932c-1.17-.0509-1.8053-.2453-2.2287-.408-.5606-.216-.96-.4771-1.3819-.895-.422-.4178-.6811-.8186-.9-1.378-.1644-.4234-.3624-1.058-.4171-2.228-.0595-1.2645-.072-1.6442-.079-4.848-.007-3.2037.0053-3.583.0607-4.848.05-1.169.2456-1.805.408-2.2282.216-.5613.4762-.96.895-1.3816.4188-.4217.8184-.6814 1.3783-.9003.423-.1651 1.0575-.3614 2.227-.4171 1.2655-.06 1.6447-.072 4.848-.079 3.2033-.007 3.5835.005 4.8495.0608 1.169.0508 1.8053.2445 2.228.408.5608.216.96.4754 1.3816.895.4217.4194.6816.8176.9005 1.3787.1653.4217.3617 1.056.4169 2.2263.0602 1.2655.0739 1.645.0796 4.848.0058 3.203-.0055 3.5834-.061 4.848-.051 1.17-.245 1.8055-.408 2.2294-.216.5604-.4763.96-.8954 1.3814-.419.4215-.8181.6811-1.3783.9-.4224.1649-1.0577.3617-2.2262.4174-1.2656.0595-1.6448.072-4.8493.079-3.2045.007-3.5825-.006-4.848-.0608M16.953 5.5864A1.44 1.44 0 1 0 18.39 4.144a1.44 1.44 0 0 0-1.437 1.4424M5.8385 12.012c.0067 3.4032 2.7706 6.1557 6.173 6.1493 3.4026-.0065 6.157-2.7701 6.1506-6.1733-.0065-3.4032-2.771-6.1565-6.174-6.1498-3.403.0067-6.156 2.771-6.1496 6.1738M8 12.0077a4 4 0 1 1 4.008 3.9921A3.9996 3.9996 0 0 1 8 12.0077"/>',
    "b-fb": '<path d="M9.101 23.691v-7.98H6.627v-3.667h2.474v-1.58c0-4.085 1.848-5.978 5.858-5.978.401 0 .955.042 1.468.103a8.68 8.68 0 0 1 1.141.195v3.325a8.623 8.623 0 0 0-.653-.036 26.805 26.805 0 0 0-.733-.009c-.707 0-1.259.096-1.675.309a1.686 1.686 0 0 0-.679.622c-.258.42-.374.995-.374 1.752v1.297h3.919l-.386 2.103-.287 1.564h-3.246v8.245C19.396 23.238 24 18.179 24 12.044c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.628 3.874 10.35 9.101 11.647Z"/>',
    "b-wa": '<path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>',
    wa: '<path d="M4.4 19.6 5.5 16a8 8 0 1 1 2.9 2.6Z"/><path d="M9.2 8.6c-.4 2.9 2.9 6.4 6 6.1l.7-1.5-1.9-.9-.9.8a4 4 0 0 1-2.3-2.4l.8-.9-.9-1.9Z"/>',
    ig: '<rect x="4" y="4" width="16" height="16" rx="4.6"/><circle cx="12" cy="12" r="3.7"/><circle cx="16.8" cy="7.2" r=".4"/>',
    fb: '<path d="M13.4 20.5v-7.2h2.4l.4-2.8h-2.8V8.7c0-.8.3-1.4 1.4-1.4h1.5V4.8a20 20 0 0 0-2.1-.1c-2.1 0-3.5 1.3-3.5 3.6v2.2H8.4v2.8h2.3v7.2"/>',
    lock: '<rect x="5" y="10.6" width="14" height="9.4"/><path d="M8.2 10.6V8a3.8 3.8 0 0 1 7.6 0v2.6"/>',
    ruler: '<path d="M3.6 15.6 15.6 3.6l4.8 4.8-12 12z"/><path d="m7.2 12 1.6 1.6M9.6 9.6l1.6 1.6M12 7.2l1.6 1.6"/>',
    chev: '<path d="m6 9.5 6 6 6-6"/>',
    leaf: '<path d="M5 19c0-8 5-13 14-14 0 9-5 14-13 14"/><path d="M5 19c2-4 5-7 9-9"/>',
    tag: '<path d="M4 12.2V4h8.2l8 8.2-8 8-8.2-8Z"/><circle cx="8.2" cy="8.2" r="1.3"/>',
    check: '<path d="m5 12.5 4.4 4.4L19 7.4"/>',
    heart: '<path d="M12 19.8s-7.8-4.6-7.8-10a4.4 4.4 0 0 1 7.8-2.8 4.4 4.4 0 0 1 7.8 2.8c0 5.4-7.8 10-7.8 10Z"/>'
  };
  function ic(n, cls) {
    if (n.indexOf("b-") === 0) return '<svg class="icon brand ' + (cls || "") + '" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' + P[n] + "</svg>";
    return '<svg class="icon ' + (cls || "") + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + P[n] + "</svg>";
  }
  window.elIcon = ic;
  document.addEventListener("DOMContentLoaded", function () {
    $$("[data-icon]").forEach(function (el) { el.insertAdjacentHTML("afterbegin", ic(el.getAttribute("data-icon"))); });
  });

  /* ---------- helpers ---------- */
  function money(n) { return n.toLocaleString("he-IL") + " ₪"; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]; }); }
  function byId(id) { return D.products.filter(function (p) { return p.id === id; })[0]; }
  function totalStock(p) { return D.sizes.reduce(function (a, s) { return a + (p.stock[s] || 0); }, 0); }
  var mem = {};
  var store = {
    get: function (k, d) { try { var v = localStorage.getItem(k); return v ? JSON.parse(v) : d; } catch (e) { return k in mem ? mem[k] : d; } },
    set: function (k, v) { mem[k] = v; try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  };
  function toast(msg) {
    var t = $(".toast"); if (!t) { t = document.createElement("div"); t.className = "toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
    t.textContent = msg; t.classList.add("on"); clearTimeout(t._h); t._h = setTimeout(function () { t.classList.remove("on"); }, 2600);
  }

  /* ---------- cart ---------- */
  var cart = store.get("eliana-cart", []);
  function saveCart() { store.set("eliana-cart", cart); renderCartCount(); renderCartDrawer(); if (page === "cart") renderCartPage(); if (page === "checkout") renderCheckout(); }
  function cartCount() { return cart.reduce(function (a, l) { return a + l.q; }, 0); }
  function cartTotal() { return cart.reduce(function (a, l) { var p = byId(l.id); return a + (p ? p.price * l.q : 0); }, 0); }
  function addToCart(id, size) {
    var p = byId(id), line = cart.filter(function (l) { return l.id === id && l.s === size; })[0];
    var max = p.stock[size] || 0;
    if (line) { if (line.q >= max) { toast("אין עוד יחידות במידה הזו"); return; } line.q++; } else cart.push({ id: id, s: size, q: 1 });
    saveCart(); closeAll(); openDrawer("cart");
  }
  function changeQty(i, d) {
    var l = cart[i], p = byId(l.id); l.q += d;
    if (l.q > p.stock[l.s]) { l.q = p.stock[l.s]; toast("זה כל המלאי במידה הזו"); }
    if (l.q <= 0) cart.splice(i, 1);
    saveCart();
  }
  function renderCartCount() { $$(".count[data-cart]").forEach(function (c) { var n = cartCount(); c.textContent = n || ""; c.setAttribute("data-n", n); }); }
  function lineHTML(l, i) {
    var p = byId(l.id); if (!p) return "";
    var unit = l.q > 1 ? '<small>' + money(p.price) + ' ליחידה</small>' : "";
    return '<div class="cart-line"><a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy"></a><div class="cl-body">' +
      '<div class="t"><a href="product.html?id=' + p.id + '">' + esc(p.name) + '</a><button class="rm" data-rm="' + i + '" aria-label="הסרת ' + esc(p.name) + '">' + ic("close", "icon-sm") + "</button></div>" +
      '<div class="meta">מידה ' + l.s + " · " + esc(p.color.name) + "</div>" +
      '<div class="cl-foot"><span class="qty"><button data-q="' + i + '" data-d="-1" aria-label="הורדת יחידה">' + ic("minus", "icon-sm") + "</button><span>" + l.q +
      '</span><button data-q="' + i + '" data-d="1" aria-label="הוספת יחידה">' + ic("plus", "icon-sm") + '</button></span><span class="cl-price">' + money(p.price * l.q) + unit + "</span></div></div></div>";
  }
  function emptyHTML() {
    return '<div class="empty"><img src="assets/brand/orn6.svg" alt="" aria-hidden="true" style="filter:opacity(.45)"><p>הסל עדיין ריק.</p><a class="btn" href="shop.html?c=new">לפריטים החדשים</a></div>' +
      '<div class="empty-recs"><p class="search-hint ymal-h" dir="ltr">YOU MAY ALSO LIKE</p><div class="empty-grid">' + D.products.filter(function (p) { return p.isNew && totalStock(p); }).slice(0, 2).map(function (p) { return '<a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy"><span>' + esc(p.name) + '</span><small>' + money(p.price) + '</small></a>'; }).join("") + '</div></div>';
  }
  function renderCartDrawer() {
    var b = $("#cart-body"), f = $("#cart-foot"); if (!b) return;
    b.innerHTML = cart.length ? cart.map(lineHTML).join("") : emptyHTML();
    f.hidden = !cart.length;
    $("#cart-sub").textContent = money(cartTotal());
    var cc = $("#cart-cnt"); if (cc) cc.textContent = cart.length ? " (" + cart.reduce(function (a, l) { return a + l.q; }, 0) + ")" : "";
    var T = 499, tot = cartTotal(), bar = $("#ship-bar");
    var old = $("#cart-recs"); if (old) old.remove();
    if (cart.length) {
      var inCart = cart.map(function (l) { return l.id; }), recs = D.products.filter(function (p) { return inCart.indexOf(p.id) < 0 && totalStock(p); }).slice(0, 8);
      if (recs.length) {
        var chev = function (d) { return '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="' + (d > 0 ? "M9 5l7 7-7 7" : "M15 5l-7 7 7 7") + '"/></svg>'; };
        var rd = document.createElement("div"); rd.id = "cart-recs"; rd.className = "cart-recs";
        rd.innerHTML = '<p dir="ltr">YOU MAY ALSO LIKE</p><div class="cr-wrap"><button type="button" class="cr-arr cr-back" data-recs="1" aria-label="הקודמים">' + chev(1) + '</button><div class="cr-track">' +
          recs.map(function (p) { return '<a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy"><span>' + esc(p.name) + "</span><small>" + money(p.price) + "</small></a>"; }).join("") +
          '</div><button type="button" class="cr-arr cr-fwd" data-recs="-1" aria-label="הבאים">' + chev(-1) + "</button></div>";
        b.appendChild(rd);
      }
      if (!bar) { bar = document.createElement("div"); bar.id = "ship-bar"; bar.className = "ship-bar"; b.insertBefore(bar, b.firstChild); }
      bar.innerHTML = '<p>' + (tot >= T ? 'המשלוח אליך חינם' : 'עוד <b>' + money(T - tot) + '</b> למשלוח חינם') + '</p><i><u style="width:' + Math.min(100, Math.round(tot / T * 100)) + '%"></u></i>';
    }
  }
  document.addEventListener("click", function (e) {
    var q = e.target.closest("[data-q]"); if (q) { changeQty(+q.getAttribute("data-q"), +q.getAttribute("data-d")); return; }
    var sc = e.target.closest("[data-recs]"); if (sc) { var tr = sc.parentNode.querySelector(".cr-track"); tr.scrollBy({ left: +sc.getAttribute("data-recs") * tr.clientWidth, behavior: "smooth" }); return; }
    var r = e.target.closest("[data-rm]"); if (r) { cart.splice(+r.getAttribute("data-rm"), 1); saveCart(); }
  });

  /* ---------- header & footer ---------- */
  var NAV = [
    { k: "dresses", label: "שמלות" },
    { k: "skirts", label: "חצאיות" },
    { k: "shirts", label: "חולצות" },
    { k: "brand", label: "הסיפור שלנו", links: [["אודות", "about.html"], ["מגזין", "blog.html"], ["מדריכים ומידע שימושי", "guides.html"], ["כרטיס מתנה", "gift-card.html"], ["צור קשר", "contact.html"]], mood: "assets/img/maxi-plaid-front.webp" }
  ];
  function subLinks(n) {
    if (n.links) return n.links;
    var c = D.categories[n.k], out = [["כל ה" + c.name, "shop.html?c=" + n.k]];
    Object.keys(c.subs || {}).forEach(function (s) { out.push([c.subs[s], "shop.html?c=" + n.k + "&s=" + s]); });
    return out;
  }
  function currentKey() {
    if (page === "shop") return params.get("c") || "all";
    if (page === "product") { var p = byId(params.get("id")); return p ? p.cat : ""; }
    if (["about", "blog", "post", "guides", "gift", "contact"].indexOf(page) > -1) return "brand";
    return "";
  }
  function buildHeader() {
    var cur = currentKey();
    var nav = NAV.map(function (n, i) {
      var curA = n.k === cur ? ' aria-current="page"' : "";
      if (n.href) return '<li><a href="' + n.href + '"' + curA + ">" + n.label + "</a></li>";
      var mood = n.mood || D.categories[n.k].mood;
      return '<li data-mega><button type="button" aria-expanded="false" aria-controls="mega-' + i + '"' + curA + ">" + n.label + ic("chev", "chev") + "</button>" +
        '<div class="mega" id="mega-' + i + '"><div class="mega-list">' +
        subLinks(n).map(function (l, j) { return '<a href="' + l[1] + '"' + (j === 0 && !n.links ? ' class="all"' : "") + ">" + l[0] + "</a>"; }).join("") +
        '</div><div class="mega-photo"><img src="' + mood + '" alt="" loading="lazy"><span>' + n.label + "</span></div></div></li>";
    }).join("");
    var msgs = ["ברוכה הבאה ל-Eliana", "משלוח עד הבית, נקודת איסוף או איסוף עצמי", "לא בטוחה במידה? יש מדריך בכל עמוד מוצר"];
    var h = '<a class="skip" href="#main">דילוג לתוכן</a>' +
      '<div class="topbar" role="region" aria-label="הודעות"><button type="button" data-tb="-1" aria-label="ההודעה הקודמת">' + ic("right", "icon-sm") + '</button><div class="msgs" aria-live="polite">' +
      msgs.map(function (m, i) { return '<div class="msg' + (i ? "" : " on") + '">' + m + "</div>"; }).join("") +
      '</div><button type="button" data-tb="1" aria-label="ההודעה הבאה">' + ic("left", "icon-sm") + "</button></div>" +
      '<header class="hdr"><div class="hdr-logo"><a href="index.html" aria-label="Eliana, לדף הבית"><img src="assets/brand/logo.svg" alt="Eliana" width="142" height="44"></a></div>' +
      '<div class="hdr-nav"><div class="hdr-tools"><button class="menu-btn" type="button" data-open="menu" aria-label="תפריט">' + ic("menu") + "</button>" +
      '<button type="button" data-open="search" aria-label="חיפוש">' + ic("search") + "</button></div>" +
      '<nav aria-label="ראשי"><ul class="nav">' + nav + "</ul></nav>" +
      '<a class="mini-logo" href="index.html" aria-label="Eliana, לדף הבית"><img src="assets/brand/logo.svg" alt="Eliana" width="104" height="32"></a>' +
      '<div class="hdr-tools end"><a class="wish-link" href="wishlist.html" aria-label="המועדפים שלי">' + ic("heart") + '<span class="count" data-wish-count></span></a><a class="acct" href="account.html" aria-label="החשבון שלי">' + ic("user") + "</a>" +
      '<button type="button" data-open="cart" aria-label="עגלת קניות">' + ic("bag") + '<span class="count" data-cart></span></button></div></div></header>';
    $("#site-header").outerHTML = h;
    // announcement rotation
    var mi = 0, ms = $$(".topbar .msg");
    function go(d) { ms[mi].classList.remove("on"); mi = (mi + d + ms.length) % ms.length; ms[mi].classList.add("on"); }
    $$("[data-tb]").forEach(function (b) { b.addEventListener("click", function () { go(+b.getAttribute("data-tb")); }); });
    if (!reduced()) setInterval(function () { go(1); }, 5000);
    // mega menus
    $$("[data-mega]").forEach(function (li) {
      var btn = $("button", li), t;
      function set(o) { $$("[data-mega].open").forEach(function (x) { if (x !== li) { x.classList.remove("open"); $("button", x).setAttribute("aria-expanded", "false"); } });
        li.classList.toggle("open", o); btn.setAttribute("aria-expanded", o ? "true" : "false"); }
      li.addEventListener("mouseenter", function () { clearTimeout(t); t = setTimeout(function () { set(true); }, 90); });
      li.addEventListener("mouseleave", function () { clearTimeout(t); t = setTimeout(function () { set(false); }, 160); });
      btn.addEventListener("click", function () { set(!li.classList.contains("open")); });
      li.addEventListener("keydown", function (e) { if (e.key === "Escape") { set(false); btn.focus(); } });
      li.addEventListener("focusout", function (e) { if (!li.contains(e.relatedTarget)) set(false); });
    });
    var hdr = $(".hdr");
    var solidAt = page === "home" ? 50 : 140;
    function onScroll() { hdr.classList.toggle("scrolled", scrollY > solidAt); }
    addEventListener("scroll", onScroll, { passive: true }); onScroll();
  }

  function buildFooter() {
    var col = function (title, links) {
      return '<details class="col" open><summary><h2>' + title + "</h2>" + ic("plus", "icon-sm") + "</summary><ul>" + links.map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + "</a></li>"; }).join("") + "</ul></details>";
    };
    var f = '<footer class="ftr"><div class="wrap"><div class="ftr-top"><div class="ftr-brand"><img src="assets/brand/logo-color.svg" alt="Eliana" width="130" height="40">' +
      '<ul class="ftr-contact"><li><a href="tel:0543435377">054-3435377</a></li><li><a href="mailto:gefencohen.art@gmail.com">gefencohen.art@gmail.com</a></li></ul>' +
      '<div class="social"><a href="https://wa.me/972543435377" aria-label="וואטסאפ" target="_blank" rel="noopener">' + ic("b-wa") + "</a>" +
      '<a href="#" data-social="instagram" aria-label="אינסטגרם">' + ic("b-ig") + '</a><a href="#" data-social="facebook" aria-label="פייסבוק">' + ic("b-fb") + "</a></div></div>" +
      col("שירות לקוחות", [["משלוחים והחזרות", "shipping.html"], ["שאלות נפוצות", "faq.html"], ["מדריך מידות", "guides.html#sizes"], ["צור קשר", "contact.html"]]) +
      col("הסיפור שלנו", [["אודות", "about.html"], ["מגזין", "blog.html"], ["שמירה על הבגד", "guides.html#care"], ["כרטיס מתנה", "gift-card.html"]]) +
      col("החשבון", [["החשבון שלי", "account.html"], ["מועדון לקוחות", "account.html"], ["המועדפים שלי", "wishlist.html"], ["עגלת קניות", "cart.html"]])+
      '</div><div class="ftr-bottom"><span>© ' + new Date().getFullYear() + " Eliana. כל הזכויות שמורות.</span>" +
      '<nav aria-label="מידע משפטי"><a href="terms.html">תקנון</a><a href="privacy.html">מדיניות פרטיות</a><a href="accessibility.html">הצהרת נגישות</a></nav>' +
      '<a href="https://wa.me/972527926282" target="_blank" rel="noopener">עיצוב ופיתוח: הלל רימון</a></div></div></footer>';
    $("#site-footer").outerHTML = f;
    (function () {
      var mq = matchMedia("(max-width:640px)");
      function sync() { $$(".ftr details.col").forEach(function (d) { if (mq.matches) d.removeAttribute("open"); else d.setAttribute("open", ""); }); }
      sync();
      if (mq.addEventListener) mq.addEventListener("change", sync); else if (mq.addListener) mq.addListener(sync);
    })();
  }

  /* ---------- drawers, dialogs ---------- */
  var lastFocus = null;
  /* promo popup: edit the content in data.js (D.popup). Change D.popup.id to show it again to everyone who closed the old one. */
  function popupHTML() {
    var P = D.popup; if (!P || !P.enabled) return "";
    var body = "<h2>" + esc(P.title) + "</h2>" + (P.text ? "<p>" + esc(P.text) + "</p>" : "") +
      (P.code ? '<button type="button" class="pop-code" data-copy="' + esc(P.code) + '"><b dir="ltr">' + esc(P.code) + "</b><span>" + esc(P.codeNote || "לחיצה להעתקה") + "</span></button>" : "");
    if (P.form) body += '<form class="fieldset" data-join><div class="pop-row"><div class="field"><label for="pop-name">שם</label><input id="pop-name" name="name" type="text" autocomplete="given-name"></div><div class="field"><label for="pop-mail">אימייל</label><input id="pop-mail" type="email" required autocomplete="email"></div></div><button class="btn btn-block">' + esc((P.cta && P.cta.label) || "הצטרפות למועדון") + '</button><p class="club-legal">בהצטרפות מאשרים קבלת עדכונים במייל. ניתן לבטל את ההרשמה בכל עת.</p></form>';
    else if (P.cta) body += '<a class="btn btn-block" href="' + esc(P.cta.href) + '">' + esc(P.cta.label) + "</a>";
    return '<div class="modal" id="m-pop" role="dialog" aria-modal="true" aria-label="' + esc(P.title) + '"><div class="modal-box pop"><button class="x" data-close aria-label="סגירה">' + ic("close") + "</button>" +
      '<div class="pop-grid"><div class="pop-img"><img src="' + esc(P.image) + '" alt="" loading="lazy"></div><div class="pop-body">' + body + '<button type="button" class="pop-skip" data-close>' + esc(P.dismiss || "לא עכשיו") + "</button></div></div></div></div>";
  }
  function overlays() {
    var mobileNav = NAV.map(function (n) {
      if (n.href) return '<li><a class="mm-top" href="' + n.href + '">' + n.label + "</a></li>";
      return '<li><details class="acc"><summary>' + n.label + ic("plus") + '</summary><div class="acc-body mm-sub">' +
        subLinks(n).map(function (l) { return '<a href="' + l[1] + '">' + l[0] + "</a>"; }).join("") + "</div></details></li>";
    }).join("");
    var html = '<div class="scrim" data-close></div>' +
      '<aside class="drawer start" id="d-search" role="dialog" aria-modal="true" aria-label="חיפוש"><div class="drawer-head"><h2>חיפוש</h2><button class="x" data-close aria-label="סגירה">' + ic("close") + "</button></div>" +
      '<div class="drawer-body"><label class="search-field">' + ic("search") + '<span class="sr-only">מה את מחפשת?</span><input id="q" type="search" placeholder="מה את מחפשת?" autocomplete="off"></label>' +
      '<div id="search-out"></div></div></aside>' +
      '<aside class="drawer end" id="d-cart" role="dialog" aria-modal="true" aria-label="עגלת קניות"><div class="drawer-head"><h2>עגלת קניות<span class="cnt" id="cart-cnt"></span></h2><button class="x" data-close aria-label="סגירה">' + ic("close") + "</button></div>" +
      '<div class="drawer-body" id="cart-body"></div><div class="drawer-foot" id="cart-foot"><div class="sum-row"><span>סה״כ לפריטים:</span><span id="cart-sub"></span></div>' +
      '<a class="btn btn-block cart-pay" href="checkout.html">לתשלום</a></div></aside>' +
      '<aside class="drawer start" id="d-menu" role="dialog" aria-modal="true" aria-label="תפריט"><div class="drawer-head"><img src="assets/brand/logo.svg" alt="Eliana" style="height:30px;width:auto"><button class="x" data-close aria-label="סגירה">' + ic("close") + "</button></div>" +
      '<div class="drawer-body"><ul class="mm">' + mobileNav + '</ul><div class="mm-foot"><a href="account.html">' + ic("user", "icon-sm") + 'החשבון שלי</a><a href="contact.html">' + ic("mail", "icon-sm") + 'צור קשר</a></div>' +
      '<a class="mm-photo" href="shop.html?c=new"><img src="assets/img/mm-three.webp" alt="" loading="lazy"><span>לקולקציה החדשה</span></a>' +
      '<div class="mm-social"><a href="#" data-social="instagram" aria-label="אינסטגרם">' + ic("b-ig") + '</a><a href="#" data-social="facebook" aria-label="פייסבוק">' + ic("b-fb") + '</a></div></div></aside>' +
      '<div class="modal" id="m-quick" role="dialog" aria-modal="true" aria-label="הוספה מהירה"><div class="modal-box"><button class="x" data-close aria-label="סגירה">' + ic("close") + '</button><div id="quick-body"></div></div></div>' +
      '<div class="modal" id="m-notify" role="dialog" aria-modal="true" aria-label="עדכון על מלאי"><div class="modal-box notify-box"><button class="x" data-close aria-label="סגירה">' + ic("close") + '</button><div id="notify-body"></div></div></div>' +
      '<div class="modal" id="m-sizes" role="dialog" aria-modal="true" aria-label="מדריך מידות"><div class="modal-box" style="width:min(720px,100%)"><button class="x" data-close aria-label="סגירה">' + ic("close") + "</button>" + sizeGuideHTML() + "</div></div>" +
      popupHTML();
    document.body.insertAdjacentHTML("beforeend", html);
    $$(".pop-body .orn").forEach(function (o) { o.style.width = "34px"; });
    document.addEventListener("click", function (e) {
      var o = e.target.closest("[data-open]"); if (o) { e.preventDefault(); closeAll(); openDrawer(o.getAttribute("data-open")); return; }
      if (e.target.closest("[data-close]") || e.target.classList.contains("modal")) closeAll();
      var cp = e.target.closest("[data-copy]"); if (cp) { var cv = cp.getAttribute("data-copy"); try { navigator.clipboard.writeText(cv); } catch (x) {} toast("הקוד הועתק: " + cv); return; }
      var sg = e.target.closest("[data-sizeguide]"); if (sg) { e.preventDefault(); openModal("sizes"); }
      var hb = e.target.closest("[data-wish]"); if (hb) { e.preventDefault(); wishToggle(hb.getAttribute("data-wish")); return; }
      var qa = e.target.closest("[data-quick]"); if (qa) { e.preventDefault(); openQuick(qa.getAttribute("data-quick")); }
      var nl = e.target.closest("[data-notify]"); if (nl) { e.preventDefault(); openNotify(nl.getAttribute("data-notify"), nl.getAttribute("data-nsize")); }
    });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") closeAll(); });
    $("#q").addEventListener("input", runSearch);
    document.addEventListener("submit", function (e) {
      if (e.target.matches("[data-stock]")) { e.preventDefault(); var f = e.target, list = store.get("eliana-stock", []); list.push({ id: f.getAttribute("data-stock"), size: f.getAttribute("data-nsize"), name: f.elements.name.value.trim(), email: f.elements.email.value.trim() }); store.set("eliana-stock", list); $("#notify-body").innerHTML = '<h2>תודה!</h2><p class="muted">רשמנו את הפרטים.</p>'; return; }
      if (e.target.matches("[data-join]")) { e.preventDefault(); try { var sb = store.get("eliana-subs") || []; var nm = e.target.querySelector("[name=name]"), ml = e.target.querySelector("input[type=email]"); sb.push({ name: nm ? nm.value.trim() : "", email: ml ? ml.value.trim() : "", at: Date.now() }); store.set("eliana-subs", sb); } catch (x) {} store.set("eliana-pop", (D.popup && D.popup.id) || 1); closeAll(); e.target.reset(); toast("נרשמת למועדון. תודה!"); }
    });
  }
  function trapOpen(el) { lastFocus = document.activeElement; $(".scrim").classList.add("on"); el.classList.add("on"); document.documentElement.style.overflow = "hidden";
    setTimeout(function () { var f = $("input[type=search]", el) || $(".x", el); if (f) f.focus({ preventScroll: true }); }, 60); }
  function openDrawer(k) { if (k === "cart") renderCartDrawer(); if (k === "search") runSearch.call($("#q")); trapOpen($("#d-" + k)); }
  function openModal(k) { closeAll(true); trapOpen($("#m-" + k)); }
  function closeAll(keep) {
    $$(".drawer.on,.modal.on").forEach(function (x) { x.classList.remove("on"); });
    var s = $(".scrim"); if (s) s.classList.remove("on"); document.documentElement.style.overflow = "";
    if (!keep && lastFocus && lastFocus.focus) { try { lastFocus.focus(); } catch (e) {} }
  }
  function anyOpen() { return !!$(".drawer.on,.modal.on"); }
  /* ---------- smart search ---------- */
  function norm(s) { return String(s).toLowerCase().replace(/[֑-ׇ"'״׳.,!?()]/g, "").replace(/ך/g, "כ").replace(/ם/g, "מ").replace(/ן/g, "נ").replace(/ף/g, "פ").replace(/ץ/g, "צ").trim(); }
  function stem(w) { w = norm(w); if (w.length > 4) w = w.replace(/(ות|ים)$/, ""); if (w.length > 3) w = w.replace(/[הת]$/, ""); return w; }
  function words(s) { return norm(s).split(/[\s\-\/]+/).filter(Boolean); }
  function wordMatch(tok, word) { var t = stem(tok), w = stem(word); return w.indexOf(t) === 0 || norm(word).indexOf(norm(tok)) === 0; }
  function textMatch(q, text) { var qs = words(q), ws = words(text); return qs.length && qs.every(function (t) { return ws.some(function (w) { return wordMatch(t, w); }); }); }
  function productText(p) { var c = D.categories[p.cat], subs = (p.subs || []).map(function (k) { return c.subs && c.subs[k] || ""; }).join(" "); return p.name + " " + c.name + " " + subs + " " + p.color.name + (p.isNew ? " חדש" : "") + (p.oldPrice ? " מבצע" : ""); }
  function matchProducts(q) {
    return D.products.filter(function (p) { return textMatch(q, productText(p)); })
      .sort(function (a, b) { var oa = totalStock(a) ? 0 : 1, ob = totalStock(b) ? 0 : 1; return oa - ob || a.rank - b.rank; });
  }
  var vocab = null;
  function buildVocab() {
    var v = [];
    Object.keys(D.categories).forEach(function (k) {
      if (k === "new" || k === "all") return; var c = D.categories[k]; v.push({ t: c.name, u: "shop.html?c=" + k, w: 3 });
      if (c.subs) Object.keys(c.subs).forEach(function (s) { v.push({ t: subTitle(c, s), u: "shop.html?c=" + k + "&s=" + s, w: 2 }); });
    });
    D.products.forEach(function (p) { v.push({ t: p.name, u: "product.html?id=" + p.id, w: 1 }); });
    var seen = {}; D.products.forEach(function (p) { if (!seen[p.color.name]) { seen[p.color.name] = 1; v.push({ t: p.color.name, u: "shop.html?q=" + encodeURIComponent(p.color.name), w: 0 }); } });
    v.push({ t: "מבצעים", u: "shop.html?q=" + encodeURIComponent("מבצע"), w: 1 });
    return v;
  }
  function hl(label, q) {
    var qs = words(q);
    return label.split(/(\s+)/).map(function (w) {
      if (!w.trim()) return w;
      var hit = qs.filter(function (t) { return wordMatch(t, w); })[0];
      if (!hit) return esc(w);
      var n = Math.min(w.length, Math.max(norm(hit).length, stem(hit).length));
      return "<b>" + esc(w.slice(0, n)) + "</b>" + esc(w.slice(n));
    }).join("");
  }
  function recent() { return store.get("eliana-recent", []); }
  function addRecent(q) { q = q.trim(); if (!q) return; var r = recent().filter(function (x) { return x !== q; }); r.unshift(q); store.set("eliana-recent", r.slice(0, 5)); }
  function popularHTML() { return ""; }
  function srCard(p) { return '<a class="sr-card" href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="" loading="lazy"><b>' + esc(p.name) + "</b><span>" + (p.oldPrice ? "<s>" + money(p.oldPrice) + "</s> " : "") + money(p.price) + "</span></a>"; }
  function srRow(p, v) { return '<a class="sr-row" href="product.html?id=' + p.id + '" data-save="' + esc(v) + '"><img src="' + p.images[0] + '" alt="" loading="lazy"><span class="sr-t"><b>' + hl(p.name, v) + '</b><span>' + (p.oldPrice ? "<s>" + money(p.oldPrice) + "</s> " : "") + money(p.price) + "</span></span></a>"; }
  function runSearch() {
    var raw = (this && this.value != null ? this.value : $("#q").value), v = raw.trim(), out = $("#search-out");
    if (!v) { out.innerHTML = popularHTML(); return; }
    var res = matchProducts(v), html = "";
    if (res.length) {
      html += '<p class="search-hint">' + res.length + (res.length === 1 ? " מוצר" : " מוצרים") + '</p><div class="sr-list">' + res.slice(0, 6).map(function (p) { return srRow(p, v); }).join("") + "</div>";
      html += '<a class="btn sr-all" href="shop.html?q=' + encodeURIComponent(v) + '" data-save="' + esc(v) + '">לכל התוצאות (' + res.length + ")</a>";
    } else {
      html += '<p class="search-hint">לא מצאנו “' + esc(v) + '”. אולי יעניין אותך:</p><div class="sr-grid">' + D.products.filter(function (p) { return p.isNew && totalStock(p); }).slice(0, 4).map(srCard).join("") + "</div>";
    }
    out.innerHTML = html;
  }
  document.addEventListener("click", function (e) {
    var qb = e.target.closest("button[data-sq]"); if (qb && qb.closest("#search-out")) { var inp = $("#q"); inp.value = qb.getAttribute("data-sq"); runSearch.call(inp); inp.focus(); return; }
    var sv = e.target.closest("[data-save]"); if (sv) addRecent(sv.getAttribute("data-save"));
  });
  document.addEventListener("keydown", function (e) {
    var inp = $("#q"); if (!inp || !e.target.closest || !e.target.closest("#d-search")) return;
    var items = $$(".sr-row, .sr-card, .sr-all"), i = items.indexOf(document.activeElement);
    if (e.key === "ArrowDown") { e.preventDefault(); (items[i + 1] || items[0]) && (items[i + 1] || items[0]).focus(); }
    else if (e.key === "ArrowUp" && i >= 0) { e.preventDefault(); (i === 0 ? inp : items[i - 1]).focus(); }
    else if (e.key === "Enter" && e.target === inp && inp.value.trim()) { e.preventDefault(); addRecent(inp.value); location.href = "shop.html?q=" + encodeURIComponent(inp.value.trim()); }
  });

  /* ---------- size picker (hang-tag) ---------- */
  function tagHTML(p, uid) {
    return '<div class="tag"><div class="tag-head"><span>מידה: <b data-sel>לא נבחרה</b></span><button type="button" class="link" data-sizeguide>מדריך מידות</button></div>' +
      '<div class="sizes" role="radiogroup" aria-label="בחירת מידה">' + D.sizes.map(function (s) {
        var out = !(p.stock[s] > 0);
        return '<button type="button" class="size' + (out ? " out" : "") + '" role="radio" aria-checked="false" data-size="' + s + '"' + (out ? ' aria-disabled="true" title="אזל במידה הזו"' : "") + ">" + s + "</button>";
      }).join("") + "</div></div>";
  }
  function notifyLink(p, size) { return '<button type="button" class="notify-link" data-notify="' + p.id + '" data-nsize="' + size + '">רוצה להיות ראשונה לדעת כשהמלאי מתעדכן?</button>'; }
  function openNotify(id, size) {
    var p = byId(id); if (!p) return;
    $("#notify-body").innerHTML = '<h2>נעדכן אותך</h2><p class="muted">' + esc(p.name) + (size ? " · מידה " + size : "") + '</p>' +
      '<form class="notify-form" data-stock="' + p.id + '" data-nsize="' + size + '"><label class="sr-only" for="nt-name">שם</label><input id="nt-name" name="name" placeholder="שם" required autocomplete="name">' +
      '<label class="sr-only" for="nt-mail">אימייל</label><input id="nt-mail" name="email" type="email" placeholder="כתובת אימייל" required autocomplete="email"><button class="btn btn-block">עדכנו אותי</button></form>';
    openModal("notify");
  }
  function bindBuy(root, p) {
    var chosen = null, btn = $("[data-add]", root), st = $(".stock", root), sel = $("[data-sel]", root), all = totalStock(p);
    function upd() {
      if (!all) { btn.disabled = true; btn.textContent = "אזל מהמלאי"; st.innerHTML = "הפריט אזל כרגע" + notifyLink(p, ""); st.className = "stock ok"; return; }
      btn.disabled = false;
      btn.innerHTML = chosen ? "הוספה לסל" : "בחרי מידה";
      var n = chosen ? p.stock[chosen] : 0;
      st.className = "stock" + (chosen && n > 2 ? " ok" : "");
      st.textContent = !chosen ? "" : n === 1 ? "נשארה יחידה אחרונה במידה הזו" : n <= 2 ? "נשארו רק " + n + " יחידות במידה הזו" : "במלאי. יוצא למשלוח תוך כמה ימי עסקים";
    }
    $$(".size", root).forEach(function (b) {
      b.addEventListener("click", function () {
        if (b.classList.contains("out")) { st.className = "stock"; st.innerHTML = "מידה " + b.dataset.size + " אזלה כרגע" + notifyLink(p, b.dataset.size); return; }
        $$(".size", root).forEach(function (x) { x.setAttribute("aria-checked", "false"); });
        b.setAttribute("aria-checked", "true"); chosen = b.dataset.size; sel.textContent = chosen; upd();
      });
    });
    btn.addEventListener("click", function () {
      if (!chosen) { st.className = "stock"; st.textContent = "בחרי מידה כדי להוסיף לסל"; var f = $(".size:not(.out)", root); if (f) f.focus(); return; }
      addToCart(p.id, chosen);
    });
    upd();
  }
  function openQuick(id) {
    var p = byId(id);
    $("#quick-body").innerHTML = '<div class="qa-grid"><div class="qa-img"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '"></div><div class="qa-info">' +
      "<div><h2>" + esc(p.name) + '</h2><p class="price" style="margin-top:6px">' + money(p.price) + "</p></div>" +
      '<div class="buy-row"><span class="muted">צבע: ' + esc(p.color.name) + '</span><span class="swatches"><i class="sw on" style="background:' + p.color.hex + '"></i></span></div>' +
      tagHTML(p) + '<p class="stock"></p><button class="btn btn-block" data-add></button><a class="link" href="product.html?id=' + p.id + '" style="align-self:flex-start">לפרטים המלאים</a></div></div>';
    bindBuy($("#quick-body"), p); openModal("quick");
  }

  function sizeGuideHTML() {
    return '<div class="sg"><h2>מדריך מידות</h2><p class="note">כך מודדים נכון: סרט מדידה רך, צמוד לגוף בלי להדק, מעל בגד דק.</p>' +
      '<div class="sg-measure"><div><b>חזה</b><span>בנקודה הרחבה ביותר, כשהסרט ישר מאחור.</span></div><div><b>מותן</b><span>בנקודה הצרה ביותר, מעל הטבור.</span></div>' +
      '<div><b>ירכיים</b><span>בנקודה הרחבה ביותר, כשהרגליים צמודות.</span></div><div><b>אורך</b><span>מהכתף ועד המקום שבו תרצי שהבגד ייגמר.</span></div></div>' +
      '<table class="sg-table"><caption class="sr-only">טבלת מידות</caption><thead><tr><th scope="col">מידה</th><th scope="col">חזה</th><th scope="col">מותן</th><th scope="col">ירכיים</th></tr></thead><tbody>' +
      D.sizes.map(function (s) { return '<tr><th scope="row">' + s + "</th><td>—</td><td>—</td><td>—</td></tr>"; }).join("") +
      '</tbody></table><p class="sg-note">המידות בס״מ יעודכנו לפי טבלת המידות של Eliana. בין שתי מידות? כתבי לנו בוואטסאפ ונעזור לבחור.</p></div>';
  }

  /* ---------- product card ---------- */
  function wishSet(w) { try { localStorage.setItem("eliana-wish", JSON.stringify(w)); } catch (x) {} }
  function renderWishCount() { var n = wishGet().length; $$("[data-wish-count]").forEach(function (c) { c.textContent = n || ""; c.setAttribute("data-n", n); }); }
  function wishToggle(id) {
    id = String(id); var w = wishGet(), i = w.indexOf(id); if (i < 0) w.push(id); else w.splice(i, 1); wishSet(w);
    $$('[data-wish="' + id + '"]').forEach(function (b) { b.classList.toggle("on", i < 0); b.setAttribute("aria-pressed", i < 0); });
    renderWishCount(); if (page === "wishlist") wishlist();
  }
  function wishlist() {
    var g = $("#wish-grid"); if (!g) return;
    var items = wishGet().map(byId).filter(Boolean);
    g.innerHTML = items.length ? items.map(card).join("") : '<div class="empty wish-empty"><img src="assets/brand/orn6.svg" alt="" aria-hidden="true" style="filter:opacity(.45)"><p>עוד לא שמרת פריטים.</p><p class="muted">לחיצה על הלב בכל פריט שומרת אותו כאן.</p><a class="btn" href="shop.html?c=new">לפריטים החדשים</a></div>';
    g.classList.toggle("is-empty", !items.length);
    var sub = $(".page-head p"); if (sub) sub.textContent = items.length ? (items.length === 1 ? "פריט אחד שמור" : items.length + " פריטים שמורים") + ", במקום אחד." : "הפריטים ששמרת, במקום אחד.";
    var more = $("#wish-more"); if (more) more.remove();
    if (items.length) g.insertAdjacentHTML("afterend", '<div class="wish-more" id="wish-more"><a class="btn btn-ghost" href="shop.html?c=all">להמשך קנייה</a></div>');
    $$("[data-icon]", g).forEach(function (el) { if (!el.firstChild) el.insertAdjacentHTML("afterbegin", ic(el.getAttribute("data-icon"))); });
    $$(".rv", g).forEach(function (el) { el.classList.add("in"); });
  }
  function wishGet() { try { return JSON.parse(localStorage.getItem("eliana-wish") || "[]"); } catch (x) { return []; } }
  function sm(u) { return u.replace(/\.webp$/, "-s.webp"); }
  function card(p) {
    var two = p.images.length > 1, out = !totalStock(p);
    return '<article class="card rv"><a class="card-media" href="product.html?id=' + p.id + '">' +
      '<img class="main' + (two ? "" : " solo") + '" src="' + p.images[0] + '" srcset="' + sm(p.images[0]) + ' 480w, ' + p.images[0] + ' 1000w" sizes="(max-width:980px) 50vw, 25vw" decoding="async" alt="' + esc(p.name) + '" loading="lazy" width="320" height="480">' +
      (two ? '<img class="alt" src="' + p.images[1] + '" srcset="' + sm(p.images[1]) + ' 480w, ' + p.images[1] + ' 1000w" sizes="(max-width:980px) 50vw, 25vw" decoding="async" alt="" loading="lazy" width="320" height="480">' : "") +
      '<button class="wish' + (wishGet().indexOf(String(p.id)) > -1 ? " on" : "") + '" type="button" data-wish="' + p.id + '" aria-pressed="' + (wishGet().indexOf(String(p.id)) > -1) + '" aria-label="שמירה למועדפים: ' + esc(p.name) + '">' + ic("heart") + "</button>" +
      (out ? '<span class="badge out">אזל</span>' : p.oldPrice ? "" : p.isNew ? '<span class="badge">NEW</span>' : "") + "</a>" +
      '<div class="card-info"><a class="card-name" href="product.html?id=' + p.id + '">' + esc(p.name) + "</a>" +
      (out ? "" : '<button class="card-add" type="button" data-quick="' + p.id + '" aria-label="הוספה מהירה: ' + esc(p.name) + '">' + ic("plus") + "</button>") +
      (p.oldPrice
        ? '<span class="card-price has-sale"><s class="was">' + money(p.oldPrice) + '</s><span class="sale-box"><b>' + money(p.price) + '</b><span><bdi dir="ltr">-' + Math.round((1 - p.price / p.oldPrice) * 100) + "%</bdi>" + (D.saleEnd ? ' · עד <bdi dir="ltr">' + esc(D.saleEnd) + "</bdi>" : "") + "</span></span></span>"
        : '<span class="card-price">' + money(p.price) + "</span>") + "</div></article>";
  }
  window.elCard = card;

  /* ---------- pages ---------- */
  function fill(sel, list) { var el = $(sel); if (el) el.innerHTML = list.map(card).join(""); }
  function home() {
    var news = D.products.filter(function (p) { return p.isNew; });
    // mostly full-price items, with at most one sale item
    fill("#row-new", news.filter(function (p) { return !p.oldPrice; }).slice(0, 3).concat(news.filter(function (p) { return p.oldPrice; })).slice(0, 4));
    // the collection on the home page: four of each category under its name, at most one sale item each
    var strip = $("#strip");
    if (strip) strip.innerHTML = ["dresses", "skirts", "shirts"].map(function (c) {
      var l = D.products.filter(function (p) { return p.cat === c && ["e1", "e2"].indexOf(p.id) < 0 && totalStock(p); });
      var full = l.filter(function (p) { return !p.oldPrice; }), sale = l.filter(function (p) { return p.oldPrice; });
      return '<div class="st-group"><a class="st-cat" href="shop.html?c=' + c + '">' + D.categories[c].name + '</a><div class="strip-row">' + full.slice(0, 3).concat(sale.slice(0, 1), full.slice(3), sale.slice(1)).slice(0, 4).map(function (p) {
        return '<a href="product.html?id=' + p.id + '"><span class="st-pic"><img src="' + p.images[0] + '" alt="" loading="lazy" decoding="async"></span><span class="st-name">' + esc(p.name) + '</span><span class="st-price">' +
          (p.oldPrice ? '<s><span class="sr-only">מחיר קודם </span>' + money(p.oldPrice) + '</s> <b><span class="sr-only">מחיר מבצע </span>' + money(p.price) + "</b>" : money(p.price)) + "</span></a>";
      }).join("") + "</div></div>";
    }).join("");
    fill("#row-dresses", ["k1", "k2", "k3", "w271111"].map(byId).filter(Boolean));
    fill("#pair", D.products.slice(0, 2));
    (function () {
      var hero = $(".hero"); if (!hero) return;
      var sl = $$(".hero-slide", hero), dots = $$(".hero-dots button", hero), i = 0, t;
      if (sl.length < 2) return;
      function go(n) { i = (n + sl.length) % sl.length; sl.forEach(function (x, j) { x.classList.toggle("is-on", j === i); }); dots.forEach(function (d, j) { d.classList.toggle("on", j === i); d.setAttribute("aria-selected", j === i ? "true" : "false"); }); }
      function play() { stop(); if (reduced()) return; t = setInterval(function () { go(i + 1); }, 6500); }
      function stop() { clearInterval(t); }
      dots.forEach(function (d, j) { d.addEventListener("click", function () { go(j); play(); }); });
      hero.addEventListener("mouseenter", stop); hero.addEventListener("mouseleave", play);
      $$("img[loading=lazy]", hero).forEach(function (m) { m.loading = "eager"; });
      play();
    })();
    var v = $(".hero-media[data-video]");
    if (v && v.getAttribute("data-video") && !reduced()) {
      var vid = document.createElement("video"); vid.muted = true; vid.loop = true; vid.autoplay = true; vid.playsInline = true;
      vid.poster = $("img", v).currentSrc || $("img", v).src; vid.src = v.getAttribute("data-video"); vid.setAttribute("aria-hidden", "true");
      vid.addEventListener("canplay", function () { v.replaceChild(vid, $("picture", v) || $("img", v)); }, { once: true });
      vid.load();
    }
  }
  function subTitle(c, s) { var n = c.subs[s]; return n === c.name || n.indexOf(c.name) === 0 ? n : c.name + " " + n; }
  function shop() {
    var c = params.get("c") || "all", s = params.get("s"), cat = D.categories[c] || D.categories.all, sizeF = null, sort = "rank";
    if (!D.categories[c]) c = "all";
    document.title = (s && cat.subs && cat.subs[s] ? subTitle(cat, s) : cat.name) + " | Eliana";
    var qs = (params.get("q") || "").trim();
    $("#shop-title").textContent = qs ? "תוצאות עבור “" + qs + "”" : s && cat.subs && cat.subs[s] ? subTitle(cat, s) : cat.name;
    $("#shop-desc").textContent = qs ? "" : cat.desc;
    if (qs) document.title = "חיפוש: " + qs + " | Eliana";
    $("#crumb-cur").textContent = qs ? "חיפוש" : cat.name;
    var links = [];
    if (cat.subs) { links.push(["הכל", "shop.html?c=" + c, !s]); Object.keys(cat.subs).forEach(function (k) { links.push([cat.subs[k], "shop.html?c=" + c + "&s=" + k, s === k]); }); }
    else ["dresses", "skirts", "shirts"].forEach(function (k) { links.push([D.categories[k].name, "shop.html?c=" + k, k === c]); });
    var lh = links.map(function (l) { return '<a href="' + l[1] + '"' + (l[2] ? ' aria-current="page"' : "") + ">" + l[0] + "</a>"; }).join("");
    $("#subnav").innerHTML = lh;
    // phones: tune the gap so the last visible link is cut in half, which shows the row scrolls
    function hintScroll() {
      var nav = $("#subnav"); if (!nav) return; nav.style.gap = "";
      if (innerWidth > 980) return;
      var items = $$("a", nav), W = nav.clientWidth, pad = parseFloat(getComputedStyle(nav).paddingInlineStart) || 0, best = null;
      var avail = W - pad;
      for (var g = 30; g >= 14; g--) {
        var x = 0, frac = null;
        for (var i = 0; i < items.length; i++) {
          var w = items[i].offsetWidth;
          if (x + w > avail) { frac = (avail - x) / w; break; }
          x += w + g;
        }
        if (frac === null) continue;
        var d = Math.abs(frac - 0.45); if (!best || d < best.d) best = { g: g, d: d };
      }
      if (best) nav.style.gap = best.g + "px";
    }
    hintScroll(); addEventListener("resize", hintScroll);
    function inScope(p) {
      if (qs && !textMatch(qs, productText(p))) return false;
      if (c === "new" && !p.isNew) return false;
      if (c !== "new" && c !== "all" && p.cat !== c) return false;
      if (s && p.subs.indexOf(s) < 0) return false;
      return true;
    }
    var F = { sizes: [], colors: [], min: null, max: null, sale: false, nw: false }, B = { lo: 0, hi: 0 };
    function pActive() { return (F.min !== null && F.min > B.lo) || (F.max !== null && F.max < B.hi); }
    function activeN() { return F.sizes.length + F.colors.length + (pActive() ? 1 : 0) + (F.sale ? 1 : 0) + (F.nw ? 1 : 0); }
    function buildPanel() {
      var sc = D.products.filter(inScope), seen = {}, cols = [];
      var sizes = D.sizes.filter(function (z) { return sc.some(function (p) { return p.stock[z] > 0; }); });
      sc.forEach(function (p) { if (!seen[p.color.name]) { seen[p.color.name] = 1; cols.push(p.color); } });
      var pr = sc.map(function (p) { return p.price; }); B.lo = pr.length ? Math.floor(Math.min.apply(null, pr) / 10) * 10 : 0; B.hi = pr.length ? Math.ceil(Math.max.apply(null, pr) / 10) * 10 : 0;
      var h = '<div class="fg fg-cat"><b>' + (cat.subs ? "סוג" : "קטגוריה") + '</b><div class="filters">' + links.map(function (l) { return '<a class="chip" href="' + l[1] + '"' + (l[2] ? ' aria-current="page" aria-pressed="true"' : "") + ">" + l[0] + "</a>"; }).join("") + "</div></div>";
      if (sizes.length) h += '<div class="fg"><b>מידה</b><div class="filters">' + sizes.map(function (z) { return '<button type="button" class="chip" aria-pressed="false" data-fs="' + z + '">' + z + "</button>"; }).join("") + "</div></div>";
      if (cols.length > 1) h += '<div class="fg"><b>צבע</b><div class="swatches">' + cols.map(function (k) { return '<button type="button" class="sw" aria-pressed="false" data-fc="' + esc(k.name) + '" title="' + esc(k.name) + '" aria-label="' + esc(k.name) + '"><i style="background:' + k.hex + '"></i></button>'; }).join("") + "</div></div>";
      if (B.hi > B.lo) h += '<div class="fg fg-price"><b>מחיר <span id="f-pr" class="f-pr"></span></b><div class="rng"><input type="range" id="r-min" min="' + B.lo + '" max="' + B.hi + '" step="10" value="' + B.lo + '" aria-label="מחיר מינימלי"><input type="range" id="r-max" min="' + B.lo + '" max="' + B.hi + '" step="10" value="' + B.hi + '" aria-label="מחיר מקסימלי"><i class="rng-t"><u id="rng-u"></u></i></div></div>';
      h += '<div class="fg"><b>עוד</b><div class="filters"><button type="button" class="chip" aria-pressed="false" data-ft="sale">במבצע</button><button type="button" class="chip" aria-pressed="false" data-ft="nw">חדש באתר</button></div></div>';
      h += '<div class="fp-foot"><button type="button" class="link" id="f-clear">ניקוי הכול</button><button type="button" class="btn fp-apply" id="f-apply"></button></div>';
      $("#filter-panel").innerHTML = h;
      if (!$("#af")) { var af = document.createElement("div"); af.id = "af"; af.className = "af"; af.hidden = true; $("#filter-panel").parentNode.insertBefore(af, $("#filter-panel").nextSibling); }
    }
    buildPanel();
    function paintF() {
      $$("[data-fs]").forEach(function (x) { x.setAttribute("aria-pressed", F.sizes.indexOf(x.dataset.fs) > -1 ? "true" : "false"); });
      $$("[data-fc]").forEach(function (x) { x.setAttribute("aria-pressed", F.colors.indexOf(x.dataset.fc) > -1 ? "true" : "false"); });
      $$("[data-ft]").forEach(function (x) { x.setAttribute("aria-pressed", F[x.dataset.ft] ? "true" : "false"); });
      var lo = F.min === null ? B.lo : F.min, hi = F.max === null ? B.hi : F.max, rmn = $("#r-min"), rmx = $("#r-max");
      if (rmn) { rmn.value = lo; rmx.value = hi; $("#f-pr").textContent = "₪" + lo + " – ₪" + hi; var sp = B.hi - B.lo || 1; $("#rng-u").style.cssText = "left:" + ((lo - B.lo) / sp * 100) + "%;right:" + (100 - (hi - B.lo) / sp * 100) + "%"; }
      var n = activeN(); $("#f-n").textContent = n ? "(" + n + ")" : "";
      var chips = F.sizes.map(function (z) { return ["מידה " + z, "s:" + z]; }).concat(F.colors.map(function (k) { return [k, "c:" + k]; }));
      if (pActive()) chips.push(["₪" + lo + " – ₪" + hi, "p"]); if (F.sale) chips.push(["במבצע", "t:sale"]); if (F.nw) chips.push(["חדש באתר", "t:nw"]);
      var af = $("#af"); af.hidden = !chips.length;
      af.innerHTML = chips.map(function (x) { return '<button type="button" class="af-c" data-rm="' + esc(x[1]) + '">' + esc(x[0]) + ic("close", "icon-sm") + "</button>"; }).join("") + (chips.length > 1 ? '<button type="button" class="link" data-clear>ניקוי הכול</button>' : "");
    }
    function resetF() { F.sizes = []; F.colors = []; F.min = null; F.max = null; F.sale = false; F.nw = false; paintF(); list(); }
    var shown = 0, step = 8, curL = [], moIO = null;
    function loadMore() {
      if (shown >= curL.length) return;
      var g = $("#shop-grid"), before = shown, mo = $("#more");
      shown = Math.min(curL.length, shown + step);
      g.insertAdjacentHTML("beforeend", curL.slice(before, shown).map(card).join(""));
      $$(".card:nth-of-type(4n+1) img", g).forEach(function (m) { m.sizes = "(max-width:760px) 100vw, 640px"; });
      if (mo) { mo.hidden = shown >= curL.length; if (mo.hidden) mo.innerHTML = ""; else if (moIO) { moIO.unobserve(mo); moIO.observe(mo); } }
      reveal();
    }
    function list(keep) {
      if (!keep) shown = 0;
      var L = D.products.filter(function (p) {
        if (qs && !textMatch(qs, productText(p))) return false;
        if (c === "new" && !p.isNew) return false;
        if (c !== "new" && c !== "all" && p.cat !== c) return false;
        if (s && p.subs.indexOf(s) < 0) return false;
        if (F.sizes.length && !F.sizes.some(function (z) { return p.stock[z] > 0; })) return false;
        if (F.colors.length && F.colors.indexOf(p.color.name) < 0) return false;
        if (F.min !== null && p.price < F.min) return false;
        if (F.max !== null && p.price > F.max) return false;
        if (F.sale && !p.oldPrice) return false;
        if (F.nw && !p.isNew) return false;
        return true;
      });
      L.sort(function (a, b) {
        var oa = totalStock(a) ? 0 : 1, ob = totalStock(b) ? 0 : 1; if (oa !== ob) return oa - ob;
        if (sort === "up") return a.price - b.price; if (sort === "down") return b.price - a.price;
        if (sort === "new") return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0) || a.rank - b.rank; return a.rank - b.rank;
      });
      $("#count").textContent = L.length + (L.length === 1 ? " פריט" : " פריטים");
      var ap = $("#f-apply"); if (ap) ap.textContent = L.length ? "הצגת " + L.length + (L.length === 1 ? " פריט" : " פריטים") : "אין פריטים";
      var g = $("#shop-grid");
      if (!L.length) {
        g.innerHTML = '<div class="shop-empty"><img src="assets/brand/orn6.svg" alt="" aria-hidden="true" style="width:42px;margin:0 auto 16px;opacity:.5">' +
          (activeN() ? "<p>לא נמצאו פריטים שמתאימים לסינון.</p><button class=\"link\" type=\"button\" data-clear>ניקוי הסינון</button>"
                 : c === "skirts" ? "<p>החצאיות בדרך אלינו. בינתיים אפשר להציץ בשמלות.</p><a class=\"link\" href=\"shop.html?c=dresses\">לשמלות</a>"
                 : "<p>אין כרגע פריטים בקטגוריה הזו.</p><a class=\"link\" href=\"shop.html?c=all\">לכל הפריטים</a>") + "</div>";
      } else {
        step = +params.get("pp") || (innerWidth > 980 ? 12 : 8);
        if (!("IntersectionObserver" in window)) shown = L.length;
        if (shown < step) shown = step;
        curL = L;
        g.innerHTML = L.slice(0, shown).map(card).join("");
        var mo = $("#more");
        if (!mo) {
          mo = document.createElement("div"); mo.id = "more"; mo.className = "more"; g.parentNode.insertBefore(mo, g.nextSibling);
          if ("IntersectionObserver" in window) { moIO = new IntersectionObserver(function (es) { if (es[0].isIntersecting) loadMore(); }, { rootMargin: "700px 0px" }); moIO.observe(mo); }
        }
        mo.hidden = shown >= L.length;
        mo.innerHTML = mo.hidden ? "" : '<span class="more-dot" aria-hidden="true"></span>';
        if (moIO) { moIO.unobserve(mo); moIO.observe(mo); }
      }
      reveal();
    }
    $("#sort").addEventListener("change", function () { sort = this.value; list(); });
    function tog(arr, v) { var i = arr.indexOf(v); if (i > -1) arr.splice(i, 1); else arr.push(v); }
    var fb = $("#filter-btn"), fp = $("#filter-panel");
    var fbt = $(".fb-t", fb); if (fbt) fbt.textContent = "הצגת סינון"; var so = $("#sort option"); if (so) so.textContent = "סידור ברירת מחדל";
    fb.addEventListener("click", function () { var o = fp.hidden; fp.hidden = !o; fb.setAttribute("aria-expanded", o ? "true" : "false"); if (fbt) fbt.textContent = o ? "הסתרת סינון" : "הצגת סינון"; });
    fp.addEventListener("click", function (e) {
      var t = e.target.closest("button"); if (!t) return;
      if (t.dataset.fs) tog(F.sizes, t.dataset.fs); else if (t.dataset.fc) tog(F.colors, t.dataset.fc); else if (t.dataset.ft) F[t.dataset.ft] = !F[t.dataset.ft];
      else if (t.id === "f-clear") { resetF(); return; }
      else if (t.id === "f-apply") { fp.hidden = true; fb.setAttribute("aria-expanded", "false"); $("#shop-grid").scrollIntoView({ behavior: "smooth", block: "start" }); return; }
      else return;
      paintF(); list();
    });
    fp.addEventListener("input", function (e) {
      var t = e.target; if (t.id !== "r-min" && t.id !== "r-max") return;
      var lo = +$("#r-min").value, hi = +$("#r-max").value;
      if (lo > hi) { if (t.id === "r-min") lo = hi; else hi = lo; }
      F.min = lo; F.max = hi; if (lo <= B.lo) F.min = null; if (hi >= B.hi) F.max = null;
      paintF(); list();
    });
    document.addEventListener("click", function (e) {
      var r = e.target.closest("[data-rm]"); if (r && r.closest("#af")) { var k = r.dataset.rm, v = k.slice(2);
        if (k.charAt(0) === "s") F.sizes.splice(F.sizes.indexOf(v), 1); else if (k.charAt(0) === "c") F.colors.splice(F.colors.indexOf(v), 1); else if (k === "p") { F.min = null; F.max = null; } else F[v] = false; paintF(); list(); return; }
      if (e.target.closest("[data-clear]") && (e.target.closest("#af") || e.target.closest("#shop-grid"))) resetF();
    });
    paintF();
    list();
  }
  function product() {
    var p = byId(params.get("id")) || D.products[0], cat = D.categories[p.cat];
    document.title = p.name + " | Eliana";
    $("#crumb-cat").textContent = cat.name; $("#crumb-cat").href = "shop.html?c=" + p.cat; $("#crumb-cur").textContent = p.name;
    $("#gallery").innerHTML = p.images.map(function (src, i) { return '<figure><img src="' + src + '" alt="' + esc(p.name) + (i ? " – מבט נוסף" : "") + '"' + (i ? ' loading="lazy"' : "") + "></figure>"; }).join("");
    $("#dots").innerHTML = p.images.length > 1 ? p.images.map(function (_, i) { return "<i" + (i ? "" : ' class="on"') + "></i>"; }).join("") : "";
    var g = $("#gallery");
    var th = $("#thumbs");
    function drawThumbs(list, name) { th.innerHTML = list.length > 1 ? list.map(function (src, i) { return '<button type="button" role="tab" class="th' + (i ? "" : " on") + '" data-i="' + i + '" aria-label="תמונה ' + (i + 1) + '" aria-selected="' + (i ? "false" : "true") + '"><img src="' + src.replace(/\.webp$/, "-s.webp") + '" onerror="this.onerror=null;this.src=\'' + src + '\'" alt="" loading="lazy"></button>'; }).join("") : ""; th.hidden = list.length < 2; $("#tcol").hidden = list.length < 2; setTimeout(arrows, 0); }
    function arrows() { var ov = th.scrollHeight > th.clientHeight + 2; $$(".t-arr").forEach(function (a) { a.style.visibility = ov ? "visible" : "hidden"; }); }
    $$(".t-arr").forEach(function (a) { a.innerHTML = ic("chev"); a.addEventListener("click", function () { th.scrollBy({ top: +a.dataset.t * th.clientHeight * .8, behavior: "smooth" }); }); });
    addEventListener("resize", arrows);
    function syncThumbs(i) { $$(".th", th).forEach(function (t, j) { t.classList.toggle("on", i === j); t.setAttribute("aria-selected", i === j ? "true" : "false"); }); var cur = $(".th.on", th); if (cur && th.scrollHeight > th.clientHeight) th.scrollTo({ top: cur.offsetTop - 8, behavior: "smooth" }); }
    drawThumbs(p.images, p.name);
    var gi = 0, n = p.images.length, gc = $("#g-count");
    gc.textContent = n > 1 ? "1 / " + n : ""; if (n < 2) gc.style.display = "none";
    g.addEventListener("scroll", function () { gi = Math.round(Math.abs(g.scrollLeft) / g.clientWidth); syncThumbs(gi); $$("#dots i").forEach(function (d, j) { d.classList.toggle("on", gi === j); }); if (n > 1) gc.textContent = (gi + 1) + " / " + n; }, { passive: true });
    function go(d) { gi = Math.max(0, Math.min(n - 1, gi + d)); g.scrollTo({ left: -gi * g.clientWidth * (getComputedStyle(g).direction === "rtl" ? 1 : -1), behavior: "smooth" }); }
    th.addEventListener("click", function (e) { var t = e.target.closest(".th"); if (!t) return; go(+t.dataset.i - gi); });
    $$(".g-nav").forEach(function (bt) { if (n < 2) bt.style.display = "none"; bt.addEventListener("click", function () { go(bt.dataset.d === "n" ? 1 : -1); }); });
    function openZoom(src) { var z = $("#zoom"); z.innerHTML = '<button type="button" class="zoom-x" aria-label="סגירה">' + ic("close") + '</button><img src="' + src + '" alt="">'; z.classList.add("on"); }
    g.addEventListener("click", function (e) { var im = e.target.closest("img"); if (!im) return; openZoom(im.src); });
    $("#g-expand").addEventListener("click", function () { var ims = $$("#gallery img"); openZoom((ims[gi] || ims[0]).src); });
    $("#zoom").addEventListener("click", function () { this.classList.remove("on"); });
    var b = $("#buy");
    b.innerHTML = '<div class="pdp-top"><h1>' + esc(p.name) + '</h1><p class="model">דגם: ' + esc((p.sku || ("EL-" + String(p.id).toUpperCase()))) + '</p><p class="price">' + (p.oldPrice ? '<s>' + money(p.oldPrice) + '</s>' : "") + "<span>" + money(p.price) + "</span></p>" +
      '<button class="pdp-wish' + (wishGet().indexOf(String(p.id)) > -1 ? " on" : "") + '" type="button" data-wish="' + p.id + '" aria-label="שמירה למועדפים">' + ic("heart") + "</button></div>" +
      '<div class="color-row"><b>צבע<span class="muted cname"> · ' + esc(p.color.name) + '</span></b><span class="swatches">' + (p.colors || [p.color]).map(function (c, i) { return '<button type="button" class="sw' + (i ? "" : " on") + '" data-ci="' + i + '" style="background:' + c.hex + '" title="' + esc(c.name) + '" aria-label="' + esc(c.name) + '"></button>'; }).join("") + '</span></div>' +
      tagHTML(p) + '<p class="stock" aria-live="polite"></p><button class="btn btn-block" data-add></button><p class="ship-note">משלוח חינם בקנייה מעל ₪499</p>' +
      '<a class="help-wa" href="https://wa.me/972543435377?text=' + encodeURIComponent('היי, יש לי שאלה על ' + p.name) + '" target="_blank" rel="noopener">' + ic("wa") + 'לא בטוחה במידה? כתבי לנו בוואטסאפ</a>' +
      (function () {
        function row(icon, title, body, open) { return '<details class="acc"' + (open ? " open" : "") + '><summary><span class="acc-t">' + ic(icon, "acc-i") + title + "</span>" + ic("chev", "acc-c") + '</summary><div class="acc-body">' + body + "</div></details>"; }
        return '<div class="acc-list acc-plus">' +
          row("tag", "תיאור", "<p>" + esc(p.desc) + "</p><p>הדוגמנית בצילום לובשת מידה S.</p>", false) +
          row("leaf", "הרכב הבד והוראות טיפול", '<p>הוראות הכביסה מופיעות על התווית. כמה הרגלים קטנים ישמרו על הבגד יפה לאורך זמן, ותמצאי אותם ב<a href="guides.html#care">מדריך השמירה על הבגד</a>.</p>', false) +
          row("truck", "משלוחים והחזרות", '<p>שליח עד הבית, נקודת איסוף קרובה או איסוף עצמי מהעסק.</p><p>החלפות והחזרות לפי המדיניות שלנו. כל הפרטים בעמוד <a href="shipping.html">משלוחים והחזרות</a>.</p>', false) +
          "</div>";
      })();
    bindBuy(b, p);
    b.addEventListener("click", function (e) {
      var sw = e.target.closest("[data-ci]"); if (!sw || !p.colors) return;
      var c = p.colors[+sw.dataset.ci];
      $$(".sw", b).forEach(function (x) { x.classList.toggle("on", x === sw); });
      $(".cname", b).textContent = " · " + c.name;
      g.innerHTML = c.images.map(function (src, i) { return '<figure><img src="' + src + '" alt="' + esc(p.name + " – " + c.name) + (i ? " – מבט נוסף" : "") + '"></figure>'; }).join("");
      drawThumbs(c.images, p.name); g.scrollLeft = 0; gi = 0; if (n > 1) gc.textContent = "1 / " + n; $$("#dots i").forEach(function (d, j) { d.classList.toggle("on", !j); });
    });
    // sticky add-to-cart bar (phones)
    var sb = document.createElement("div"); sb.className = "sticky-buy"; sb.id = "sticky-buy"; sb.setAttribute("role", "region"); sb.setAttribute("aria-label", "קנייה מהירה");
    sb.innerHTML = '<div class="sb-info"><b>' + esc(p.name) + "</b><span>" + money(p.price) + '</span></div><button type="button" class="btn" data-sb>בחירת מידה</button>';
    document.body.appendChild(sb);
    var mainBtn = $("[data-add]", b), sbBtn = $("[data-sb]", sb);
    function chosenSize() { return $(".size[aria-checked=true]", b); }
    function syncSb() { sbBtn.textContent = !totalStock(p) ? "אזל מהמלאי" : chosenSize() ? "הוספה לסל" : "בחירת מידה"; sbBtn.disabled = !totalStock(p); }
    b.addEventListener("click", function () { setTimeout(syncSb, 0); }); syncSb();
    sbBtn.addEventListener("click", function () { if (chosenSize()) { mainBtn.click(); } else { var t = $(".tag", b); t.scrollIntoView({ behavior: "smooth", block: "center" }); mainBtn.click(); } });
    if ("IntersectionObserver" in window) {
      new IntersectionObserver(function (es) { var e = es[0]; sb.classList.toggle("on", !e.isIntersecting && e.boundingClientRect.top < 0); }, { threshold: 0 }).observe(mainBtn);
    }
    var rel = D.products.filter(function (x) { return x.id !== p.id && x.cat === p.cat; }).concat(D.products.filter(function (x) { return x.id !== p.id && x.cat !== p.cat; })).slice(0, 4);
    fill("#related", rel);
  }
  function renderCartPage() {
    var b = $("#cart-page"); if (!b) return;
    if (!cart.length) { $("#cart-wrap").innerHTML = emptyHTML(); return; }
    var save = 0;
    b.innerHTML = '<div class="cr cr-head" aria-hidden="true"><span></span><span></span><span>מוצר</span><span>מחיר</span><span>כמות</span><span>סכום ביניים</span></div>' + cart.map(function (l, i) {
      var p = byId(l.id); if (!p) return "";
      if (p.oldPrice) save += (p.oldPrice - p.price) * l.q;
      var link = 'product.html?id=' + p.id;
      return '<div class="cr"><button class="rm" data-rm="' + i + '" aria-label="הסרת ' + esc(p.name) + '">' + ic("close", "icon-sm") + "</button>" +
        '<a class="cr-img" href="' + link + '"><img src="' + p.images[0] + '" alt="' + esc(p.name) + '" loading="lazy"></a>' +
        '<div class="cr-name"><a href="' + link + '">' + esc(p.name) + "</a><span>מידה " + l.s + " · " + esc(p.color.name) + "</span></div>" +
        '<div class="cr-price" data-l="מחיר">' + (p.oldPrice ? '<s>' + money(p.oldPrice) + "</s> " : "") + money(p.price) + "</div>" +
        '<div class="cr-qty"><span class="qty"><button data-q="' + i + '" data-d="-1" aria-label="הורדת יחידה">' + ic("minus", "icon-sm") + "</button><span>" + l.q + '</span><button data-q="' + i + '" data-d="1" aria-label="הוספת יחידה">' + ic("plus", "icon-sm") + "</button></span></div>" +
        '<div class="cr-sub" data-l="סכום ביניים">' + money(p.price * l.q) + "</div></div>";
    }).join("");
    $("#cp-sub").textContent = money(cartTotal()); $("#cp-total").textContent = money(cartTotal());
    var sv = $("#cp-save"); if (sv) { sv.hidden = !save; $("#cp-save-v").textContent = money(save); }
  }
  function renderCheckout() {
    var m = $("#co-lines"); if (!m) return;
    if (!cart.length) { m.innerHTML = '<p class="note">הסל ריק. <a class="link" href="shop.html?c=all">לחנות</a></p>'; }
    else m.innerHTML = cart.map(function (l) { var p = byId(l.id); return '<div class="mini-line"><img src="' + p.images[0] + '" alt=""><div>' + esc(p.name) + "<span>מידה " + l.s + " · כמות " + l.q + "</span></div><b style=\"font-weight:400\">" + money(p.price * l.q) + "</b></div>"; }).join("");
    $("#co-sub").textContent = money(cartTotal()); $("#co-total").textContent = money(cartTotal());
  }
  function checkout() {
    renderCheckout();
    var addr = $("#addr");
    $$("input[name=ship]").forEach(function (r) { r.addEventListener("change", function () { addr.hidden = r.value !== "home" || !r.checked; $$("#addr input").forEach(function (i) { i.required = !addr.hidden; }); }); });
    $("#co-form").addEventListener("submit", function (e) {
      e.preventDefault();
      var f = e.currentTarget; if (!cart.length) { toast("הסל ריק"); return; }
      if (!f.reportValidity()) return;
      confirmOrder(f);
    });
  }
  /* order confirmation (demo: replace with the Brainerce order result after payment) */
  function confirmOrder(f) {
    var lines = cart.map(function (l) { var p = byId(l.id); return '<div class="mini-line"><img src="' + p.images[0] + '" alt=""><div>' + esc(p.name) + "<span>מידה " + l.s + " · כמות " + l.q + "</span></div><b style=\"font-weight:400\">" + money(p.price * l.q) + "</b></div>"; }).join("");
    var total = money(cartTotal()), num = "EL-" + String(Math.floor(10000 + Math.random() * 89999));
    var name = esc(($("#fn").value || "").trim()), mail = esc(($("#em").value || "").trim());
    var ship = ($("input[name=ship]:checked") || {}).value;
    var shipTxt = ship === "pickup" ? "איסוף עצמי מהעסק. ניצור קשר בוואטסאפ לתיאום מועד." : ship === "point" ? "נקודת איסוף. נשלח אליך קישור לבחירת נקודה." : "משלוח עד הבית.";
    cart.splice(0); store.set("eliana-cart", cart); renderCartCount(); renderCartDrawer();
    var w = $("#co-form").closest(".wrap");
    w.innerHTML = '<section class="conf" aria-labelledby="conf-h"><img class="orn" src="assets/brand/orn1.svg" alt="" width="44" height="44">' +
      '<h1 id="conf-h">ההזמנה התקבלה</h1>' +
      '<p class="conf-lead">' + (name ? "תודה, " + name + ". " : "תודה. ") + "קיבלנו את ההזמנה ונתחיל להכין אותה בקרוב.</p>" +
      '<p class="conf-num">מספר הזמנה <b dir="ltr">' + num + "</b></p>" +
      '<div class="conf-box"><div class="mini-lines">' + lines + '</div><div class="sum-row total"><span>סה״כ</span><span>' + total + "</span></div></div>" +
      '<ul class="conf-next"><li>אישור והחשבונית ישלחו ל-' + mail + "</li><li>" + shipTxt + "</li><li>החלפות והחזרות לפי מדיניות האתר, בקלות.</li></ul>" +
      '<div class="conf-act"><a class="btn" href="shop.html?c=all">להמשך קנייה</a><a class="link" href="index.html">לדף הבית</a></div>' +
      '<p class="note conf-demo">תצוגה בלבד. אחרי החיבור ל-Brainerce כאן יופיע מספר ההזמנה האמיתי.</p></section>';
    document.title = "ההזמנה התקבלה | Eliana"; window.scrollTo(0, 0);
    var h = $("#conf-h"); h.setAttribute("tabindex", "-1"); h.focus({ preventScroll: true });
  }
  /* ---------- account dashboard (demo data: replace with Brainerce customer + orders) ---------- */
  function account() {
    var root = $("#acc-root"); if (!root) return;
    var KEY = "eliana-user", loginHTML = root.innerHTML;
    var DEMO = [
      { n: "EL-10482", d: "28.11.2026", st: "בדרך אלייך", k: "ship", it: [["k1", "M", 1]] },
      { n: "EL-10317", d: "09.11.2026", st: "נמסרה", k: "done", it: [["k1", "S", 1]] }
    ];
    function user() { try { return JSON.parse(localStorage.getItem(KEY) || "null"); } catch (x) { return null; } }
    function bindAuth() {
      var lf = $("#login-form"), rf = $("#reg-form");
      if (lf) lf.addEventListener("submit", function (e) { e.preventDefault(); var m = $("#l-e").value.trim(); store.set(KEY, { name: m.split("@")[0] || "לקוחה", email: m }); draw(); });
      if (rf) rf.addEventListener("submit", function (e) { e.preventDefault(); store.set(KEY, { name: $("#r-n").value.trim() || "לקוחה", email: $("#r-e").value.trim() }); draw(); });
    }
    function lines(o) {
      return o.it.map(function (x) { var p = byId(x[0]); return p ? '<div class="ao-line"><img src="' + p.images[0] + '" alt="" loading="lazy"><div><a href="product.html?id=' + p.id + '">' + esc(p.name) + "</a><span>מידה " + x[1] + " · כמות " + x[2] + "</span></div><b>" + money(p.price * x[2]) + "</b></div>" : ""; }).join("");
    }
    function total(o) { return o.it.reduce(function (a, x) { var p = byId(x[0]); return a + (p ? p.price * x[2] : 0); }, 0); }
    function order(o) {
      return '<article class="acc-card ao"><header><div><b dir="ltr">' + o.n + "</b><span>" + o.d + '</span></div><span class="chip-st ' + o.k + '">' + o.st + "</span></header>" + lines(o) +
        '<footer><span>סה״כ</span><b>' + money(total(o)) + "</b></footer></article>";
    }
    function draw() {
      var u = user();
      if (!u) { root.innerHTML = loginHTML; bindAuth(); var h = $(".page-head"); if (h) h.hidden = false; return; }
      var h2 = $(".page-head"); if (h2) h2.hidden = true;
      var wl = wishGet().map(byId).filter(Boolean);
      root.innerHTML = '<section class="dash"><header class="acc-head"><div><h1>שלום, ' + esc(u.name) + '</h1><p>חברת מועדון Eliana</p></div><button type="button" class="link" id="acc-out">יציאה</button></header>' +
        '<div class="acc-grid"><nav class="acc-nav" aria-label="האזור האישי">' + [["ov", "סקירה"], ["orders", "הזמנות"], ["profile", "פרטים"], ["wish", "המועדפים"]].map(function (t, i) { return '<button type="button" data-tab="' + t[0] + '" aria-pressed="' + (i === 0) + '">' + t[1] + "</button>"; }).join("") + "</nav>" +
        '<div class="acc-body">' +
        '<div class="acc-panel" data-p="ov"><div class="acc-stats"><div class="acc-card"><span>הזמנות</span><b>' + DEMO.length + '</b></div><div class="acc-card"><span>מועדפים</span><b>' + wl.length + '</b></div><div class="acc-card"><span>הטבת מועדון</span><b class="sm">10% להזמנה הבאה</b></div></div>' +
        '<h2>ההזמנה האחרונה</h2>' + order(DEMO[0]) + '<button type="button" class="link" data-tab="orders">לכל ההזמנות</button></div>' +
        '<div class="acc-panel" data-p="orders" hidden><h2>ההזמנות שלי</h2>' + DEMO.map(order).join("") + "</div>" +
        '<div class="acc-panel" data-p="profile" hidden><h2>פרטים וכתובות</h2><form class="acc-card acc-form" id="acc-form"><div class="f2"><div class="field"><label for="a-n">שם</label><input id="a-n" value="' + esc(u.name) + '"></div><div class="field"><label for="a-e">אימייל</label><input id="a-e" type="email" value="' + esc(u.email || "") + '"></div></div>' +
        '<div class="field"><label for="a-p">טלפון</label><input id="a-p" type="tel" autocomplete="tel"></div><h3>כתובת למשלוח</h3><div class="f2"><div class="field"><label for="a-c">עיר</label><input id="a-c"></div><div class="field"><label for="a-s">רחוב ומספר</label><input id="a-s"></div></div><button class="btn">שמירה</button></form></div>' +
        '<div class="acc-panel" data-p="wish" hidden><h2>המועדפים</h2>' + (wl.length ? '<div class="acc-wish">' + wl.map(function (p) { return '<a href="product.html?id=' + p.id + '"><img src="' + p.images[0] + '" alt="" loading="lazy"><span>' + esc(p.name) + "</span><small>" + money(p.price) + "</small></a>"; }).join("") + '</div><a class="link" href="wishlist.html">לכל המועדפים</a>' : '<p class="muted">עוד לא שמרת פריטים.</p>') + "</div>" +
        "</div></div></section>";
      function tab(k) { $$("[data-p]", root).forEach(function (x) { x.hidden = x.getAttribute("data-p") !== k; }); $$(".acc-nav [data-tab]", root).forEach(function (b) { b.setAttribute("aria-pressed", b.getAttribute("data-tab") === k); }); }
      root._tab = tab;
      $("#acc-out").addEventListener("click", function () { localStorage.removeItem(KEY); draw(); });
      $("#acc-form").addEventListener("submit", function (e) { e.preventDefault(); toast("הפרטים נשמרו (תצוגה בלבד)"); });
    }
    root.addEventListener("click", function (e) { var b = e.target.closest("[data-tab]"); if (b && root._tab) root._tab(b.getAttribute("data-tab")); });
    draw();
  }
  function genericForms() {
    $$("form[data-demo]").forEach(function (f) { f.addEventListener("submit", function (e) { e.preventDefault(); toast(f.getAttribute("data-demo")); f.reset(); }); });
    $$("[data-code]").forEach(function (b) { b.addEventListener("click", function () { var i = b.previousElementSibling; toast(i.value.trim() ? "הקוד ייבדק בשלב התשלום" : "יש להקליד קוד"); }); });
    $$(".amounts").forEach(function (g) { g.addEventListener("click", function (e) { var c = e.target.closest(".chip"); if (!c) return; $$(".chip", g).forEach(function (x) { x.setAttribute("aria-pressed", x === c ? "true" : "false"); }); }); });
  }

  /* ---------- reveal ---------- */

  // horizontal scrollers with arrow buttons
  document.addEventListener("click", function (e) {
    var btn = e.target.closest("[data-scr]");
    if (!btn) return;
    var box = btn.parentNode.querySelector(".cats");
    if (!box) return;
    var step = box.clientWidth * 0.6 * parseInt(btn.getAttribute("data-scr"), 10);
    box.scrollBy({ left: step, behavior: reduced() ? "auto" : "smooth" });
  });
  var io = "IntersectionObserver" in window ? new IntersectionObserver(function (es) {
    es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } });
  }, { rootMargin: "0px 0px -8% 0px" }) : null;
  function reveal() { $$("main .sec-head, main .split-copy, main .club > *, main .page-head, main .row-scroll, main .cats-wrap, main .grid > .shop-empty, .ftr-top").forEach(function (el) { if (!el.classList.contains("rv")) el.classList.add("rv"); }); $$(".rv:not(.in)").forEach(function (el, i) { if (io) { el.style.transitionDelay = (i % 4) * 70 + "ms"; io.observe(el); } else el.classList.add("in"); }); }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function () {
    buildHeader(); buildFooter(); overlays();
    $$("[data-social]").forEach(function (a) { var u = (D.social || {})[a.dataset.social]; if (u) { a.href = u; a.target = "_blank"; a.rel = "noopener"; } });
    renderCartCount(); renderCartDrawer();
    renderWishCount();
    ({ home: home, shop: shop, product: product, cart: renderCartPage, checkout: checkout, wishlist: wishlist, account: account }[page] || function () {})();
    // opening a collection from the menu lands on the title, sub-categories and products, not the empty top of the page
    if (page === "shop") {
      try {
        var nv = performance.getEntriesByType && performance.getEntriesByType("navigation")[0];
        if ((!nv || nv.type === "navigate") && !location.hash && window.scrollY < 4) {
          var ph = $(".page-head"), hd = $(".hdr");
          if (ph && hd) {
            window.scrollTo(0, Math.max(0, ph.getBoundingClientRect().top + window.scrollY - 70));
            window.scrollBy(0, ph.getBoundingClientRect().top - hd.getBoundingClientRect().bottom - 10);
          }
        }
      } catch (e) {}
    }
    genericForms(); reveal();
  
  if (page === "post") {
    var rt = $("[data-rt]"), ab = $$(".art-body"), words = 0;
    ab.forEach(function (x) { words += (x.textContent || "").trim().split(/\s+/).length; });
    if (rt) rt.textContent = Math.max(2, Math.round(words / 170)) + " דקות קריאה";
    var rb = document.createElement("div"); rb.className = "read-bar"; document.body.appendChild(rb);
    var art = $(".art");
    var upd = function () {
      if (!art) return;
      var r = art.getBoundingClientRect(), tot = r.height - window.innerHeight;
      rb.style.transform = "scaleX(" + Math.max(0, Math.min(1, tot > 0 ? -r.top / tot : 0)) + ")";
    };
    window.addEventListener("scroll", upd, { passive: true }); upd();
  }
  if (location.hash === "#sizes" && page === "guides") {} // anchors handled by the browser
    // promo popup: once per popup id, after a pause, never on checkout/cart/account and never over another dialog
    var PO = D.popup;
    if (/[?&]popup=1/.test(location.search)) { try { ["eliana-pop","eliana-pop-t","eliana-subs"].forEach(function (k) { localStorage.removeItem(k); }); } catch (e) {} }
    if (PO && PO.enabled && ["checkout", "cart", "account"].indexOf(page) < 0 && store.get("eliana-pop", 0) !== PO.id && !(store.get("eliana-subs") || []).length && !(Date.now() - (+store.get("eliana-pop-t", 0) || 0) < 7 * 864e5)) {
      var shown = false, fire = function () { if (shown || anyOpen()) return; shown = true; store.set("eliana-pop", PO.id); store.set("eliana-pop-t", Date.now()); openModal("pop"); };
      setTimeout(function () { if (!shown) fire(); }, (PO.delaySeconds || 15) * 1000);
      addEventListener("scroll", function sc() { var h = document.documentElement; if (scrollY > (h.scrollHeight - innerHeight) * .5 && scrollY > 600) { removeEventListener("scroll", sc); setTimeout(fire, 800); } }, { passive: true });
    }
  });
})();

/* motion polish: header shadow on scroll, image reveals, cart count bump */
(function () {
  var h = document.querySelector(".hdr");
  if (h) { var f = function () { h.classList.toggle("scrolled", window.scrollY > 40); }; addEventListener("scroll", f, { passive: true }); f(); }
  var m = document.querySelectorAll(".split-media");
  m.forEach(function (e) { e.classList.add("rv-img"); });
  if ("IntersectionObserver" in window && m.length) {
    var io = new IntersectionObserver(function (es) { es.forEach(function (x) { if (x.isIntersecting) { x.target.classList.add("in"); io.unobserve(x.target); } }); }, { threshold: .05, rootMargin: "0px 0px -6% 0px" });
    m.forEach(function (e) { io.observe(e); });
  } else m.forEach(function (e) { e.classList.add("in"); });
  var last = null;
  new MutationObserver(function () {
    document.querySelectorAll(".count[data-cart]").forEach(function (c) {
      var n = +c.getAttribute("data-n") || 0;
      if (last !== null && n > last) { c.classList.remove("bump"); void c.offsetWidth; c.classList.add("bump"); }
      last = n;
    });
  }).observe(document.body, { subtree: true, childList: true, attributes: true, attributeFilter: ["data-n"] });
})();
(function () {
  var c = document.querySelector(".club-card"); if (!c) return;
  if (!("IntersectionObserver" in window)) { c.classList.add("drop"); return; }
  var o = new IntersectionObserver(function (es) { if (es[0].isIntersecting) { c.classList.add("drop"); o.disconnect(); } }, { threshold: .5 });
  o.observe(c);
})();
(function () {
  if (document.querySelector(".wa-fab")) return;
  var a = document.createElement("a");
  a.className = "wa-fab"; a.href = "https://wa.me/972543435377"; a.target = "_blank"; a.rel = "noopener"; a.setAttribute("aria-label", "כתבו לנו בוואטסאפ");
  a.innerHTML = '<svg viewBox="0 0 24 24" width="30" height="30" aria-hidden="true" fill="#fff"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/></svg>';
  var w = document.createElement("aside"); w.setAttribute("aria-label", "יצירת קשר בוואטסאפ"); w.appendChild(a); document.body.appendChild(w);
})();

/* accessibility toolbar: text size, contrast, grayscale, link highlight, readable font, stop motion; saved per visitor */
(function () {
  if (document.querySelector(".a11y-w")) return;
  var root = document.documentElement, KEY = "eliana-a11y";
  var toggles = [
    ["a11y-contrast", "ניגודיות גבוהה"], ["a11y-gray", "גווני אפור"], ["a11y-links", "הדגשת קישורים"],
    ["a11y-font", "גופן קריא"], ["a11y-still", "עצירת תנועה"], ["a11y-cursor", "סמן גדול"]
  ];
  function get() { try { return JSON.parse(localStorage.getItem(KEY) || "[]") || []; } catch (e) { return []; } }
  function save() {
    var on = []; (root.className || "").split(/\s+/).forEach(function (c) { if (/^a11y-[a-z0-9]+$/.test(c)) on.push(c); });
    try { localStorage.setItem(KEY, JSON.stringify(on)); } catch (e) {}
  }
  function size() { return ["a11y-t1", "a11y-t2", "a11y-t3"].filter(function (c) { return root.classList.contains(c); })[0] || ""; }
  function setSize(n) { ["a11y-t1", "a11y-t2", "a11y-t3"].forEach(function (c) { root.classList.remove(c); }); if (n > 0) root.classList.add("a11y-t" + n); save(); sync(); }
  var w = document.createElement("div"); w.className = "a11y-w";
  var b = document.createElement("button"); b.type = "button"; b.className = "a11y-btn"; b.setAttribute("aria-expanded", "false"); b.setAttribute("aria-controls", "a11y-panel"); b.setAttribute("aria-label", "תפריט נגישות");
  b.innerHTML = '<svg viewBox="0 0 24 24" width="28" height="28" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="4.3" r="1.7" fill="currentColor"/><path d="M4.6 8.2c2.4.9 4.9 1.4 7.4 1.4s5-.5 7.4-1.4M12 9.6v5M12 14.6l-3.4 6.6M12 14.6l3.4 6.6"/></svg>';
  var pn = document.createElement("div"); pn.id = "a11y-panel"; pn.className = "a11y-panel"; pn.hidden = true; pn.setAttribute("role", "dialog"); pn.setAttribute("aria-label", "תפריט נגישות");
  var h = '<div class="a11y-top"><b>נגישות</b><button type="button" class="a11y-x" data-a="close" aria-label="סגירת תפריט הנגישות">×</button></div><div class="a11y-grid">' +
    '<button type="button" data-a="inc">הגדלת טקסט <span aria-hidden="true">A+</span></button><button type="button" data-a="dec">הקטנת טקסט <span aria-hidden="true">A−</span></button>';
  toggles.forEach(function (t) { h += '<button type="button" data-t="' + t[0] + '" aria-pressed="false">' + t[1] + "</button>"; });
  h += '<button type="button" class="a11y-reset" data-a="reset">איפוס הגדרות</button></div><a class="a11y-st" href="accessibility.html">הצהרת נגישות</a>';
  pn.innerHTML = h; w.appendChild(pn); w.appendChild(b); document.body.appendChild(w);
  function sync() {
    pn.querySelectorAll("[data-t]").forEach(function (x) { x.setAttribute("aria-pressed", root.classList.contains(x.getAttribute("data-t")) ? "true" : "false"); });
    var n = size(); pn.querySelector('[data-a="inc"]').disabled = n === "a11y-t3"; pn.querySelector('[data-a="dec"]').disabled = !n;
  }
  function open(v) { pn.hidden = !v; b.setAttribute("aria-expanded", v ? "true" : "false"); if (v) { sync(); var f = pn.querySelector("button:not([disabled])"); if (f) f.focus(); } else b.focus(); }
  b.addEventListener("click", function () { open(pn.hidden); });
  w.addEventListener("keydown", function (e) { if (e.key === "Escape" && !pn.hidden) open(false); });
  pn.addEventListener("click", function (e) {
    var t = e.target.closest("button"); if (!t) return;
    var a = t.getAttribute("data-a"), k = t.getAttribute("data-t"), n = size() ? +size().slice(-1) : 0;
    if (k) { root.classList.toggle(k); save(); sync(); }
    else if (a === "inc") setSize(Math.min(3, n + 1));
    else if (a === "dec") setSize(Math.max(0, n - 1));
    else if (a === "reset") { (root.className || "").split(/\s+/).forEach(function (c) { if (/^a11y-/.test(c)) root.classList.remove(c); }); save(); sync(); }
    else if (a === "close") open(false);
  });
  sync();
})();

/* keyboard-only focus ring flag (popup close button) */
addEventListener("keydown", function (e) { if (e.key === "Tab") document.documentElement.classList.add("kb"); });
addEventListener("pointerdown", function () { document.documentElement.classList.remove("kb"); });
