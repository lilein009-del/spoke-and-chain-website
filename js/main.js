// Mobile menu
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");
menuBtn.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", String(open));
});

// Saved theme
const themeBtn = document.getElementById("theme-btn");
function applyTheme(t) {
  document.documentElement.dataset.theme = t;
  themeBtn.setAttribute("aria-pressed", String(t === "dark"));
  themeBtn.textContent = t === "dark" ? "Light mode" : "Dark mode";
}
applyTheme(document.documentElement.dataset.theme || "light");
themeBtn.addEventListener("click", () => {
  const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
  applyTheme(next);
  try { localStorage.setItem("theme", next); } catch (e) {}
});

// Services filter
const filters = document.querySelectorAll(".filters button");
const items = document.querySelectorAll("#services li");
const count = document.getElementById("count");
filters.forEach(btn => btn.addEventListener("click", () => {
  filters.forEach(b => b.setAttribute("aria-pressed", String(b === btn)));
  const type = btn.dataset.filter;
  let shown = 0;
  items.forEach(li => {
    const show = type === "all" || li.dataset.type === type;
    li.hidden = !show;
    if (show) shown++;
  });
  count.textContent = shown + (shown === 1 ? " service shown" : " services shown");
}));
if (count) count.textContent = items.length + " services shown";

// Booking form validation
const form = document.getElementById("booking");
if (form) {
  const rules = {
    name: v => v.trim().length < 2 ? "Enter your name." : "",
    email: v => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) ? "" : "Enter an email like name@example.com.",
    msg: v => v.trim().length < 10 ? "Tell us a little more (at least 10 characters)." : ""
  };
  const check = id => {
    const field = form.elements[id];
    const message = rules[id](field.value);
    document.getElementById(id + "-err").textContent = message;
    field.setAttribute("aria-invalid", message ? "true" : "false");
    return !message;
  };
  Object.keys(rules).forEach(id => form.elements[id].addEventListener("blur", () => check(id)));
  form.addEventListener("submit", e => {
    e.preventDefault();
    const ok = Object.keys(rules).map(check).every(Boolean);
    const status = document.getElementById("form-status");
    if (ok) {
      status.textContent = "Thanks " + form.elements.name.value.trim().split(" ")[0] + ", we got your request.";
      form.reset();
    } else {
      status.textContent = "Fix the fields marked above and send again.";
      form.querySelector('[aria-invalid="true"]').focus();
    }
  });
}
