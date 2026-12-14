const galleryImages = {
  Towers: "viewing-rewards-assets/images/gallery-towers.jpg",
  Pool: "viewing-rewards-assets/images/gallery-pool.jpg",
  Lounge: "viewing-rewards-assets/images/gallery-lounge.webp",
};
let currentGallery = "Towers";
function gallery(k) {
  currentGallery = k;
  const img = document.getElementById("galleryImage");
  img.src = galleryImages[k];
  img.style.objectPosition = k === "Towers" ? "center center" : "";
  img.alt =
    "Artist’s impression: " +
    {
      Towers: "Loftpark Residence towers",
      Pool: "rooftop swimming pool",
      Lounge: "co-working lounge",
    }[k];
  img.animate([{ opacity: 0.65 }, { opacity: 1 }], {
    duration: matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 300,
  });
  document
    .querySelectorAll("[data-gallery] .thumb")
    .forEach((t) => (t.src = galleryImages[t.parentElement.dataset.gallery]));
  galleryCaption.textContent = {
    Towers: "The residences",
    Pool: "The pool",
    Lounge: "Co-working lounge",
  }[k];
  document.querySelectorAll("[data-gallery]").forEach((b) => {
    b.classList.toggle("active", b.dataset.gallery === k);
    b.setAttribute("aria-pressed", b.dataset.gallery === k);
  });
}

function show(n) {
  ["step1", "step2", "done"].forEach((id, i) =>
    document.getElementById(id).classList.toggle("hide", i !== n - 1),
  );
}
document.getElementById("step1").onsubmit = (e) => {
  e.preventDefault();
  document.getElementById("selection").textContent = [
    layout.value,
    date.value,
    time.value,
  ].join(" · ");
  show(2);
};
document.getElementById("step2").onsubmit = (e) => {
  e.preventDefault();
  show(3);
};
function edit() {
  let on = !document.body.classList.contains("editing");
  document.body.classList.toggle("editing", on);
  document
    .querySelectorAll("[data-edit]")
    .forEach((x) => (x.contentEditable = on));
  editBtn.textContent = on ? "Finish text editing" : "Enable text editing";
}
function replaceImage(input) {
  if (!input.files[0]) return;
  let r = new FileReader();
  r.onload = () => {
    galleryImages[currentGallery] = r.result;
    gallery(currentGallery);
  };
  r.readAsDataURL(input.files[0]);
}
function save() {
  if (document.body.classList.contains("editing")) edit();
  let a = document.createElement("a");
  let source = document.documentElement.outerHTML.replace(
    /const galleryImages=.*?;let currentGallery=/s,
    () =>
      "const galleryImages=" +
      JSON.stringify(galleryImages) +
      ";let currentGallery=",
  );
  a.href = URL.createObjectURL(
    new Blob(["<!doctype html>" + source], { type: "text/html" }),
  );
  a.download = "loftpark-edited.html";
  a.click();
}
document.getElementById("voucher").addEventListener("click", (e) => {
  if (e.target === e.currentTarget) {
    const r = e.currentTarget.getBoundingClientRect();
    if (
      e.clientX < r.left ||
      e.clientX > r.right ||
      e.clientY < r.top ||
      e.clientY > r.bottom
    )
      e.currentTarget.close();
  }
});
function openWhatsApp() {
  const message = document
    .querySelector("#whatsapp .chatbody .bubble")
    .textContent.trim();
  window.open(
    "https://wa.me/?text=" + encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer",
  );
}
function openRewards(trigger) {
  const d = document.getElementById("voucher");
  if (!d.open) d.showModal();
}
const today = new Date();
document.getElementById("date").min = [
  today.getFullYear(),
  String(today.getMonth() + 1).padStart(2, "0"),
  String(today.getDate()).padStart(2, "0"),
].join("-");
const originalShow = show;
show = function (n) {
  originalShow(n);
  const el = document.querySelector(
    "#" + ["step1", "step2", "done"][n - 1] + " h3",
  );
  el.tabIndex = -1;
  el.focus({ preventScroll: true });
};
try {
  gallery("Towers");
} catch (error) {
  console.warn("Gallery initialization:", error);
}

