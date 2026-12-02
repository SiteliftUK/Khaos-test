(() => {
  const C = window.KHAOS, $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  $$("[data-social]").forEach(a => a.href = C.social[a.dataset.social]);
  $$("[data-directions]").forEach(a => a.href = C.directions);
  $$("[data-call]").forEach(a => { a.href = C.phoneHref; if (!a.textContent) a.textContent = "Call " + C.phone; });
  $$("[data-map]").forEach(f => f.src = C.mapEmbed);
  $$("[data-hours]").forEach(h => h.innerHTML = C.hours
    ? "<dl>" + C.hours.map(x => `<dt>${x[0]}</dt><dd>${x[1]}</dd>`).join("") + `</dl><p style="margin:1rem 0 0">${C.hoursNote || ""}</p>`
    : "Opening hours to be confirmed.");
  // Menu
  const tabs = $("#tabs"), panel = $("#panel");
  if (tabs) {
    const show = id => {
      const c = C.menu.find(m => m.id === id);
      $$("button", tabs).forEach(b => b.setAttribute("aria-selected", b.dataset.id === id));
      const items = c.items.map(i => `<div class="item"><b>${i.name}</b>${i.online ? '<span class="tag">to confirm</span>' : ""}${i.price ? ` · ${i.price}` : ""}${i.desc ? `<small>${i.desc}</small>` : ""}</div>`).join("");
      panel.innerHTML = `<h2>${c.title}</h2><p>${c.intro}</p>${items}<p class="note">Prices to follow once confirmed with the café. Items tagged “to confirm” appear in online listings only.</p>`;
      panel.classList.remove("in"); void panel.offsetWidth; panel.classList.add("in");
    };
    C.menu.forEach(m => { const b = document.createElement("button"); b.role = "tab"; b.dataset.id = m.id; b.textContent = m.title; b.onclick = () => show(m.id); tabs.append(b); });
    show(C.menu[0].id);
  }
  const g = $("#grid");
  if (g) g.innerHTML = C.gallery.map(x => `<figure class="${x.size || ""}"><img src="${x.src}" alt="${x.alt}" loading="lazy"></figure>`).join("");
  const ev = $("#events");
  if (ev) ev.innerHTML = C.events.length
    ? C.events.map(e => `<div class="ev"><b>${e.date}</b><div><h3>${e.title}</h3><p>${e.text}</p></div></div>`).join("")
    : `<div class="invite"><p>Events and announcements are posted on Khaos’s social pages. Follow on <a href="${C.social.instagram}" target="_blank" rel="noopener">Instagram</a> or <a href="${C.social.facebook}" target="_blank" rel="noopener">Facebook</a> to see what’s happening.</p></div>`;
  const t = $("#toggle"), links = $("#links");
  t.onclick = () => { const o = links.classList.toggle("open"); t.setAttribute("aria-expanded", o); };
  // Galaxy: twinkling starfield (static if reduced motion)
  const cv = $("#stars"), cx = cv.getContext("2d"), calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  let S = [];
  const size = () => { cv.width = innerWidth; cv.height = innerHeight; S = Array.from({ length: Math.min(160, innerWidth / 6) }, () => ({ x: Math.random() * cv.width, y: Math.random() * cv.height, r: Math.random() * 1.3 + .2, p: Math.random() * 6.28, s: Math.random() * .02 + .005, h: Math.random() < .3 ? 210 : 265 })); };
  const draw = () => { cx.clearRect(0, 0, cv.width, cv.height);
    S.forEach(s => { s.p += s.s; cx.globalAlpha = .35 + .65 * Math.abs(Math.sin(s.p)); cx.fillStyle = `hsl(${s.h},90%,88%)`; cx.beginPath(); cx.arc(s.x, s.y, s.r, 0, 6.28); cx.fill(); });
    if (!calm) requestAnimationFrame(draw); };
  size(); draw(); addEventListener("resize", () => { size(); if (calm) draw(); });
})();
