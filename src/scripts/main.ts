// Page behaviour: booking panel, mobile menu, route tabs, "open now" status and the week strip.
// Everything here is an enhancement: without JS every link still leads to a real section or channel.

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- schedule (BA-F002), Europe/Kyiv ---------- */
const HOURS: Record<number, [number, number]> = {
  0: [10, 16], 1: [8, 19], 2: [8, 19], 3: [8, 19], 4: [8, 19], 5: [8, 19], 6: [9, 16],
};

function kyivNow(): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Kyiv", weekday: "short", hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date());
  const get = (t: string) => parts.find((p) => p.type === t)?.value ?? "";
  const day = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"].indexOf(get("weekday"));
  const hour = Number(get("hour")) % 24;
  return { day: day < 0 ? new Date().getDay() : day, minutes: hour * 60 + Number(get("minute")) };
}

const pad = (h: number) => `${String(h).padStart(2, "0")}:00`;

function statusText(): string {
  const { day, minutes } = kyivNow();
  const [open, close] = HOURS[day];
  if (minutes >= open * 60 && minutes < close * 60) return `Відкрито зараз, до ${pad(close)}`;
  if (minutes < open * 60) return `Зачинено, відкриємо сьогодні о ${pad(open)}`;
  const next = (day + 1) % 7;
  return `Зачинено, відкриємо завтра о ${pad(HOURS[next][0])}`;
}

function initSchedule(): void {
  const { day } = kyivNow();
  document.querySelectorAll<HTMLElement>("[data-status]").forEach((el) => { el.textContent = statusText(); });
  document.querySelectorAll<HTMLElement>("[data-week]").forEach((list) => {
    const cells = Array.from(list.querySelectorAll<HTMLElement>("[data-day]"));
    cells.forEach((cell, i) => {
      const isToday = Number(cell.dataset.day) === day;
      cell.classList.toggle("is-today", isToday);
      const mark = cell.querySelector<HTMLElement>(".week__today");
      if (mark) mark.hidden = !isToday;
      if (isToday) {
        cell.setAttribute("aria-current", "date");
        list.parentElement?.style.setProperty("--today", String(i));
      }
    });
  });
  // Effect 5: the "today" marker travels to today's cell once the contacts strip is on screen.
  const full = document.querySelector<HTMLElement>("[data-week-full]");
  if (!full) return;
  if (reduceMotion || !("IntersectionObserver" in window)) { full.classList.add("is-set", "no-travel"); return; }
  const io = new IntersectionObserver((entries) => {
    if (entries.some((e) => e.isIntersecting)) { full.classList.add("is-set"); io.disconnect(); }
  }, { threshold: 0.6 });
  io.observe(full);
}

/* ---------- booking panel (R-UX-001) ---------- */
function initBooking(): void {
  const dialog = document.querySelector<HTMLDialogElement>("[data-booking]");
  if (!dialog || typeof dialog.showModal !== "function") return;
  const topic = dialog.querySelector<HTMLElement>("[data-booking-topic]");
  let source: HTMLElement | null = null;

  const close = () => {
    if (!dialog.open) return;
    dialog.classList.remove("is-open");
    const done = () => { dialog.close(); source?.focus(); };
    if (reduceMotion) done(); else window.setTimeout(done, 220);
  };

  document.addEventListener("click", (e) => {
    const trigger = (e.target as HTMLElement).closest<HTMLElement>("[data-book]");
    if (!trigger) return;
    e.preventDefault();
    source = trigger;
    const t = trigger.dataset.bookTopic;
    if (topic) { topic.hidden = !t; topic.textContent = t ? `Напрям: ${t}` : ""; }
    closeMenu();
    dialog.showModal();
    requestAnimationFrame(() => dialog.classList.add("is-open"));
  });
  dialog.addEventListener("cancel", (e) => { e.preventDefault(); close(); });
  dialog.querySelector("[data-booking-close]")?.addEventListener("click", close);
  dialog.addEventListener("click", (e) => { if (e.target === dialog) close(); });
}