// Explicit element references and accessible validation for both steps.
const fields = Object.fromEntries(
  ["layout", "date", "time", "name", "phone"].map((id) => [
    id,
    document.getElementById(id),
  ]),
);
const messages = {
  layout: "Please select a property layout.",
  date: "Please select a preferred date.",
  time: "Please select a preferred time.",
  name: "Please enter your first name.",
  phone: "Please enter your WhatsApp number.",
};
function fieldMessage(el) {
  if (!el.value.trim()) return messages[el.id];
  if (el.id === "date" && el.value < el.min)
    return "Please choose today or a future date.";
  if (
    el.id === "phone" &&
    (!el.validity.valid ||
      el.value.replace(/\D/g, "").length < 8 ||
      !/^\+?[0-9 ()-]{8,20}$/.test(el.value))
  )
    return "Please enter a valid WhatsApp number.";
  return el.validity.valid ? "" : "Please check this field.";
}
function mark(el, msg) {
  const err = document.getElementById(el.id + "-error");
  err.textContent = msg;
  el.setAttribute("aria-invalid", msg ? "true" : "false");
}
for (const el of Object.values(fields)) {
  const err = document.createElement("span");
  err.className = "field-error";
  err.id = el.id + "-error";
  err.setAttribute("aria-live", "polite");
  el.after(err);
  el.setAttribute("aria-describedby", err.id);
  for (const event of ["input", "change"])
    el.addEventListener(event, () => {
      if (el.getAttribute("aria-invalid") === "true")
        mark(el, fieldMessage(el));
      const form = el.closest("form");
      if (form && !form.querySelector("[aria-invalid=true]"))
        form.querySelector(".validation-summary").textContent = "";
    });
}
for (const id of ["step1", "step2"]) {
  const f = document.getElementById(id);
  const msg = document.createElement("p");
  msg.className = "validation-summary";
  msg.setAttribute("role", "alert");
  f.querySelector("button[type=submit],button.wide").before(msg);
}
function validate(form, ids) {
  let first = null;
  for (const id of ids) {
    const el = fields[id],
      msg = fieldMessage(el);
    mark(el, msg);
    if (msg && !first) first = el;
  }
  form.querySelector(".validation-summary").textContent = first
    ? "Please complete or correct the highlighted fields."
    : "";
  if (first) {
    first.focus();
    return false;
  }
  return true;
}
document.getElementById("step1").onsubmit = function (e) {
  e.preventDefault();
  if (!validate(this, ["layout", "date", "time"])) return;
  const d = new Date(fields.date.value + "T12:00:00");
  const formatted = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(d);
  const summary = document.getElementById("selection");
  summary.replaceChildren();
  for (const text of [
    fields.layout.value,
    formatted + " · " + fields.time.value + " (Malaysia time)",
  ]) {
    const line = document.createElement("span");
    line.textContent = text;
    summary.append(line);
  }
  show(2);
  document
    .getElementById("booking")
    .scrollIntoView({ block: "start", behavior: "smooth" });
};
// LP04: set the approved production recipient (international digits only) before launch.
const viewingWhatsAppRecipient = "";
function buildViewingMessage(values) {
  return [
    "Ref: LP04",
    "",
    "Hi, I would like to request a viewing for Loftpark Residence, Cyberjaya.",
    "",
    "Name: " + values.name.trim(),
    "WhatsApp number: " + values.phone.trim(),
    "Preferred date: " + values.date,
    "Preferred time: " + values.time + " (Malaysia time)",
    "Preferred layout: " + values.layout,
    "",
    "Please confirm availability. Thank you!",
  ].join("\n");
}
document.getElementById("step2").onsubmit = function (e) {
  e.preventDefault();
  if (
    !validate(this, ["name", "phone"]) ||
    !validate(document.getElementById("step1"), ["layout", "date", "time"])
  )
    return;
  const values = Object.fromEntries(
    Object.entries(fields).map(([key, el]) => [key, el.value]),
  );
  const message = buildViewingMessage(values);
  window.open(
    "https://wa.me/" +
      viewingWhatsAppRecipient +
      "?text=" +
      encodeURIComponent(message),
    "_blank",
    "noopener,noreferrer",
  );
};

const mobileQuery = matchMedia("(max-width:800px)");
const mobileGift = document.querySelector(".voucher-card");
const giftHome = document.createComment("desktop gift position");
mobileGift.before(giftHome);
function mobileLayout() {
  giftHome.after(mobileGift);
}
mobileLayout();
mobileQuery.addEventListener("change", mobileLayout);
const tools = document.querySelector(".editor-tools");
if (tools) document.body.append(tools);
const mobileShow = show;
show = function (n) {
  mobileShow(n);
  if (mobileQuery.matches)
    document
      .getElementById("booking")
      .scrollIntoView({
        block: "start",
        behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
          ? "instant"
          : "smooth",
      });
};

const projectHeading = document.querySelector(".project-heading"),
  intro = document.querySelector(".intro"),
  hero = document.querySelector(".hero");
function placeHeading() {
  if (mobileQuery.matches) hero.prepend(projectHeading);
  else intro.prepend(projectHeading);
}
placeHeading();
mobileQuery.addEventListener("change", placeHeading);
const photoArea = document.getElementById("photo");
let swipeStart = null;
photoArea.addEventListener(
  "touchstart",
  (e) => {
    if (e.touches.length !== 1 || e.target.closest("button")) {
      swipeStart = null;
      return;
    }
    swipeStart = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  },
  { passive: true },
);
photoArea.addEventListener("touchcancel", () => (swipeStart = null), {
  passive: true,
});
photoArea.addEventListener(
  "touchend",
  (e) => {
    if (!swipeStart) return;
    const t = e.changedTouches[0],
      dx = t.clientX - swipeStart.x,
      dy = t.clientY - swipeStart.y;
    swipeStart = null;
    if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.4) return;
    const keys = Object.keys(galleryImages);
    gallery(
      keys[
        (keys.indexOf(currentGallery) + (dx < 0 ? 1 : keys.length - 1)) %
          keys.length
      ],
    );
  },
  { passive: true },
);
document
  .querySelectorAll("[data-gallery]")
  .forEach((b) =>
    b.setAttribute("aria-label", "Show " + b.dataset.gallery + " image"),
  );
