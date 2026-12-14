(function () {
  var P = window.PRODUCTS, C = window.CATEGORIES, M = window.MODELS, S = window.SHOP;
  var state = { q: "", model: "", cat: "" };
  var $ = function (id) { return document.getElementById(id); };

  var ICONS = {
    lights: '<path d="M3 14c1-5 5-8 11-8 4 0 7 2 7 5s-5 6-12 7c-3 0-6-1-6-4Z"/><path d="M6 14c4-2 9-3 14-3"/>',
    mirrors: '<path d="M5 7c5-3 13-2 14 4 1 5-4 7-8 7s-8-2-7-6Z"/><path d="M11 18v3"/>',
    body: '<path d="M3 15l2-5c1-2 3-3 5-3h4c2 0 4 1 5 3l2 5v3H3Z"/><circle cx="7.5" cy="18" r="1.5"/><circle cx="16.5" cy="18" r="1.5"/>',
    chassis: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/><path d="M12 4v5M12 15v5M4 12h5M15 12h5"/>',
    interior: '<path d="M7 3h6l1 9H8Z"/><path d="M6 12h10l2 5H6Z"/><path d="M7 17v4M16 17v4"/>',
    electrical: '<path d="M13 2L5 13h6l-1 9 8-11h-6Z"/>',
    accessories: '<path d="M4 13c0-4 4-7 8-7s8 3 8 7"/><path d="M3 13h18"/><path d="M8 17h8"/>'
  };
  var CAR = {
    sedan: 'M6 32c2-6 10-9 22-10l20-10c14-4 40-4 56 4l16 7c8 1 14 4 14 9v4H6Z',
    suv: 'M6 32c2-7 10-10 20-11l18-13c16-5 44-5 60 3l18 9c8 1 12 4 12 9v4H6Z'
  };
  var STOCK = { in: "მარაგშია", way: "გზაშია", order: "შეკვეთით" };
  var QUALITY = { original: "ორიგინალი", analog: "ანალოგი" };

  function esc(s) { return String(s).replace(/[&<>"']/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]; }); }
  function wa(text) { return "https://wa.me/" + S.whatsapp + "?text=" + encodeURIComponent(text); }

  // shop info + generic WhatsApp links
  document.querySelectorAll("[data-shop]").forEach(function (el) { el.textContent = S[el.dataset.shop]; });
  document.querySelectorAll("[data-wa]").forEach(function (el) {
    el.href = wa("გამარჯობა! მაინტერესებს Tesla-ს ნაწილი: ");
    el.target = "_blank"; el.rel = "noopener";
  });

  // models
  $("models").innerHTML = M.map(function (m) {
    var shape = /Y|X/.test(m.id) ? CAR.suv : CAR.sedan;
    return '<button type="button" class="model" data-model="' + esc(m.id) + '" aria-pressed="false">' +
      '<svg viewBox="0 0 140 44" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="' + shape + '"/><circle cx="34" cy="36" r="6" fill="#F6F5F2"/><circle cx="108" cy="36" r="6" fill="#F6F5F2"/></svg>' +
      '<b>' + esc(m.id) + '</b><small>' + esc(m.since) + '</small></button>';
  }).join("");

  // categories
  $("cats").innerHTML = C.map(function (c) {
    return '<button type="button" class="cat" data-cat="' + c.id + '" aria-pressed="false">' +
      '<svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="#C2410C" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (ICONS[c.id] || "") + '</svg>' +
      esc(c.name) + '</button>';
  }).join("");

  function matches(p) {
    if (state.model && p.models.indexOf(state.model) < 0) return false;
    if (state.cat && p.category !== state.cat) return false;
    if (state.q) {
      var hay = (p.name + " " + p.oe + " " + p.models.join(" ")).toLowerCase();
      var words = state.q.toLowerCase().split(/\s+/).filter(Boolean);
      for (var i = 0; i < words.length; i++) if (hay.indexOf(words[i]) < 0) return false;
    }
    return true;
  }

  function card(p) {
    var price = p.price ? p.price + " ₾" : "<span class=\"ask\">ფასი მოთხოვნით</span>";
    var msg = "გამარჯობა! მინდა შევუკვეთო: " + p.name + (p.oe ? " (OE " + p.oe + ")" : "") + ". ჩემი მანქანა: ";
    var photo = p.image ? '<img src="' + esc(p.image) + '" alt="' + esc(p.name) + '" loading="lazy">' : "ფოტო მალე";
    return '<article class="card"><div class="photo">' + photo + '</div><div class="body">' +
      '<div class="badges"><span class="badge b-' + p.quality + '">' + QUALITY[p.quality] + '</span><span class="badge b-' + p.stock + '">' + STOCK[p.stock] + '</span></div>' +
      '<h3>' + esc(p.name) + '</h3>' +
      '<p class="meta mono">' + (p.oe ? "OE " + esc(p.oe) + " · " : "") + esc(p.models.join(", ")) + " · " + esc(p.years) + '</p>' +
      '<p class="price">' + price + '</p>' +
      '<a class="btn" target="_blank" rel="noopener" href="' + wa(msg) + '">შეკვეთა</a>' +
      '</div></article>';
  }

  function render() {
    var list = P.filter(matches);
    $("grid").innerHTML = list.map(card).join("");
    $("empty").hidden = list.length > 0;
    $("count").textContent = list.length + " ნაწილი";
    var chips = [];
    if (state.model) chips.push(["model", state.model]);
    if (state.cat) chips.push(["cat", C.filter(function (c) { return c.id === state.cat; })[0].name]);
    if (state.q) chips.push(["q", "„" + state.q + "“"]);
    $("active-filters").innerHTML = chips.map(function (c) {
      return '<button type="button" class="chip" data-clear="' + c[0] + '" aria-label="ფილტრის მოხსნა: ' + esc(c[1]) + '">' + esc(c[1]) + ' ✕</button>';
    }).join("");
    document.querySelectorAll(".model").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.model === state.model); });
    document.querySelectorAll(".cat").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.cat === state.cat); });
  }

  function go() { render(); $("catalog").scrollIntoView({ behavior: "smooth" }); }

  document.addEventListener("click", function (e) {
    var t = e.target.closest("[data-model],[data-cat],[data-clear],[data-q]");
    if (!t) return;
    if (t.dataset.model) state.model = state.model === t.dataset.model ? "" : t.dataset.model;
    else if (t.dataset.cat) state.cat = state.cat === t.dataset.cat ? "" : t.dataset.cat;
    else if (t.dataset.clear) { state[t.dataset.clear] = ""; if (t.dataset.clear === "q") $("q").value = ""; render(); return; }
    else if (t.dataset.q) { state.q = t.dataset.q; $("q").value = t.dataset.q; }
    go();
  });
  $("search-form").addEventListener("submit", function (e) { e.preventDefault(); state.q = $("q").value.trim(); go(); });

  render();
})();
