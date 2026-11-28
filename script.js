// ===== Poly National — scripts =====

// HOW THIS FILE IS ORGANISED (it is loaded by every page)
//   1. Product data: the tables and product details shown on the site
//   2. A start-up block that switches on the effects shared by all pages
//   3. One function per feature (slideshow, comparison tool, product pop-up, size finder, form)
// Each feature function first checks that its section exists on the current page, so nothing breaks on other pages.
// Contact form delivery via Web3Forms (free). Get your key at https://web3forms.com
// by entering polynational@gmail.com — the key is emailed to you. Paste it below.
const WEB3FORMS_KEY = "YOUR_ACCESS_KEY_HERE";

/* ---------- Product data (from polynational.com) ---------- */
// [nominal conductor dia mm, Poly overall dia, Polymer overall dia, PVC overall dia, resistance ohm/km @20C]
// Submersible winding wire sizes. Used by the size chart table and the size finder.
// Edit a number here and both update automatically.
const WINDING = [
  [0.6, 0.90, 1.10, 1.13, 62.2], [0.7, 1.00, 1.20, 1.37, 45.7], [0.8, 1.10, 1.30, 1.47, 35.0],
  [0.9, 1.20, 1.40, 1.57, 27.6], [1.0, 1.30, 1.50, 1.67, 22.4], [1.1, 1.50, 1.60, 1.77, 18.5],
  [1.2, 1.60, 1.70, 1.87, 15.5], [1.3, 1.70, 1.80, 1.97, 13.2], [1.4, 2.00, 2.00, 2.17, 11.4],
  [1.5, 2.00, 2.10, 2.27, 9.95], [1.6, 2.10, 2.20, 2.37, 8.75], [1.7, 2.20, 2.30, 2.47, 7.75],
  [1.8, 2.30, 2.40, 2.62, 6.91], [1.9, 2.40, 2.50, 2.72, 6.20], [2.0, 2.50, 2.60, 3.02, 5.60],
  [2.1, 2.60, 2.70, 3.12, 5.08], [2.2, 2.70, 2.80, 3.22, 4.63]
];

// House wire data. Columns: nominal area (sq mm), strands/wire dia., insulation thickness (mm),
// max overall dia. (mm), current in conduit PVC / HR PVC / FRLS (A), max resistance (ohm/km).
const HOUSE = [
  ["0.75", "10/0.30", "0.60", "2.8", "7 / 8 / 7", "26.00"],
  ["1.00", "14/0.30", "0.70", "3.2", "11 / 13 / 11", "18.10"],
  ["1.50", "22/0.30", "0.70", "3.4", "13 / 16 / 13", "12.10"],
  ["2.50", "36/0.30", "0.80", "4.2", "18 / 20 / 18", "7.41"],
  ["4.00", "56/0.30", "0.80", "4.8", "24 / 26 / 24", "4.95"],
  ["6.00", "84/0.30", "0.80", "5.6", "31 / 36 / 31", "3.30"]
];

// Comparison of HR PVC, FR PVC and FRLS insulation. Each row: property, then the three values.
const FRLS = [
  ["Insulation material", "PVC", "Special PVC", "Special PVC"],
  ["Insulation property", "Good", "Good", "Good"],
  ["Temperature rating", "85°C", "70°C", "70°C"],
  ["Thermal stability", "Very good", "Good", "Good"],
  ["Flame retardancy", "Good", "Very good", "Very good"],
  ["Safety during burning", "Average", "Good", "Good"],
  ["Oxygen needed to ignite (% in air)", "&gt;21", "&gt;30", "&gt;30"],
  ["Ignition temperature (12% oxygen)", "Room temperature", "&gt;250°C", "&gt;250°C"],
  ["Smoke visibility during burning", "&lt;20%", "&lt;35%", "&lt;40%"],
  ["Halogen gas released (% by weight)", "&lt;20%", "&lt;20%", "&lt;20%"],
  ["Abrasion resistance during installation", "Good", "Good", "Good"]
];

