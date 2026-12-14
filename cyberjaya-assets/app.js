const malayCopy = {
  "Type A": "Type A",
  "Type B": "Type B",
  "Type C": "Type C",
  "851 sq ft · 3 bedrooms · Balcony": "851 sq ft · 3 bilik tidur · Balkoni",
  "657 sq ft · 2 bedrooms · Balcony": "657 sq ft · 2 bilik tidur · Balkoni",
  "550 sq ft · 1 bedroom": "550 sq ft · 1 bilik tidur",
  "450 sq ft · Fully furnished available":
    "450 sq ft · Fully furnished available",
  " · Fully furnished available": " · Fully furnished available",
  "Three bedrooms give kids their own space. A dual-key entrance adds privacy.":
    "Ada tiga bilik tidur, jadi anak-anak ada ruang sendiri. Unit dual-key ini juga ada pintu masuk berasingan.",
  "Use the second bedroom as a study or nursery, with a balcony for outdoor space.":
    "Bilik kedua boleh jadi ruang kerja atau bilik bayi. Ada balkoni kalau nak duduk santai di luar.",
  "A separate bedroom and living room suit a solo buyer or couple.":
    "Bilik tidur dan ruang tamu berasingan. Sesuai kalau anda tinggal sendiri atau berdua.",
  "A compact home for solo living or renting out, with a fully furnished option.":
    "Unit kompak untuk tinggal sendiri atau disewakan. Ada pilihan pakej fully furnished.",
  "Family living": "Untuk keluarga",
  "Living as a couple": "Untuk pasangan",
  "Living solo": "Tinggal sendiri",
  "Rental investment": "Untuk disewakan",
  " floor plan": " — floor plan",
  "Just me": "Saya seorang",
  Couple: "Pasangan",
  "Family with kids": "Keluarga dengan anak-anak",
  "Buying to rent out": "Beli untuk disewakan",
  "Own stay": "Untuk duduk sendiri",
  "RM1,500–RM2,000": "RM1,500 - RM2,000",
  "Under RM1,500": "< RM1,500",
  "Over RM2,000–RM2,500": "> RM2,000 - RM2,500",
  Balcony: "Balkoni",
  "At least 2 bedrooms": "min. 2 bilik tidur",
  "Fully furnished": "Fully furnished",
  "Your Best Match!": "Unit yang sesuai untuk anda",
  "Closest options": "Pilihan lain dalam bajet anda",
  "a balcony": "balkoni",
  "at least two bedrooms": "min. 2 bilik tidur",
  "full furnishing": "perabot lengkap",
  "Missing: ": "Tiada: ",
  "Outside the suggested layouts for your household.":
    "Unit ini mungkin kurang sesuai untuk tujuan pembelian anda.",
  "Book a Visit · ": "Tempah slot · ",
  "Choose a future viewing time.": "Waktu ini dah lepas. Sila pilih masa lain.",
  "Hi MetProperty, I would like to book a Loftpark Cyberjaya gallery visit.\nLayout: ":
    "Hi MetProperty, saya nak tempah slot untuk tengok showroom LoftPark Cyberjaya.\nPilihan unit: ",
  "\nPreferred date: ": "\nTarikh pilihan: ",
  "\nTime: ": "\nMasa: ",
  " (Malaysia time)\nPlease confirm my slot and share the gallery pin, parking details and RM20 viewing voucher arrangements.":
    "\nBoleh sahkan slot saya dan kongsi lokasi showroom, tempat parking dan cara tebus baucar RM20?",
  "Tower exterior": "Menara LoftPark",
  "Mall exterior": "Bahagian luar mall",
  "Infinity swimming pool": "Infinity pool",
  "Pickleball and badminton courts": "Gelanggang pickleball dan badminton",
  "Sky gymnasium": "Sky gym",
  "Garden lounge": "Ruang santai di taman",
  "Pilates and yoga deck": "Dek Pilates dan yoga",
  " — artist’s impression": " — ilustrasi projek",
};
const isMalay = document.documentElement.lang === "ms-MY";
function localise(text) {
  return isMalay ? malayCopy[text] : text;
}
const el = (id) => document.getElementById(id);
const plans = [
  {
    name: localise("Type A"),
    image: "a",
    price: "572,000",
    spec: localise("851 sq ft · 3 bedrooms · Balcony"),
    why: localise(
      "Three bedrooms give kids their own space. A dual-key entrance adds privacy.",
    ),
    who: [1, 2, 3],
    budget: 2,
    needs: [0, 1],
  },
  {
    name: localise("Type B"),
    image: "b",
    price: "480,000",
    spec: localise("657 sq ft · 2 bedrooms · Balcony"),
    why: localise(
      "Use the second bedroom as a study or nursery, with a balcony for outdoor space.",
    ),
    who: [1, 2, 4],
    budget: 1,
    needs: [0, 1],
  },
  {
    name: localise("Type C"),
    image: "c",
    price: "372,000",
    spec: localise("550 sq ft · 1 bedroom"),
    why: localise(
      "A separate bedroom and living room suit a solo buyer or couple.",
    ),
    who: [0, 1, 3, 4],
    budget: 0,
    needs: [],
  },
  {
    name: "SOHO",
    image: "soho",
    price: "377,000",
    spec: localise("450 sq ft · Fully furnished available"),
    why: localise(
      "A compact home for solo living or renting out, with a fully furnished option.",
    ),
    who: [0, 3, 4],
    budget: 0,
    needs: [2],
  },
];
const purposes = [
  localise("Family living"),
  localise("Living as a couple"),
  localise("Living solo"),
  localise("Rental investment"),
];
let current;
function show(p) {
  el("unit-price").textContent = p.price ? "RM" + p.price : "";
  el("unit-price").parentElement.hidden = !p.price;
  el("availability").hidden = p.image !== "b";
  current = p;
  el("title").textContent = p.name;
  el("furnished").hidden = p.name !== "SOHO";
  el("spec").textContent = p.spec.split(
    localise(" · Fully furnished available"),
  )[0];
  el("why").textContent = p.why;
  el("drawing").src = el("zoomed").src =
    "/cyberjaya-assets/assets/plan-" + p.image + ".png";
  el("drawing").alt = p.name + localise(" floor plan");
  Array.from(el("tabs").children).forEach((b) =>
    b.setAttribute("aria-pressed", String(b.dataset.plan === p.name)),
  );
}
for (const p of plans) {
  const b = document.createElement("button");
  b.dataset.plan = p.name;
  b.textContent = purposes[plans.indexOf(p)];
  b.onclick = () => show(p);
  el("tabs").append(b);
  el("layout").add(new Option(p.name + " · " + p.spec.split(" · ")[0], p.name));
}
show(plans[0]);
el("choose").onclick = () => (el("layout").value = current.name);
const dialog = el("zoomed").closest("dialog");
el("enlarge").onclick = () => dialog.showModal();
el("close").onclick = () => dialog.close();
function options(id, labels, multi = false) {
  labels.forEach((s, i) => {
    const l = document.createElement("label"),
      input = document.createElement("input");
    input.type = multi ? "checkbox" : "radio";
    input.name = id;
    input.value = i;
    input.required = !multi;
    l.append(input, s);
    el(id).append(l);
  });
}
const budgetBands = [
  localise("Under RM1,500"),
  localise("RM1,500–RM2,000"),
  localise("Over RM2,000–RM2,500"),
];
options("who", [
  localise("Just me"),
  localise("Couple"),
  localise("Family with kids"),
  localise("Buying to rent out"),
  ...(isMalay ? [] : ["Own stay"]),
]);
options("budget", budgetBands);
options(
  "needs",
  [
    localise("Balcony"),
    localise("At least 2 bedrooms"),
    localise("Fully furnished"),
  ],
  true,
);
el("quiz").onchange = () => el("result").replaceChildren();
el("quiz").onsubmit = (e) => {
  e.preventDefault();
  const f = new FormData(e.target),
    who = Number(f.get("who")),
    budget = Number(f.get("budget")),
    needs = f.getAll("needs").map(Number);
  const affordable = plans.filter((plan) => plan.budget <= budget);
  const profileMatches = affordable.filter((plan) => plan.who.includes(who));
  const pool = profileMatches.length ? profileMatches : affordable;
  const matchedNeeds = (plan) =>
    needs.filter((need) => plan.needs.includes(need)).length;
  const bestCount = Math.max(...pool.map(matchedNeeds));
  const closest = pool.filter((plan) => matchedNeeds(plan) === bestCount);
  const lowestBand = Math.min(...closest.map((plan) => plan.budget));
  const matches = closest.filter((plan) => plan.budget === lowestBand);
  const exact = profileMatches.length > 0 && bestCount === needs.length;
  const box = el("result");
  box.replaceChildren();
  const h = document.createElement("strong");
  h.className = exact ? "best-match" : "";
  h.textContent = exact
    ? localise("Your Best Match!")
    : localise("Closest options");
  box.append(h);

  for (const p of matches) {
    const card = document.createElement("article");
    card.className = "match-card";
    const plan = document.createElement("img");
    plan.src = "/cyberjaya-assets/assets/plan-" + p.image + ".png";
    plan.alt = p.name + localise(" floor plan");
    const info = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = p.name;
    const spec = document.createElement("b");
    spec.textContent = p.spec;
    const description = document.createElement("p");
    description.textContent = p.why;
    const heading = document.createElement("header");
    heading.append(title, spec);
    const price = document.createElement("strong");
    price.className = "match-price";
    price.textContent = p.price
      ? (isMalay ? "Dari RM" : "From RM") + p.price
      : isMalay
        ? "Hubungi kami untuk harga SOHO"
        : "Enquire for SOHO pricing";
    const band = document.createElement("p");
    band.textContent =
      (isMalay ? "Bajet bulanan: " : "Monthly budget: ") +
      budgetBands[p.budget];
    info.append(price, band, description);
    const gaps = needs
      .filter((n) => !p.needs.includes(n))
      .map(
        (n) =>
          [
            localise("a balcony"),
            localise("at least two bedrooms"),
            localise("full furnishing"),
          ][n],
      );
    const warnings = [];
    if (gaps.length)
      warnings.push(localise("Missing: ") + gaps.join(", ") + ".");
    if (!p.who.includes(who))
      warnings.push(
        localise("Outside the suggested layouts for your household."),
      );
    for (const warning of warnings) {
      const note = document.createElement("p");
      note.className = "match-warning";
      note.textContent = warning;
      info.append(note);
    }
    const link = document.createElement("a");
    link.className = "secondary";
    link.href = "#visit";
    link.textContent = localise("Book a Visit · ") + p.name;
    link.onclick = () => {
      el("match").close();
      show(p);
      el("layout").value = p.name;
    };
    info.append(link);
    card.append(heading, plan, info);
    box.append(card);
  }
};
const kl = new Intl.DateTimeFormat("sv-SE", {
  timeZone: "Asia/Kuala_Lumpur",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
  hour: "2-digit",
  minute: "2-digit",
  hourCycle: "h23",
});
function validate() {
  const [day, now] = kl.format(new Date()).split(" ");
  const date = el("date"),
    time = el("time");
  date.min = day;
  for (const slot of time.options) {
    slot.disabled = Boolean(
      slot.value && date.value === day && slot.value <= now,
    );
  }
  const expired = time.selectedOptions[0]?.disabled;
  time.setCustomValidity(
    expired ? localise("Choose a future viewing time.") : "",
  );
}
validate();
el("booking").oninput = validate;
el("booking").onsubmit = (e) => {
  e.preventDefault();
  validate();
  if (!e.target.reportValidity()) return;
  const msg =
    localise(
      "Hi MetProperty, I would like to book a Loftpark Cyberjaya gallery visit.\nLayout: ",
    ) +
    el("layout").value +
    localise("\nPreferred date: ") +
    el("date").value +
    localise("\nTime: ") +
    el("time").value +
    localise(
      " (Malaysia time)\nPlease confirm my slot and share the gallery pin, parking details and RM20 viewing voucher arrangements.",
    );
  location.href =
    "https://wa.me/601162767828?text=" +
    encodeURIComponent(msg + "\nRef: LP02");
};