/* ---------- mobile menu ---------- */
let closeMenu: () => void = () => {};
function initMenu(): void {
  const menu = document.querySelector<HTMLElement>("[data-menu]");
  const opener = document.querySelector<HTMLButtonElement>("[data-menu-open]");
  if (!menu || !opener) return;
  const open = () => {
    menu.hidden = false;
    opener.setAttribute("aria-expanded", "true");
    document.documentElement.classList.add("menu-open");
    menu.querySelector<HTMLElement>(".mmenu__close")?.focus();
  };
  closeMenu = () => {
    if (menu.hidden) return;
    menu.hidden = true;
    opener.setAttribute("aria-expanded", "false");
    document.documentElement.classList.remove("menu-open");
  };
  opener.addEventListener("click", open);
  menu.querySelectorAll<HTMLElement>("[data-menu-close]").forEach((el) => el.addEventListener("click", () => {
    const wasLink = el.tagName === "A";
    closeMenu();
    if (!wasLink) opener.focus();
  }));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !menu.hidden) { closeMenu(); opener.focus(); } });
}

/* ---------- route tabs (R-UX-004) ---------- */
function initTabs(): void {
  const root = document.querySelector<HTMLElement>("[data-tabs]");
  if (!root) return;
  const tabs = Array.from(root.querySelectorAll<HTMLButtonElement>("[role=tab]"));
  const panels = Array.from(root.querySelectorAll<HTMLElement>("[role=tabpanel]"));
  const strip = root.querySelector<HTMLElement>("[role=tablist]");
  const select = (id: string, focus = false, animate = true) => {
    tabs.forEach((t) => {
      const on = t.dataset.tab === id;
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      if (on && focus) t.focus({ preventScroll: true });
      // keep the chosen word in view inside the horizontal strip only (never scrolls the page)
      if (on && strip && strip.scrollWidth > strip.clientWidth) {
        const left = t.offsetLeft - strip.offsetLeft - parseFloat(getComputedStyle(strip).paddingLeft);
        strip.scrollTo({ left: Math.max(0, left), behavior: reduceMotion || !animate ? "auto" : "smooth" });
      }
    });
    panels.forEach((p) => {
      const on = p.dataset.panel === id;
      p.hidden = !on;
      p.classList.remove("is-entering");
      if (on && animate && !reduceMotion) { void p.offsetWidth; p.classList.add("is-entering"); }
    });
  };
  tabs.forEach((t, i) => {
    t.addEventListener("click", () => select(t.dataset.tab ?? ""));
    t.addEventListener("keydown", (e) => {
      const k = e.key;
      let n = -1;
      if (k === "ArrowRight") n = (i + 1) % tabs.length;
      else if (k === "ArrowLeft") n = (i - 1 + tabs.length) % tabs.length;
      else if (k === "Home") n = 0;
      else if (k === "End") n = tabs.length - 1;
      if (n >= 0) { e.preventDefault(); select(tabs[n].dataset.tab ?? "", true); }
    });
  });
  document.querySelectorAll<HTMLAnchorElement>("[data-tab-link]").forEach((a) => {
    const id = a.dataset.tabLink;
    if (id) a.addEventListener("click", () => select(id));
  });
  if (strip) {
    // the fade on the right edge says "more words"; it goes away once the strip is scrolled to its end
    const edge = () => strip.classList.toggle("is-end", strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 4);
    strip.addEventListener("scroll", edge, { passive: true });
    window.addEventListener("resize", edge);
    requestAnimationFrame(edge);
  }
  root.classList.add("is-tabbed");
  select(tabs[0]?.dataset.tab ?? "", false, false);
}

/* ---------- header hairline after scrolling ---------- */
function initHeader(): void {
  const header = document.querySelector<HTMLElement>("[data-header]");
  if (!header) return;
  const sentinel = document.createElement("div");
  sentinel.setAttribute("aria-hidden", "true");
  sentinel.style.cssText = "position:absolute;top:0;height:1px;width:1px";
  document.body.prepend(sentinel);
  new IntersectionObserver(([e]) => header.classList.toggle("is-scrolled", !e.isIntersecting)).observe(sentinel);
}

initMenu();
initBooking();
initTabs();
initSchedule();
initHeader();