// Insulation comparison tool: the ten properties that are compared.
const INSUL_PROPS = [
  "Acid resistance", "Abrasion resistance", "Alcohol resistance", "Alkali resistance",
  "Overall electrical properties", "Heat resistance", "Oil resistance", "Ozone resistance",
  "Water resistance", "Weather / sun resistance"
];
// Rating of each insulation type for each property above (same order).
// E = Excellent, G = Good, F = Fair, P = Poor. A code like 'G-F' means a range (Good to Fair).
const INSUL = {
  poly:    ["E", "G", "E", "E", "E", "E", "E", "E", "E", "E"],
  polymer: ["E", "E", "E", "E", "E", "E", "E", "E", "E", "E"],
  pvc:     ["G", "F", "G", "G", "P-F", "G-F", "P", "E", "G", "G-E"]
};
// Rating letter -> [score out of 4 (sets the bar length), text label]
const RATE = { E: [4, "Excellent"], G: [3, "Good"], F: [2, "Fair"], P: [1, "Poor"] };
// Turns a code such as 'G-F' into a bar length (average of the scores) and a label ('Good to Fair').
const rate = code => {
  const parts = code.split("-");
  const v = parts.reduce((s, c) => s + RATE[c][0], 0) / parts.length;
  const label = parts.map(c => RATE[c][1]).join(" to ");
  return { v, label };
};

// Details shown in the product pop-up on the Products page.
// To add a product: add an entry here, then add a matching card in products.html whose 'View details' button has data-open set to the same key.
// Fields: code (product code, may be empty), title, img (main photo), extra (optional more photos),
// summary, features (bullet list) and tables (which tables to show: compare, winding, house, frls).
const PRODUCTS = {
  "wires-cables": {
    code: "02", title: "Wires, Cables & Accessories", img: "assets/product-1-wires-cables.jpg",
    summary: "HOUSESAFE multistrand PVC insulated wires and cables, with poly, polymer and PVC insulation options, an insulation comparison and a submersible winding wire size chart.",
    features: [
      "HOUSESAFE multistrand wires and PVC insulated cables",
      "Flame retardant, with a critical oxygen index (O₂) of 29.5%",
      "Made from 100% pure electrolytic copper",
      "ISI marked (IS: 684)",
      "Poly, polymer and PVC insulation options",
      "Made from virgin electrical \"A\" grade copper rods",
      "Polymer and poly insulation outperform PVC on acid, alcohol, alkali, oil, water and weather resistance",
      "Suited to electric motors, mono-block pumps, generators, inverters and electronic gadgets"
    ],
    tables: ["compare", "winding"]
  },
  "submersible-winding": {
    code: "03", title: "Submersible Winding Wire", img: "assets/product-2-submersible-winding.jpg",
    summary: "Single-core PVC FRLS insulated copper conductor, unsheathed, for house wiring at voltages up to and including 1100 V (IS 694-1990).",
    features: [
      "Made from virgin electrical \"A\" grade copper rods for low resistance",
      "Bunched copper strands for good PVC retention",
      "PVC compound rated to 85°C operating temperature, against 70°C for most comparable wires",
      "Good abrasion resistance, protecting insulation when wire is pulled through conduit",
      "Coils made on automatic coiling machines integrated with extruders for accurate diameter control and high-voltage testing"
    ],
    tables: ["house", "frls", "winding"]
  },
  "winding-wires": {
    code: "04", title: "Winding Wires for Submersible Pumps", img: "assets/product-3-winding-wires.jpg",
    extra: ["assets/product-3b-carton-flat.jpg"],
    summary: "Single-core copper conductor wire with PVC FRLS (fire retardant, low smoke) insulation, unsheathed, for voltages up to and including 1100 V (IS 694-1990).",
    features: [
      "Virgin \"A\" grade electrical copper rod conductor for low resistance",
      "Bunched copper strands for better PVC retention",
      "PVC compound rated to 85°C operating temperature, against 70°C for most wires",
      "Abrasion resistance during installation, especially when pulled through conduit",
      "Automatic coiling machines integrated with extruders for accurate diameter control and high-voltage testing"
    ],
    tables: ["house", "frls"]
  },
  "pvc-insulated": {
    code: "08", title: "PVC Insulated Submersible Winding Wires", img: "assets/product-4-pvc-insulated.jpg",
    summary: "Single-core PVC FRLS insulated copper conductor, unsheathed, for voltages up to and including 1100 V (IS 694-1990), in sizes from 0.75 to 6 sq mm.",
    features: [
      "Virgin \"A\" grade electrical copper rods",
      "Bunched copper strands for better PVC retention",
      "PVC compound rated to 85°C operating temperature, against 70°C for most wires",
      "Abrasion resistant, so insulation is not damaged during installation",
      "Heat resistant, fire resistant and FRLS grades compared below"
    ],
    tables: ["house", "frls"]
  }
};

