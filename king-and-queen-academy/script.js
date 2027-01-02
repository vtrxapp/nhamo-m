// The school's WhatsApp number: digits only, with the country code, such as
// 263771234567. While it is empty, WhatsApp opens and asks who to send to.
const WHATSAPP = "";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const whatsapp = (text) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");
$$(".hero .pc").forEach((p, i) => p.style.setProperty("--i", i));

// The pawn is promoted when it reaches the last rank.
const walker = $(".walker");
const last = $(".rank:last-child");
new IntersectionObserver(
  ([e]) => walker.classList.toggle("crowned", e.isIntersecting),
  // Reaches far above the screen, so jumping back up the page is noticed too.
  { rootMargin: "100000px 0px -50% 0px" },
).observe(last);

// The pieces: where each can go from the middle of a five by five board.
const lines = {
  rook: [[0, 1], [0, -1], [1, 0], [-1, 0]],
  bishop: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
};
lines.queen = [...lines.rook, ...lines.bishop];
const moves = {
  ...Object.fromEntries(
    Object.entries(lines).map(([k, v]) => [
      k,
      v.flatMap(([x, y]) => [[x, y, 1], [2 * x, 2 * y, 2]]),
    ]),
  ),
  king: lines.queen.map(([x, y]) => [x, y, 1]),
  knight: [1, -1].flatMap((a) =>
    [2, -2].flatMap((b) => [[a, b, 1], [b, a, 2]]),
  ),
};
const squares = $$(".moves i");
const mover = $(".mover");
const tabs = $$("[role=tab]");
const panel = $("#panel");

function show(tab) {
  const piece = tab.id.slice(2);
  tabs.forEach((t) => {
    t.setAttribute("aria-selected", t === tab);
    t.tabIndex = t === tab ? 0 : -1;
  });
  panel.setAttribute("aria-labelledby", tab.id);
  $("h3", panel).textContent = tab.dataset.title;
  $("p", panel).textContent = tab.dataset.text;
  $("use", mover).setAttribute("href", `#${piece}`);
  mover.classList.remove("in");
  void mover.offsetWidth;
  mover.classList.add("in");
  squares.forEach((s) => s.classList.remove("on"));
  for (const [x, y, n] of moves[piece]) {
    const s = squares[(y + 2) * 5 + x + 2];
    s.style.setProperty("--n", n);
    s.classList.add("on");
  }
}
tabs.forEach((tab, i) => {
  tab.addEventListener("click", () => show(tab));
  tab.addEventListener("keydown", (e) => {
    const to = { ArrowRight: i + 1, ArrowLeft: i - 1, Home: 0, End: -1 }[e.key];
    if (to === undefined) return;
    e.preventDefault();
    const next = tabs.at(to % tabs.length);
    next.focus();
    show(next);
  });
});
show(tabs[0]);

// Headings and photographs rise once. Only what is still below the screen waits.
if (!still) {
  const seen = new IntersectionObserver(
    (entries) =>
      entries.forEach(({ target: t, isIntersecting, boundingClientRect: b }) => {
        if (isIntersecting) {
          if (t.classList.replace("wait", "seen")) seen.unobserve(t);
          else seen.unobserve(t);
        } else if (b.top > 0) t.classList.add("wait");
      }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  $$("h2, .intro p, .rank-text, .play, .photo img").forEach(
    (e) => !e.closest(".hero") && seen.observe(e),
  );
}

// Talk to us: after the hero, and out of the way of the form and footer.
const talk = $(".talk");
talk.href = whatsapp("Hello King and Queen Academy, I would like to know more.");
const near = new Set();
let past = false;
const place = () => talk.classList.toggle("show", past && !near.size);
new IntersectionObserver(([e]) => {
  past = !e.isIntersecting;
  place();
}, { rootMargin: "-72px 0px 0px 0px" }).observe($(".hero"));
const avoid = new IntersectionObserver((entries) => {
  entries.forEach((e) => near[e.isIntersecting ? "add" : "delete"](e.target));
  place();
});
[$("#move"), $("body > footer")].forEach((e) => avoid.observe(e));

// Enquiry: checks the two required answers, then opens WhatsApp.
const form = $("#enquiry");
const valid = { name: (v) => v.length > 1, age: (v) => /^([2-9]|1\d)$/.test(v) };
const check = (field) => {
  const ok = valid[field.name](field.value.trim());
  field.setAttribute("aria-invalid", !ok);
  $(`#e-${field.name}`).hidden = ok;
  return ok;
};
form.addEventListener("input", ({ target: t }) => {
  if (t.getAttribute("aria-invalid") === "true") check(t);
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const wrong = [form.elements.name, form.elements.age].filter((f) => !check(f));
  if (wrong.length) return wrong[0].focus();
  const { name, age, note } = Object.fromEntries(new FormData(form));
  const text = [
    `Hello King and Queen Academy, my name is ${name.trim()}.`,
    `My child is ${age.trim()} years old.`,
    note.trim(),
  ];
  window.open(whatsapp(text.filter(Boolean).join("\n")), "_blank", "noopener");
});