document.querySelectorAll(".match-open").forEach(
  (b) =>
    (b.onclick = (e) => {
      e.preventDefault();
      el("match").showModal();
    }),
);
document.querySelector(".dismiss").onclick = () => el("match").close();
const photo = el("bannerPhoto"),
  pan = photo.parentElement;
const controls = [...document.querySelectorAll(".gallery-controls button")];
function centre() {
  pan.scrollLeft = Math.max(0, photo.offsetWidth * 0.55 - pan.clientWidth / 2);
}
const slides = el("slides");
const slideTools = el("slide-tools");
const collections = [
  [],
  [
    [0, localise("Tower exterior")],
    [1, localise("Tower exterior")],
    [2, localise("Tower exterior")],
    [3, localise("Mall exterior")],
  ],
  [
    [22, localise("Infinity swimming pool")],
    [9, localise("Pickleball and badminton courts")],
    [15, localise("Sky gymnasium")],
    [25, localise("Garden lounge")],
    [28, localise("Pilates and yoga deck")],
  ],
];
let activeImages = [];
function slideIndex() {
  return Math.max(
    0,
    Math.min(
      activeImages.length - 1,
      Math.round(slides.scrollLeft / (slides.clientWidth || 1)),
    ),
  );
}
function updateCaption() {
  if (!activeImages.length) return;
  const index = slideIndex();
  slideTools.querySelector("span").textContent =
    index + 1 + " / " + activeImages.length + " · " + activeImages[index][1];
}
function changeSlide(step) {
  const index =
    (slideIndex() + step + activeImages.length) % activeImages.length;
  slides.scrollTo({
    left: index * slides.clientWidth,
    behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
      ? "instant"
      : "smooth",
  });
}
slideTools.firstElementChild.onclick = () => changeSlide(-1);
slideTools.lastElementChild.onclick = () => changeSlide(1);
slides.onscroll = updateCaption;
slides.onkeydown = (e) => {
  if (["ArrowLeft", "ArrowRight"].includes(e.key)) {
    e.preventDefault();
    changeSlide(e.key === "ArrowLeft" ? -1 : 1);
  }
};
function displayImage(button) {
  const category = controls.indexOf(button);
  controls.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  pan.hidden = category !== 0;
  slides.hidden = slideTools.hidden = category === 0;
  activeImages = collections[category];
  if (!category) {
    pan.classList.add("wide");
    photo.onload = centre;
    centre();
    return;
  }
  slides.replaceChildren(
    ...activeImages.map(([id, label]) => {
      const img = new Image();
      img.src = "/cyberjaya-assets/assets/ng" + id + ".webp";
      img.alt =
        "Loftpark Cyberjaya " +
        label.toLowerCase() +
        localise(" — artist’s impression");
      return img;
    }),
  );
  slides.scrollLeft = 0;
  updateCaption();
}
controls.forEach((b) => (b.onclick = () => displayImage(b)));
displayImage(controls[0]);
new ResizeObserver(centre).observe(pan);

const bookingButton = el("booking").querySelector("button");
new IntersectionObserver(
  ([entry]) => {
    el("booking").classList.toggle("in-view", entry.isIntersecting);
  },
  { rootMargin: "0px 0px -72px 0px" },
).observe(bookingButton);
