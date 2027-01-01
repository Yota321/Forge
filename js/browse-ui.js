/* =========================================================================
   BROWSE UI (js/browse-ui.js): the shelves and the icon family used wherever the library is browsed (Compare chapters, the character hub).

   - One icon family: 20 x 20 grid, 1.7 stroke, round caps and joins, currentColor (so dark and light themes just work). No emoji, no icon library.
   - A SHELF is a titled, summarised, collapsible group (icon, title, one line, count). Its contents are built only when it is first opened.
   - An ITEM is one entry inside a shelf (a world, a team, a situation): a row that opens into its card, also built on first open.
   - Open state is remembered (localStorage, small and capped); a shelf that was open last time is open again. Opening a shelf keeps the
     header where it was on screen, so the page never jumps under the reader.
   - Buttons with aria-expanded and aria-controls, not <details>: the navigation layer (js/nav.js) restores [aria-expanded] by position and
     <details> by count, and lazily built content must not change that count.
   ========================================================================= */
(function(){
  "use strict";
  const BW = window.BW = {};
  const ICONS = {
    film: '<rect x="3" y="4" width="14" height="12" rx="2"/><path d="M7 4v12M13 4v12M3 8h4M13 8h4M3 12h4M13 12h4"/>',
    anime: '<path d="M2.5 10s2.7-5 7.5-5 7.5 5 7.5 5-2.7 5-7.5 5-7.5-5-7.5-5z"/><circle cx="10" cy="10" r="2.4"/>',
    gamepad: '<rect x="2.5" y="6.5" width="15" height="8" rx="4"/><path d="M6.5 9v3M5 10.5h3M12.8 9.8h.01M14.6 11.4h.01"/>',
    tv: '<rect x="3" y="5.5" width="14" height="10" rx="2"/><path d="M7 2.8 10 5.5l3-2.7M7.5 17.5h5"/>',
    comic: '<path d="M3.5 4.5h13v8.5H10l-3.5 3v-3h-3z"/><path d="M7 8.8h6"/>',
    book: '<path d="M4 3.5h8.5A2.5 2.5 0 0 1 15 6v10.5H6.5A2.5 2.5 0 0 1 4 14z"/><path d="M4 14a2.5 2.5 0 0 1 2.5-2.5H15"/>',
    myth: '<circle cx="10" cy="10" r="3"/><path d="M10 2.5v2.2M10 15.3v2.2M2.5 10h2.2M15.3 10h2.2M4.7 4.7l1.6 1.6M13.7 13.7l1.6 1.6M15.3 4.7l-1.6 1.6M6.3 13.7l-1.6 1.6"/>',
    spark: '<path d="M9 2.5c.6 3 1.9 4.9 4.9 5.5-3 .6-4.3 1.9-4.9 4.9-.6-3-1.9-4.3-4.9-4.9C7.1 7.4 8.4 5.5 9 2.5z"/><path d="M15.5 12.5v4M13.5 14.5h4"/>',
    castle: '<path d="M4 16.5V8l2-1.5V4.5h1.5V6L10 5l2.5 1V4.5H14v2L16 8v8.5zM8.5 16.5V13a1.5 1.5 0 0 1 3 0v3.5"/>',
    rocket: '<path d="M10 2.5c3 1.8 4.5 5 4.5 8l-2 2.5h-5l-2-2.5c0-3 1.5-6.2 4.5-8z"/><circle cx="10" cy="8.5" r="1.4"/><path d="M7.5 13 5.5 16.5l3-1M12.5 13l2 3.5-3-1"/>',
    bolt: '<path d="M11 2.5 4.5 11H9l-1 6.5L15.5 8.5H11z"/>',
    ruins: '<path d="M3 16.5h14M4.5 16.5V9l2-1 1.5 2 1.5-3 2 2.5 1.5-1.5 2 1.5v7"/>',
    wand: '<path d="M4 16 13 7"/><path d="M13 7l1.5-1.5M13.5 3v2M17 7.5h-2M7 3.5l.6 1.6M4 6.5l1.5.6"/>',
    ghost: '<path d="M4.5 16.5V9a5.5 5.5 0 0 1 11 0v7.5l-2-1.5-1.8 1.5-1.7-1.5-1.7 1.5L6.5 15z"/><path d="M8 9h.01M12 9h.01"/>',
    campfire: '<path d="M10 3c1 2.5 3.5 3.8 3.5 7a3.5 3.5 0 0 1-7 0c0-1.5.8-2.4 1.5-3.3.3 1 .9 1.5 1.5 1.5C9.5 6.5 9.5 4.5 10 3z"/><path d="M4 17l12-3M4 14l12 3"/>',
    building: '<path d="M5 17V4.5h7V17M12 8.5h3V17M3.5 17h13M7.5 7.5h2M7.5 10.5h2M7.5 13.5h2"/>',
    school: '<path d="M2.5 8 10 4.5 17.5 8 10 11.5z"/><path d="M5.5 9.7v3.6c0 1 2 2.2 4.5 2.2s4.5-1.2 4.5-2.2V9.7M17.5 8v5"/>',
    flag: '<path d="M5 17.5V3.5M5 4.5h9l-1.8 3 1.8 3H5"/>',
    guild: '<path d="M10 2.5 16 5v4.5c0 3.5-2.5 6-6 8-3.5-2-6-4.5-6-8V5z"/><path d="M10 7v5M7.5 9.5h5"/>',
    house: '<path d="M3 9.5 10 3.5l7 6M5 8.5V17h10V8.5M8.5 17v-4.5h3V17"/>',
    order: '<circle cx="10" cy="10" r="7"/><path d="M10 5.5v9M6.5 8.5h7"/>',
    shield: '<path d="M10 2.5 16 5v4.5c0 3.5-2.5 6-6 8-3.5-2-6-4.5-6-8V5z"/>',
    badge: '<rect x="4" y="3" width="12" height="14" rx="2"/><circle cx="10" cy="8" r="2"/><path d="M6.8 14c.5-1.7 1.7-2.5 3.2-2.5s2.7.8 3.2 2.5"/>',
    crew: '<circle cx="7" cy="7" r="2.4"/><circle cx="13.5" cy="8" r="2"/><path d="M2.5 16c.4-2.8 2.2-4.2 4.5-4.2s4.1 1.4 4.5 4.2M12 12c2.4-.3 4.5.8 5 4"/>',
    institution: '<path d="M3 8l7-4.5L17 8z"/><path d="M5 9.5V15M8.5 9.5V15M11.5 9.5V15M15 9.5V15M3.5 16.5h13"/>',
    compass: '<circle cx="10" cy="10" r="7"/><path d="m12.8 7.2-1.6 4-4 1.6 1.6-4z"/>',
    heart: '<path d="M10 16.5S3.5 12.5 3.5 7.8A3.3 3.3 0 0 1 10 6.3a3.3 3.3 0 0 1 6.5 1.5c0 4.7-6.5 8.7-6.5 8.7z"/>',
    puzzle: '<path d="M4 6.5h3.2a1.8 1.8 0 1 1 3.6 0H14V10a1.8 1.8 0 1 1 0 3.6V17H4z"/>',
    suitcase: '<rect x="3" y="6.5" width="14" height="10" rx="2"/><path d="M7.5 6.5V5A1.5 1.5 0 0 1 9 3.5h2A1.5 1.5 0 0 1 12.5 5v1.5M3 11h14"/>',
    mask: '<path d="M3.5 4.5h13v5c0 3.6-2.6 6-6.5 6s-6.5-2.4-6.5-6z"/><path d="M6.8 8.5h2M11.2 8.5h2M7.5 12c.7.8 1.6 1.2 2.5 1.2s1.8-.4 2.5-1.2"/>',
    scales: '<path d="M10 3.5v13M6 16.5h8M4 6.5h12M4 6.5 2.3 11a2.4 2.4 0 0 0 3.4 0zM16 6.5 14.3 11a2.4 2.4 0 0 0 3.4 0z"/>',
    alert: '<path d="M10 3 17.5 16.5h-15z"/><path d="M10 8v4M10 14.2h.01"/>',
    globe: '<circle cx="10" cy="10" r="7"/><path d="M3 10h14M10 3c2.3 2 3.3 4.4 3.3 7S12.3 15 10 17c-2.3-2-3.3-4.4-3.3-7S7.7 5 10 3z"/>',
    user: '<circle cx="10" cy="7" r="3"/><path d="M4 16.5c.6-3.2 3-5 6-5s5.4 1.8 6 5"/>',
    arrowUp: '<path d="M10 16.5v-12M5.5 9 10 4.5 14.5 9"/>',
    pulse: '<path d="M2.5 10.5h3.5l2-5 3.5 9 2-4h4"/>',
    chevron: '<path d="M6 8l4 4 4-4"/>',
    arrow: '<path d="M5 15 15 5M7 5h8v8"/>',
    layers: '<path d="M10 3.5 17 8l-7 4.5L3 8z"/><path d="m4.6 10.8-1.6 1 7 4.5 7-4.5-1.6-1"/>',
    chat: '<path d="M3.5 4.5h13v9h-6.5l-3.5 3v-3h-3z"/>',
    star: '<path d="M10 3l2 4.2 4.5.6-3.3 3.1.8 4.6L10 13.3l-4 2.2.8-4.6L3.5 7.8 8 7.2z"/>'
  };
  BW.icons = ICONS;
  BW.icon = (name, cls) => `<svg class="bw-ico${cls ? " " + cls : ""}" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${ICONS[name] || ICONS.spark}</svg>`;

  const esc = s => String(s == null ? "" : s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  BW.esc = esc;

  /* ------------------------------------------------------------ remembered open state */
  const KEY = "pf_bw_open", CAP = 160;
  let openMap = {};
  try{ openMap = JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch(e){ openMap = {}; }
  const remember = (key, on) => {
    if (!key) return;
    if (on) openMap[key] = 1; else delete openMap[key];
    const keys = Object.keys(openMap); if (keys.length > CAP) keys.slice(0, keys.length - CAP).forEach(k => { delete openMap[k]; });
    try{ localStorage.setItem(KEY, JSON.stringify(openMap)); } catch(e){ /* private mode: it just will not be remembered */ }
  };
  BW.isOpen = key => !!openMap[key];

  /* ------------------------------------------------------------ builders for the content of a closed shelf / item, keyed by element id */
  const lazy = new Map(); let uid = 0;
  BW.reset = () => { lazy.clear(); };      // a page calls this before it renders, so builders from the last render do not pile up

  function build(id, fn){
    const body = document.getElementById(id); if (!body || body.dataset.ready === "1") return;
    let html = "";
    try{ html = (fn || lazy.get(id) || (() => ""))() || ""; } catch(e){ html = `<p class="bw-empty">This part could not be built. Reload the page and try again.</p>`; }
    body.innerHTML = html; body.dataset.ready = "1"; lazy.delete(id);
    openRemembered(body);
  }
  /* things inside that were open last time open again (their own bodies are built now) */
  function openRemembered(scope){
    scope.querySelectorAll("[data-bw][aria-expanded='false']").forEach(b => { if (b.dataset.bwKey && openMap[b.dataset.bwKey]) BW.toggle(b, true, true); });
  }

  /* o: { key, title, blurb, icon, count, level, cls, html | lazy:()=>html, open } */
  BW.shelf = function(o){
    const id = "bw" + (++uid), on = o.open != null ? o.open : !!openMap[o.key];
    if (o.lazy) lazy.set(id, o.lazy);
    const ready = on || !o.lazy;
    return `<section class="bw-shelf ${o.cls || ""}" data-shelf="${esc(o.key)}">
      <h${o.level || 3} class="bw-shelf-head" aria-level="${o.level || 3}"><button type="button" class="bw-shelf-btn" id="${id}-b" data-bw="${id}" data-bw-key="${esc(o.key)}" aria-expanded="${on ? "true" : "false"}" aria-controls="${id}">
        <span class="bw-shelf-ico" aria-hidden="true">${BW.icon(o.icon)}</span>
        <span class="bw-shelf-text"><span class="bw-shelf-title">${o.title}</span>${o.blurb ? `<span class="bw-shelf-blurb">${o.blurb}</span>` : ""}</span>
        ${o.count != null ? `<span class="bw-count" aria-label="${o.count} entries">${o.count}</span>` : ""}<span class="bw-chev" aria-hidden="true">${BW.icon("chevron")}</span>
      </button></h${o.level || 3}>
      <div class="bw-shelf-body" id="${id}" role="region" aria-labelledby="${id}-b"${on ? "" : " hidden"}${ready ? ' data-ready="1"' : ""}>${on || !o.lazy ? (o.html != null ? o.html : (o.lazy ? lazyNow(id) : "")) : ""}</div>
    </section>`;
  };
  /* a shelf that starts open builds its contents straight away */
  function lazyNow(id){ const fn = lazy.get(id); lazy.delete(id); try{ return fn ? fn() : ""; } catch(e){ return `<p class="bw-empty">This part could not be built.</p>`; } }

  /* o: { key, title, sub, pct, icon, emblem, tag, cls, html | lazy } : a row that opens into a card */
  BW.item = function(o){
    const id = "bw" + (++uid), on = !!openMap[o.key];
    if (o.lazy) lazy.set(id, o.lazy);
    return `<article class="bw-item ${o.cls || ""}"${o.attrs ? " " + o.attrs : ""}>
      <h4 class="bw-item-head" aria-level="4"><button type="button" class="bw-item-btn" id="${id}-b" data-bw="${id}" data-bw-key="${esc(o.key)}" aria-expanded="${on ? "true" : "false"}" aria-controls="${id}">
        <span class="bw-item-lead" aria-hidden="true">${o.emblem || (o.icon ? BW.icon(o.icon) : "")}</span>
        <span class="bw-item-text"><span class="bw-item-title">${o.title}</span>${o.sub ? `<span class="bw-item-sub">${o.sub}</span>` : ""}${o.summary ? `<span class="bw-item-summary">${o.summary}</span>` : ""}</span>
        ${o.tag ? `<span class="bw-tag ${o.tagCls || ""}">${o.tag}</span>` : ""}${o.pct != null ? `<span class="bw-pct" aria-label="${o.pct} percent fit"><b>${o.pct}</b><i>%</i></span>` : ""}<span class="bw-chev" aria-hidden="true">${BW.icon("chevron")}</span>
      </button></h4>
      <div class="bw-item-body" id="${id}" role="region" aria-labelledby="${id}-b"${on ? "" : " hidden"}${o.lazy ? "" : ' data-ready="1"'}>${on ? (o.html != null ? o.html : lazyNow(id)) : (o.lazy ? "" : (o.html || ""))}</div>
    </article>`;
  };

  /* open or close one shelf / item. quiet = do not store it (used when restoring what was already stored) */
  BW.toggle = function(btn, force, quiet){
    const id = btn.getAttribute("aria-controls"), body = document.getElementById(id); if (!body) return;
    const willOpen = force != null ? !!force : btn.getAttribute("aria-expanded") !== "true";
    if (willOpen === (btn.getAttribute("aria-expanded") === "true") && body.dataset.ready === "1") return;
    const before = btn.getBoundingClientRect().top;
    if (willOpen) build(id);
    btn.setAttribute("aria-expanded", willOpen ? "true" : "false"); body.hidden = !willOpen;
    if (!quiet) remember(btn.dataset.bwKey, willOpen);
    if (!quiet){ const dy = btn.getBoundingClientRect().top - before; if (Math.abs(dy) > 1) window.scrollBy(0, dy); }   // the header stays where the reader's eye is
  };
  /* open the shelf and the item that hold something (used to come back to a situation after Back) */
  BW.reveal = function(el){
    let node = el;
    while (node && node !== document.body){
      const body = node.closest && node.closest(".bw-shelf-body, .bw-item-body"); if (!body) break;
      const btn = document.getElementById(body.id + "-b"); if (btn) BW.toggle(btn, true, true);
      node = body.parentElement;
    }
  };

  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-bw]"); if (!b) return;
    e.preventDefault(); BW.toggle(b);
  });

  /* "show more" inside a shelf: the rest of a long list is built in pages, never all at once */
  BW.pager = function(rows, page, renderRow, key){
    const pid = "bwp" + (++uid); BW._pages = BW._pages || {}; BW._pages[pid] = { rows, page, renderRow, at: page };
    const first = rows.slice(0, page).map(renderRow).join("");
    return `<div class="bw-list" id="${pid}">${first}</div>${rows.length > page ? `<div class="bw-more"><button type="button" class="btn btn-ghost btn-sm" data-bw-more="${pid}">Show ${Math.min(page, rows.length - page)} more <span class="bw-more-left">(${rows.length - page} left)</span></button></div>` : ""}`;
  };
  document.addEventListener("click", e => {
    const b = e.target.closest && e.target.closest("[data-bw-more]"); if (!b) return;
    const st = BW._pages && BW._pages[b.dataset.bwMore]; if (!st) return;
    const list = document.getElementById(b.dataset.bwMore); if (!list) return;
    const next = st.rows.slice(st.at, st.at + st.page); st.at += next.length;
    list.insertAdjacentHTML("beforeend", next.map(st.renderRow).join(""));
    const left = st.rows.length - st.at;
    if (left <= 0) b.parentElement.remove(); else b.innerHTML = `Show ${Math.min(st.page, left)} more <span class="bw-more-left">(${left} left)</span>`;
    const first = list.querySelectorAll(".bw-item")[st.at - next.length]; if (first){ const f = first.querySelector("a, button"); if (f) try{ f.focus({ preventScroll: true }); } catch(err){ /* ignore */ } }
  });
})();
