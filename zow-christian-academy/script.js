// The school's WhatsApp number: digits only, with the country code, such as
// 263771234567. While it is empty, WhatsApp opens and asks who to send to.
const WHATSAPP = "";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const whatsapp = (text) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;
const still = matchMedia("(prefers-reduced-motion: reduce)").matches;

document.documentElement.classList.add("js");


document.documentElement.classList.add("js");

// The verse: one more word is lit for every step of the scroll.
const verse = $(".verse blockquote");
const words = $$("span", verse);
const light = () => {
  const { top, height } = verse.getBoundingClientRect();
  const done = (innerHeight * 0.85 - top) / (height + innerHeight * 0.25);
  words.forEach((w, i) =>
    w.classList.toggle("lit", still || i < done * words.length),
  );
};
light();
new IntersectionObserver(([e]) =>
  (e.isIntersecting ? addEventListener : removeEventListener)("scroll", light, {
    passive: true,
  }),
).observe($(".verse"));

// Words rise once. Only what is still below the screen waits.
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
  $$("h2, .one p, .words, dl div, form, .bless").forEach(
    (e) => seen.observe(e),
  );
}

// Talk to us: after the hero, and out of the way of the form and footer.
const talk = $(".talk");
talk.href = whatsapp("Hello Zow Christian Academy, I would like to know more.");
const near = new Set();
let past = false;
const place = () => talk.classList.toggle("show", past && !near.size);
new IntersectionObserver(([e]) => {
  past = !e.isIntersecting;
  place();
}, { rootMargin: "0px" }).observe($(".hero"));
const avoid = new IntersectionObserver((entries) => {
  entries.forEach((e) => near[e.isIntersecting ? "add" : "delete"](e.target));
  place();
});
[$("#visit"), $("body > footer")].forEach((e) => avoid.observe(e));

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
    `Hello Zow Christian Academy, my name is ${name.trim()}.`,
    `My child is ${age.trim()} years old.`,
    note.trim(),
  ];
  window.open(whatsapp(text.filter(Boolean).join("\n")), "_blank", "noopener");
});