document.getElementById("galleryCaption").setAttribute("aria-live", "polite");

(function () {
  const carousel = document.getElementById("rewardCarousel"),
    stage = carousel.querySelector(".voucher-stage"),
    slides = [...stage.querySelectorAll(".voucher-slide")],
    dots = [...carousel.querySelectorAll(".voucher-dot")];
  let current = 0,
    drag = null,
    busy = false,
    timer;
  const n = slides.length,
    mod = (x) => (x + n) % n,
    reduced = matchMedia("(prefers-reduced-motion: reduce)");
  function render() {
    slides.forEach((el, i) => {
      el.style.removeProperty("transform");
      el.style.removeProperty("opacity");
      el.style.removeProperty("z-index");
      el.style.removeProperty("transition");
      el.classList.remove("is-active", "is-next", "is-prev");
      el.classList.add(
        i === current
          ? "is-active"
          : i === mod(current + 1)
            ? "is-next"
            : "is-prev",
      );
      el.setAttribute("aria-hidden", String(i !== current));
    });
    dots.forEach((d, i) => {
      d.classList.toggle("active", i === current);
      d.setAttribute("aria-selected", String(i === current));
      d.tabIndex = 0;
    });
  }
  function stop() {
    clearTimeout(timer);
  }
  function start() {
    stop();
    if (
      !reduced.matches &&
      !carousel.matches(":hover") &&
      !carousel.contains(document.activeElement) &&
      !document.hidden
    )
      timer = setTimeout(() => go(current + 1, -1), 5500);
  }
  function go(target, dir) {
    target = mod(target);
    if (busy || target === current) {
      if (!busy) render();
      return;
    }
    stop();
    busy = true;
    const old = slides[current],
      incoming = slides[target];
    if (reduced.matches) {
      current = target;
      render();
      busy = false;
      start();
      return;
    }
    old.style.transition =
      "transform .32s cubic-bezier(.22,1,.36,1),opacity .28s ease";
    old.style.zIndex = 4;
    incoming.style.zIndex = 3;
    incoming.style.transform = "translateX(-50%)";
    old.getBoundingClientRect();
    old.style.transform = `translateX(calc(-50% + ${dir * stage.clientWidth * 0.75}px)) rotate(${dir * 9}deg)`;
    old.style.opacity = "0";
    setTimeout(() => {
      current = target;
      old.style.transition = "none";
      old.classList.remove("is-active");
      render();
      busy = false;
      start();
    }, 340);
  }
  function reset() {
    if (!busy) {
      const el = slides[current];
      el.style.transition = "transform .28s cubic-bezier(.22,1,.36,1)";
      el.style.removeProperty("transform");
    }
    drag = null;
    start();
  }
  stage.addEventListener("pointerdown", (e) => {
    if (busy || !e.isPrimary || e.button !== 0) return;
    stop();
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY, dx: 0, h: false };
  });
  stage.addEventListener("pointermove", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    let dx = e.clientX - drag.x,
      dy = e.clientY - drag.y;
    if (!drag.h) {
      if (Math.abs(dy) > 10 && Math.abs(dy) > Math.abs(dx)) {
        reset();
        return;
      }
      if (Math.abs(dx) < 7) return;
      drag.h = true;
      stage.setPointerCapture(e.pointerId);
    }
    drag.dx = dx;
    let el = slides[current];
    el.style.transition = "none";
    el.style.transform = `translateX(calc(-50% + ${dx * 0.85}px)) rotate(${dx * 0.025}deg)`;
  });
  stage.addEventListener("pointerup", (e) => {
    if (!drag || e.pointerId !== drag.id) return;
    let dx = drag.dx,
      h = drag.h;
    drag = null;
    if (h && Math.abs(dx) > Math.min(65, stage.clientWidth * 0.15))
      go(current + (dx < 0 ? 1 : -1), dx < 0 ? -1 : 1);
    else reset();
  });
  stage.addEventListener("pointercancel", reset);
  stage.addEventListener("pointerleave", () => {
    if (drag && !drag.h) reset();
  });
  dots.forEach((d, i) =>
    d.addEventListener("click", () => go(i, i === mod(current + 1) ? -1 : 1)),
  );
  carousel.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
      e.preventDefault();
      let dir = e.key === "ArrowRight" ? 1 : -1;
      go(current + dir, -dir);
    }
  });
  carousel.addEventListener("mouseenter", stop);
  carousel.addEventListener("mouseleave", start);
  carousel.addEventListener("focusin", stop);
  carousel.addEventListener("focusout", () => setTimeout(start, 0));
  document.addEventListener("visibilitychange", () =>
    document.hidden ? stop() : start(),
  );
  render();
  start();
})();
