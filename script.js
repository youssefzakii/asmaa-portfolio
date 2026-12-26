/* Renders everything from content.js — you normally don't need to edit this file. */
(function () {
  const P = PORTFOLIO;
  const $ = (id) => document.getElementById(id);
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const initials = (n) => n.split(" ").map((w) => w[0]).join("").slice(0, 2).toUpperCase();

  /* --- Social icons (simple SVG paths) --- */
  const ICONS = {
    linkedin: '<path d="M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9h4v12H3zM9 9h3.8v1.7h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.5c0-1.3 0-3-1.8-3s-2.1 1.4-2.1 2.9V21H9z"/>',
    dribbble: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.6 4.6a8.4 8.4 0 0 1 1.9 5.2c-2.8-.6-5.3-.5-7.5 0l-.6-1.4c2.5-1 4.7-2.3 6.2-3.8zM12 3.6c2 0 3.8.7 5.3 1.9-1.4 1.4-3.4 2.6-5.7 3.5A40 40 0 0 0 8.6 4.3 8.4 8.4 0 0 1 12 3.6zM7 5c1.1 1.4 2.2 3 3.1 4.6-2.6.8-5.4 1.2-6.5 1.2A8.4 8.4 0 0 1 7 5zM3.6 12.4c1.5 0 4.7-.4 7.3-1.3l.5 1.2c-3 1-5.4 2.9-6.9 5.3a8.4 8.4 0 0 1-.9-5.2zm8.4 8a8.3 8.3 0 0 1-5.6-2.1c1.3-2.2 3.5-3.9 6.2-4.8.8 2.1 1.3 4.3 1.6 6.4-.7.3-1.4.5-2.2.5zm3.7-1.2c-.3-2-.8-4-1.4-5.9 2-.4 4.2-.3 6.2.2a8.4 8.4 0 0 1-4.8 5.7z"/>',
    behance: '<path d="M8.2 11.3c.9-.4 1.5-1.2 1.5-2.4C9.7 6.7 8 6 6 6H1v12h5.2c2.1 0 4-1 4-3.4 0-1.5-.7-2.7-2-3.3zM3.3 8h2.3c.9 0 1.7.3 1.7 1.3S6.7 10.6 5.8 10.6H3.3zm2.6 8H3.3v-3.3h2.7c1.1 0 1.8.5 1.8 1.7S7 16 5.9 16zM16.9 8.7c-2.9 0-4.8 2.1-4.8 4.8 0 2.9 1.8 4.8 4.8 4.8 2.2 0 3.7-1 4.4-3.2h-2.3c-.2.8-1.2 1.2-2 1.2-1.5 0-2.3-.8-2.3-2.3h6.8c.1-3-1.5-5.3-4.6-5.3zm-2.2 4c.1-1.2.9-2 2.1-2 1.3 0 1.9.7 2 2zM14.5 6.5h4.9v1.3h-4.9z"/>',
    instagram: '<path d="M12 7a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zM17.3 5.5a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4zM12 2c-2.7 0-3 0-4.1.1C4.2 2.3 2.3 4.2 2.1 7.9 2 9 2 9.3 2 12s0 3 .1 4.1c.2 3.7 2.1 5.6 5.8 5.8 1.1.1 1.4.1 4.1.1s3 0 4.1-.1c3.7-.2 5.6-2.1 5.8-5.8.1-1.1.1-1.4.1-4.1s0-3-.1-4.1c-.2-3.7-2.1-5.6-5.8-5.8C15 2 14.7 2 12 2zm0 1.8c2.7 0 3 0 4 .1 2.7.1 4 1.4 4.1 4.1.1 1 .1 1.3.1 4s0 3-.1 4c-.1 2.7-1.4 4-4.1 4.1-1 .1-1.3.1-4 .1s-3 0-4-.1c-2.7-.1-4-1.4-4.1-4.1-.1-1-.1-1.3-.1-4s0-3 .1-4C4 5.3 5.3 4 8 3.9c1-.1 1.3-.1 4-.1z"/>',
    x: '<path d="M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.2-8.3L1.8 3h6.4l4.4 5.9zm-1.1 16.2h1.7L7.4 4.7H5.6z"/>',
    github: '<path d="M12 2a10 10 0 0 0-3.2 19.5c.5.1.7-.2.7-.5v-1.7c-2.8.6-3.4-1.3-3.4-1.3-.4-1.2-1.1-1.5-1.1-1.5-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.6 2.4 1.1 3 .9.1-.7.4-1.1.6-1.4-2.2-.3-4.6-1.1-4.6-5 0-1.1.4-2 1-2.7-.1-.3-.4-1.3.1-2.7 0 0 .8-.3 2.8 1a9.6 9.6 0 0 1 5 0c1.9-1.3 2.7-1 2.7-1 .6 1.4.2 2.4.1 2.7.6.7 1 1.6 1 2.7 0 3.9-2.3 4.7-4.6 5 .4.3.7.9.7 1.9V21c0 .3.2.6.7.5A10 10 0 0 0 12 2z"/>',
    medium: '<path d="M7 7a5 5 0 1 1 0 10A5 5 0 0 1 7 7zm8 .5c1.4 0 2.5 2 2.5 4.5s-1.1 4.5-2.5 4.5-2.5-2-2.5-4.5 1.1-4.5 2.5-4.5zm4.5.8c.5 0 .9 1.7.9 3.7s-.4 3.7-.9 3.7-.9-1.7-.9-3.7.4-3.7.9-3.7z"/>',
    website: '<path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm6.9 6h-3a15 15 0 0 0-1.4-4A8.1 8.1 0 0 1 18.9 8zM12 4c.8 1.2 1.5 2.5 1.9 4h-3.8c.4-1.5 1.1-2.8 1.9-4zM4.3 14a8 8 0 0 1 0-4h3.4a16 16 0 0 0 0 4zm.8 2h3c.3 1.4.8 2.8 1.4 4A8.1 8.1 0 0 1 5.1 16zm3-8h-3a8.1 8.1 0 0 1 4.4-4c-.6 1.2-1.1 2.6-1.4 4zM12 20c-.8-1.2-1.5-2.5-1.9-4h3.8c-.4 1.5-1.1 2.8-1.9 4zm2.3-6H9.7a14 14 0 0 1 0-4h4.6a14 14 0 0 1 0 4zm.2 6c.6-1.2 1.1-2.6 1.4-4h3a8.1 8.1 0 0 1-4.4 4zm1.8-6a16 16 0 0 0 0-4h3.4a8 8 0 0 1 0 4z"/>',
    email: '<path d="M3 5h18a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zm9 7.1L4.4 7H4v.4l8 5.4 8-5.4V7h-.4z"/>'
  };
  const svg = (k) => `<svg viewBox="0 0 24 24" aria-hidden="true">${ICONS[k] || ICONS.website}</svg>`;

  /* --- Hero --- */
  document.title = `${P.name} — ${P.role}`;
  const [first, ...rest] = P.name.split(" ");
  $("logo").innerHTML = `<span class="mark">${esc(initials(P.name))}</span><span class="word">${esc(first)}<b>.</b>${esc(rest.join(" "))}</span>`;
  $("logo").setAttribute("aria-label", P.name + " — home");
  $("heroName").textContent = P.name;
  $("heroRole").textContent = P.role;
  $("headline").textContent = P.headline;
  $("meta").textContent = [P.location, P.experienceYears].filter(Boolean).join(" · ");
  if (P.status) $("badge").innerHTML = `<span class="dot"></span> ${esc(P.status)}`;
  else $("badge").style.display = "none";
  $("avatar").innerHTML = P.photo
    ? `<img src="${esc(P.photo)}" alt="${esc(P.name)}" onerror="this.parentNode.textContent='${initials(P.name)}'">`
    : initials(P.name);
  if (P.cvLink) {
    $("cvBtn").href = encodeURI(P.cvLink);   // handles spaces in the filename
    $("cvBtn").setAttribute("download", P.cvLink.split("/").pop());   // download instead of navigating away
  } else $("cvBtn").remove();

  /* --- Marquee --- */
  const words = [...P.skills, ...P.skills];
  $("marquee").innerHTML = words.map((w) => `<span>${esc(w)}</span>`).join("");

  /* --- About --- */
  $("aboutText").innerHTML = P.about.map((p) => `<p>${esc(p)}</p>`).join("");
  $("skills").innerHTML = P.skills.map((s) => `<span class="chip">${esc(s)}</span>`).join("");
  $("experience").innerHTML = P.experience.map((e) => `
    <li>
      <span class="logo-box">${e.logo ? `<img src="${esc(e.logo)}" alt="" style="width:100%;border-radius:12px">` : esc(initials(e.company))}</span>
      <span><strong>${esc(e.title)}</strong><small>${esc(e.company)}</small></span>
      <small>${esc(e.period)}</small>
    </li>`).join("");

  /* --- Projects + filters --- */
  const cats = ["All", ...new Set(P.projects.map((p) => p.category))];
  const renderProjects = (cat) => {
    $("projects").innerHTML = P.projects
      .map((p, i) => ({ p, i }))
      .filter(({ p }) => cat === "All" || p.category === cat)
      .map(({ p, i }) => `
      <a class="card reveal in" data-index="${i}" href="${esc(p.presentation ? encodeURI(p.presentation) : (p.link || "#"))}" ${(p.presentation || (p.link && p.link !== "#")) ? 'target="_blank" rel="noopener"' : ""}>
        <div class="thumb">
          ${p.image
            ? `<img src="${esc(encodeURI(p.image))}" alt="${esc(p.title)} cover" loading="lazy"${p.imagePosition ? ` style="object-position:${esc(p.imagePosition)}"` : ""}>`
            : `<div class="placeholder"${p.color ? ` style="background:${esc(p.color)}"` : ""}>
                 <span class="num">${String(i + 1).padStart(2, "0")} / ${esc(p.category)}</span>
                 <span class="cover" ${/[\u0600-\u06FF]/.test(p.coverTitle || "") ? 'dir="rtl" lang="ar"' : ""}>${esc(p.coverTitle || p.title)}</span>
               </div>`}
          ${p.presentation ? '<span class="play">▶ View presentation</span>' : ""}
        </div>
        <div class="card-body">
          <div class="card-top"><span>${esc(p.category)}</span><span>${esc(p.year)}</span></div>
          <h3>${esc(p.title)} <span class="arrow">↗</span></h3>
          <p>${esc(p.description)}</p>
          <div class="chips">${(p.tags || []).map((t) => `<span class="chip">${esc(t)}</span>`).join("")}</div>
        </div>
      </a>`).join("");
  };
  $("filters").innerHTML = cats.map((c, i) => `<button class="${i === 0 ? "active" : ""}" data-cat="${esc(c)}">${esc(c)}</button>`).join("");
  $("filters").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (!b) return;
    document.querySelectorAll(".filters button").forEach((x) => x.classList.toggle("active", x === b));
    renderProjects(b.dataset.cat);
  });
  renderProjects("All");

  /* --- Presentation viewer --- */
  const withDeck = P.projects.map((p, i) => i).filter((i) => P.projects[i].presentation);
  let current = -1, lastFocus = null;
  const openViewer = (i) => {
    const p = P.projects[i];
    current = i;
    $("viewerTitle").textContent = p.title;
    $("viewerFrame").src = encodeURI(p.presentation);
    $("viewerOpen").href = encodeURI(p.presentation);
    $("viewerPrev").hidden = $("viewerNext").hidden = withDeck.length < 2;
    if ($("viewer").hidden) lastFocus = document.activeElement;
    $("viewer").hidden = false;
    document.body.classList.add("no-scroll");
    $("viewerFrame").focus();            // so arrow keys control the slides
  };
  const closeViewer = () => {
    $("viewer").hidden = true;
    $("viewerFrame").src = "about:blank";
    document.body.classList.remove("no-scroll");
    if (lastFocus) lastFocus.focus();
  };
  const step = (d) => {
    const pos = withDeck.indexOf(current);
    openViewer(withDeck[(pos + d + withDeck.length) % withDeck.length]);
  };
  $("projects").addEventListener("click", (e) => {
    const card = e.target.closest(".card");
    if (!card) return;
    const i = +card.dataset.index;
    if (P.projects[i].presentation) { e.preventDefault(); openViewer(i); }
  });
  $("viewerClose").addEventListener("click", closeViewer);
  $("viewerPrev").addEventListener("click", () => step(-1));
  $("viewerNext").addEventListener("click", () => step(1));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !$("viewer").hidden) closeViewer(); });

  /* --- Contact --- */
  $("emailLink").textContent = P.email;
  $("emailLink").href = "mailto:" + P.email;
  $("socials").innerHTML = P.socials.map((s) => `
    <a class="social" href="${esc(s.url)}" target="_blank" rel="noopener">${svg(s.icon)}${esc(s.label)}</a>`).join("");
  $("footer").textContent = `© ${new Date().getFullYear()} ${P.name}. Designed with care.`;

  /* --- Theme toggle (remembered per browser) --- */
  const root = document.documentElement;
  try { const t = localStorage.getItem("theme"); if (t) root.dataset.theme = t; } catch (_) {}
  $("themeToggle").addEventListener("click", () => {
    root.dataset.theme = root.dataset.theme === "light" ? "dark" : "light";
    try { localStorage.setItem("theme", root.dataset.theme); } catch (_) {}
  });

  /* --- Scroll reveal --- */
  const io = new IntersectionObserver((entries) => entries.forEach((en) => {
    if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal:not(.in)").forEach((el) => io.observe(el));
})();