// Builds an HTML table from a list of column headings and a list of rows.
const tbl = (head, rows) =>
  `<div class="table-wrap"><table><thead><tr>${head.map(h => `<th>${h}</th>`).join("")}</tr></thead><tbody>${
    rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;

// The four tables a product pop-up can show. Each one returns ready-made HTML built from the data above.
const TABLES = {
  compare: () => {
    const rows = INSUL_PROPS.map((p, i) => [p, ...["poly", "polymer", "pvc"].map(k => rate(INSUL[k][i]).label)]);
    return `<h4>Insulation comparison</h4>` + tbl(["Property", "Poly", "Polymer", "PVC"], rows);
  },
  winding: () => `<h4>Submersible winding wire sizes (mm)</h4>` +
    tbl(["Nominal conductor dia.", "Poly overall dia.", "Polymer overall dia.", "PVC overall dia.", "Resistance at 20°C (Ω/km)"],
      WINDING.map(r => [r[0].toFixed(1), r[1].toFixed(2), r[2].toFixed(2), r[3].toFixed(2), r[4]])),
  house: () => `<h4>Conductor and dimension data (single-core, unsheathed, up to 1100 V)</h4>` +
    tbl(["Nominal area (sq mm)", "Strands / wire dia. (no./mm)", "Insulation thickness (mm)", "Max. overall dia. (mm)", "Current in conduit (A): PVC / HR PVC / FRLS", "Max. resistance at 20°C (Ω/km)"], HOUSE),
  frls: () => `<h4>Insulation comparison: HR PVC, FR PVC and FRLS</h4>` +
    tbl(["Property", "Heat resistance (HR PVC)", "Fire resistance (FR PVC)", "FRLS"], FRLS)
};

/* ---------- Init ---------- */
// Runs once the page has loaded: first the effects used on every page, then each feature below.
document.addEventListener("DOMContentLoaded", () => {
  // Visitors who set 'reduce motion' on their device get no animations.
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Footer year
  document.querySelectorAll(".year").forEach(el => (el.textContent = new Date().getFullYear()));

  // Header: mobile menu + shrink on scroll + active link
  const header = document.querySelector(".site-header");
  const menuBtn = document.querySelector(".menu-btn");
  const navLinks = document.querySelector(".nav-links");
  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      const open = navLinks.classList.toggle("open");
      menuBtn.setAttribute("aria-expanded", open);
    });
  }
  // Highlight the menu link of the page we are on (compare the file name with each link's href).
  const current = location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(a => {
    if (a.getAttribute("href") === current) a.classList.add("active");
  });

  // Back to top
  const toTop = document.createElement("button");
  toTop.className = "to-top";
  toTop.setAttribute("aria-label", "Back to top");
  toTop.innerHTML = "&#8593;";
  toTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
  document.body.appendChild(toTop);
  // While scrolling: shrink the header after 20px and show the back-to-top button after 500px.
  const onScroll = () => {
    header && header.classList.toggle("scrolled", window.scrollY > 20);
    toTop.classList.toggle("show", window.scrollY > 500);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  // Scroll reveal
  // Fade in every element with class 'reveal' the first time it scrolls into view.
  const revealObs = new IntersectionObserver(entries => {
    entries.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add("visible"); revealObs.unobserve(e.target); }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(el => revealObs.observe(el));

  // Counters
  // Number counters: an element with data-count counts up from 0 when scrolled into view (data-suffix adds text such as '+' or the degree sign).
  document.querySelectorAll("[data-count]").forEach(el => {
    const target = +el.dataset.count, suffix = el.dataset.suffix || "";
    const co = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      let n = 0;
      const step = Math.max(1, Math.ceil(target / 50));
      const timer = setInterval(() => {
        n = Math.min(n + step, target);
        el.textContent = n + suffix;
        if (n >= target) clearInterval(timer);
      }, 30);
      co.disconnect();
    });
    co.observe(el);
  });

  // Typed headline
  const typed = document.querySelector(".typed");
  if (typed) {
    // The words come from the data-words attribute in index.html. Each word is typed letter by letter, held, deleted, then the next one starts.
    const words = JSON.parse(typed.dataset.words);
    if (reduceMotion) { typed.textContent = words[0]; }
    else {
      // w = which word, c = how many letters are showing, del = true while deleting
      let w = 0, c = 0, del = false;
      (function tick() {
        const word = words[w];
        typed.textContent = word.slice(0, c);
        if (!del && c < word.length) { c++; setTimeout(tick, 65); }
        else if (!del) { del = true; setTimeout(tick, 1500); }
        else if (c > 0) { c--; setTimeout(tick, 30); }
        else { del = false; w = (w + 1) % words.length; setTimeout(tick, 300); }
      })();
    }
  }

  // 3D tilt on cards (mouse only)
  if (!reduceMotion && window.matchMedia("(hover: hover)").matches) {
    document.querySelectorAll(".tilt").forEach(el => {
      el.addEventListener("mousemove", e => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left) / r.width - 0.5;
        const y = (e.clientY - r.top) / r.height - 0.5;
        el.style.transform = `perspective(800px) rotateX(${(-y * 6).toFixed(2)}deg) rotateY(${(x * 8).toFixed(2)}deg) translateY(-4px)`;
      });
      el.addEventListener("mouseleave", () => (el.style.transform = ""));
    });
  }

  // Start each feature. Each one quietly does nothing if its section is not on this page.
  initCarousel(reduceMotion);
  initCompare();
  initStepper();
  initFaq();
  initProducts();
  initFinder();
  initContact();
});

/* ---------- Carousel ---------- */
// Home page slideshow. The slides sit side by side and the track slides left or right.
// Autoplays every 5.5 seconds, pauses on hover, and supports arrows, dots and swiping.
function initCarousel(reduceMotion) {
  const root = document.querySelector(".carousel");
  if (!root) return;
  const track = root.querySelector(".car-track");
  const slides = [...track.children];
  const dots = root.querySelector(".car-dots");
  // i = number of the current slide, timer = the autoplay timer
  let i = 0, timer;

  // Create one dot button per slide
  slides.forEach((_, n) => {
    const b = document.createElement("button");
    b.setAttribute("aria-label", "Go to slide " + (n + 1));
    b.addEventListener("click", () => { go(n); restart(); });
    dots.appendChild(b);
  });
  // Show slide n (wraps around at both ends) and highlight its dot
  function go(n) {
    i = (n + slides.length) % slides.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    [...dots.children].forEach((d, k) => d.classList.toggle("active", k === i));
  }
  // Autoplay controls (autoplay is skipped for visitors who prefer less motion)
  const start = () => { if (!reduceMotion) timer = setInterval(() => go(i + 1), 5500); };
  const stop = () => clearInterval(timer);
  const restart = () => { stop(); start(); };
  // Previous / next arrows, and pause autoplay while the mouse is over the slideshow
  root.querySelector(".car-prev").addEventListener("click", () => { go(i - 1); restart(); });
  root.querySelector(".car-next").addEventListener("click", () => { go(i + 1); restart(); });
  root.addEventListener("mouseenter", stop);
  root.addEventListener("mouseleave", start);

  // Swipe support: a drag of more than 50px between pointer down and pointer up changes the slide
  let startX = null;
  root.addEventListener("pointerdown", e => (startX = e.clientX));
  root.addEventListener("pointerup", e => {
    if (startX === null) return;
    const dx = e.clientX - startX;
    if (Math.abs(dx) > 50) { go(i + (dx < 0 ? 1 : -1)); restart(); }
    startX = null;
  });
  // Show the first slide and start autoplay
  go(0); start();
}

/* ---------- Insulation comparison ---------- */
// Home page insulation comparison tool. Draws a bar for each property;
// the tabs switch between Poly, Polymer, PVC or all three together.
function initCompare() {
  const root = document.getElementById("compare");
  if (!root) return;
  const out = root.querySelector(".bars");
  const legend = root.querySelector(".legend");
  // Display names for the three insulation types
  const names = { poly: "Poly", polymer: "Polymer", pvc: "PVC" };

  // Redraws all the bars for the chosen tab (type = 'all', 'poly', 'polymer' or 'pvc')
  function render(type) {
    // Which insulation types to draw. The colour legend is only shown when comparing all three.
    const keys = type === "all" ? ["poly", "polymer", "pvc"] : [type];
    legend.style.display = type === "all" ? "flex" : "none";
    out.innerHTML = INSUL_PROPS.map((p, idx) => {
      const bars = keys.map(k => `<div class="bar"><i class="c-${k}" data-w="${(rate(INSUL[k][idx]).v / 4) * 100}"></i></div>`).join("");
      const label = keys.map(k => (keys.length > 1 ? names[k] + ": " : "") + rate(INSUL[k][idx]).label).join(" · ");
      return `<div class="bar-row"><div>${p}</div><div>${bars}</div><div class="bar-label">${label}</div></div>`;
    }).join("");
    // Bars start at width 0 and get their real width a moment later, so the CSS grow animation plays
    requestAnimationFrame(() => requestAnimationFrame(() =>
      out.querySelectorAll("i").forEach(b => (b.style.width = b.dataset.w + "%"))));
  }
  // Tab buttons: highlight the clicked tab and redraw the bars
  root.querySelectorAll(".tab-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      root.querySelectorAll(".tab-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      render(btn.dataset.type);
    });
  });
  // Start with the 'Compare all' view
  render("all");
}

/* ---------- Manufacturing stepper ---------- */
// About page 'How we make it' steps. Clicking a numbered step swaps the text in the panel below it.
function initStepper() {
  const root = document.querySelector(".stepper");
  if (!root) return;
  // [title, description] for each step. Edit the wording here.
  const data = [
    ["Virgin copper", "Every wire starts with virgin electrical \"A\" grade copper rods, chosen for excellent resistance characteristics."],
    ["Insulation", "Poly, polymer or PVC insulation is applied. Our PVC compound is rated to an 85°C operating temperature."],
    ["Coiling", "Coils are produced on automatic coiling machines integrated with extruders for accurate diameter control."],
    ["Testing", "Systematic testing procedures, including high-voltage testing, check quality before the product leaves us."]
  ];
  const panel = root.querySelector(".step-panel");
  root.querySelectorAll(".step-btn").forEach((btn, n) => {
    btn.addEventListener("click", () => {
      root.querySelectorAll(".step-btn").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      panel.innerHTML = `<h3>${data[n][0]}</h3><p>${data[n][1]}</p>`;
    });
  });
  // Show the first step when the page loads
  root.querySelector(".step-btn").click();
}

/* ---------- FAQ: one open at a time ---------- */
// FAQ: the questions are native <details> elements; opening one closes the others.
function initFaq() {
  const items = document.querySelectorAll(".faq details");
  items.forEach(d => d.addEventListener("toggle", () => {
    if (d.open) items.forEach(o => { if (o !== d) o.open = false; });
  }));
}

/* ---------- Products: filter, search, modal ---------- */
// Products page: filter buttons, search box and the product pop-up window.
function initProducts() {
  const cards = document.querySelectorAll(".product-card");
  if (!cards.length) return;
  // cat = the selected filter, q = the text typed in the search box
  let cat = "all", q = "";
  const empty = document.querySelector(".empty");

  // Show or hide each card depending on the selected filter and the search text
  function apply() {
    let shown = 0;
    cards.forEach(c => {
      const okCat = cat === "all" || c.dataset.category.split(" ").includes(cat);
      const okQ = !q || c.textContent.toLowerCase().includes(q);
      c.classList.toggle("hide", !(okCat && okQ));
      if (okCat && okQ) shown++;
    });
    if (empty) empty.style.display = shown ? "none" : "block";
  }
  // Filter buttons (All, Winding wires, ...). Each card lists its categories in its data-category attribute.
  document.querySelectorAll(".tab-btn[data-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn[data-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      cat = btn.dataset.filter;
      apply();
    });
  });
  // Search box: filters the cards as you type
  const search = document.querySelector(".search");
  if (search) search.addEventListener("input", () => { q = search.value.trim().toLowerCase(); apply(); });

  // Modal
  // The pop-up window. open(id) fills it with that product's details from PRODUCTS; close() hides it.
  const modal = document.getElementById("product-modal");
  const box = modal.querySelector(".modal-box .modal-inner");
  function open(id) {
    const p = PRODUCTS[id];
    // Build the pop-up contents: photo(s), title, summary, 'Request a quote' button, features and tables
    box.innerHTML = `
      <div class="modal-head">
        <div class="modal-gallery">
          <img class="modal-main" src="${p.img}" alt="${p.title}">
          ${p.extra ? `<div class="thumbs">${[p.img, ...p.extra].map((s, n) =>
            `<button class="thumb${n === 0 ? " active" : ""}" data-src="${s}" aria-label="Show photo ${n + 1}"><img src="${s}" alt=""></button>`).join("")}</div>` : ""}
        </div>
        <div>
          ${p.code ? `<span class="code-badge">Product code ${p.code}</span>` : ""}
          <h3 id="modal-title">${p.title}</h3>
          <p>${p.summary}</p>
          <p style="margin-top:16px"><a class="btn btn-primary btn-sm" href="contact.html?product=${encodeURIComponent(p.title)}">Request a quote</a></p>
        </div>
      </div>
      <div class="modal-content">
        <h4>Key features</h4>
        <ul>${p.features.map(f => `<li>${f}</li>`).join("")}</ul>
        ${p.tables.map(t => TABLES[t]()).join("")}
      </div>`;
    // Small photo buttons: clicking one swaps the large photo
    box.querySelectorAll(".thumb").forEach(t => t.addEventListener("click", () => {
      box.querySelector(".modal-main").src = t.dataset.src;
      box.querySelectorAll(".thumb").forEach(x => x.classList.toggle("active", x === t));
    }));
    // Show the window and stop the page behind it from scrolling
    modal.classList.add("open");
    document.body.style.overflow = "hidden";
    modal.querySelector(".modal-box").scrollTop = 0;
    modal.querySelector(".modal-close").focus();
  }
  // Hide the window and allow page scrolling again
  function close() { modal.classList.remove("open"); document.body.style.overflow = ""; }
  // Connect the buttons: 'View details' buttons, the X button, a click outside the window, and the Escape key
  document.querySelectorAll("[data-open]").forEach(b => b.addEventListener("click", () => open(b.dataset.open)));
  modal.querySelector(".modal-close").addEventListener("click", close);
  modal.addEventListener("click", e => { if (e.target === modal) close(); });
  document.addEventListener("keydown", e => { if (e.key === "Escape") close(); });

  // Deep link: products.html#pvc-insulated
  // Open a product straight away when the web address ends with its key, e.g. products.html#pvc-insulated
  // (this is how the 'View details' links on the home page work)
  const hash = location.hash.slice(1);
  if (PRODUCTS[hash]) open(hash);
}

/* ---------- Winding wire size finder ---------- */
// Size finder on the Products page: choose a conductor size and see the overall diameter
// for each insulation type, also drawn as circles.
function initFinder() {
  const sel = document.getElementById("finder-dia");
  if (!sel) return;
  // Fill the drop-down with the sizes from the WINDING table
  sel.innerHTML = WINDING.map((r, n) => `<option value="${n}">${r[0].toFixed(1)} mm</option>`).join("");
  // Start on the 5th size in the list (1.0 mm)
  sel.value = 4;
  const set = (id, v) => (document.getElementById(id).textContent = v);
  // Drawing scale: SVG units per millimetre
  const scale = 24;
  // Update the numbers and resize the circles for the selected size
  function update() {
    const r = WINDING[+sel.value];
    set("out-poly", r[1].toFixed(2) + " mm");
    set("out-polymer", r[2].toFixed(2) + " mm");
    set("out-pvc", r[3].toFixed(2) + " mm");
    set("out-res", r[4] + " Ω/km");
    // Copper circle radius, then each insulation circle radius (overall diameter / 2)
    const cu = (r[0] / 2) * scale;
    ["poly", "polymer", "pvc"].forEach((k, n) => {
      document.getElementById("ins-" + k).setAttribute("r", (r[n + 1] / 2) * scale);
      document.getElementById("cu-" + k).setAttribute("r", cu);
    });
  }
  sel.addEventListener("change", update);
  update();
}

/* ---------- Contact form ---------- */
// Contact page: pre-filled message from product links, field checks, and sending through Web3Forms.
function initContact() {
  const form = document.getElementById("contact-form");
  if (!form) return;

  // Prefill from products page link
  const wanted = new URLSearchParams(location.search).get("product");
  if (wanted) {
    const msg = form.querySelector("#message");
    msg.value = `I would like a quote for: ${wanted}\nQuantity / size required: `;
    const subj = form.querySelector("#subject");
    subj.value = "Request a quote";
  }

  // Validation rules: each returns an error message, or an empty string when the field is fine
  const rules = {
    name: v => (v.trim().length >= 2 ? "" : "Please enter your name."),
    email: v => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Please enter a valid email."),
    phone: v => (v === "" || /^[0-9+\-\s()]{7,15}$/.test(v) ? "" : "Please enter a valid phone number."),
    message: v => (v.trim().length >= 10 ? "" : "Message should be at least 10 characters.")
  };
  // Checks one field, shows or clears its error message, and returns true if it is valid
  const validateField = input => {
    const field = input.closest(".field");
    const msg = rules[input.name] ? rules[input.name](input.value) : "";
    field.classList.toggle("invalid", !!msg);
    field.querySelector(".error").textContent = msg;
    return !msg;
  };
  // Check each field when the visitor leaves it
  form.querySelectorAll("input, textarea").forEach(input => input.addEventListener("blur", () => validateField(input)));

  // On submit: check every field, then send the form to Web3Forms and show a success or error note
  form.addEventListener("submit", async e => {
    e.preventDefault();
    const ok = [...form.querySelectorAll("input, textarea")].map(validateField).every(Boolean);
    if (!ok) return;

    const btn = form.querySelector("button[type=submit]");
    const note = document.querySelector(".form-success");
    // Shows a green (success) or red (error) note for 8 seconds
    const showNote = (text, good) => {
      note.textContent = text;
      note.style.background = good ? "#e7f6ec" : "#fdecea";
      note.style.color = good ? "#1e6b3a" : "#a8321f";
      note.style.display = "block";
      setTimeout(() => (note.style.display = "none"), 8000);
    };

    // Disable the button while sending so the form cannot be submitted twice
    btn.disabled = true;
    btn.textContent = "Sending...";
    try {
      // FormData collects every field. Web3Forms needs the access key at the top of this file
      // and emails the message to the address the key was created for.
      const data = new FormData(form);
      data.append("access_key", WEB3FORMS_KEY);
      data.append("from_name", "Poly National Website");
      data.append("subject", "New enquiry from Poly National website");
      const res = await fetch("https://api.web3forms.com/submit", { method: "POST", body: data });
      const json = await res.json();
      if (!json.success) throw new Error(json.message || "Submit failed");
      form.reset();
      showNote("Thank you! Your message has been sent. We will get back to you soon.", true);
    } catch (err) {
      // Sending failed (no internet, wrong key, ...): tell the visitor how else to reach us
      showNote("Sorry, we could not send your message. Please email polynational@gmail.com or call 91-11-23873568.", false);
    } finally {
      // Always re-enable the button, whether sending worked or not
      btn.disabled = false;
      btn.textContent = "Send Message";
    }
  });
}
