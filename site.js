(() => {
  const DATA = window.PORTFOLIO_DATA;
  const currentPage = document.body.dataset.page || "home";

  // Custom Nudge-style geometric icons
  const ICONS = {
    arch: `<svg viewBox="0 0 50 25" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M24.6953 7.73005C33.3767 7.73005 40.5429 14.2176 41.6103 22.6091C41.762 23.8022 40.7725 24.7822 39.5698 24.7822C38.3671 24.7822 37.4116 23.7995 37.2077 22.6142C36.1789 16.6348 30.9684 12.0854 24.6953 12.0854C18.4222 12.0854 13.2117 16.6348 12.1829 22.6142C11.979 23.7995 11.0235 24.7822 9.82082 24.7822C8.61811 24.7822 7.62854 23.8022 7.78029 22.6091C8.84764 14.2176 16.0138 7.73004 24.6953 7.73005Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.6953 0C37.6488 0 48.281 9.9382 49.3832 22.6057C49.4875 23.8039 48.5025 24.7822 47.2998 24.7822C46.0971 24.7822 45.1343 23.804 45.0078 22.6079C43.9223 12.3488 35.2423 4.3554 24.6953 4.3554C14.1483 4.3554 5.46833 12.3488 4.38284 22.6079C4.25629 23.804 3.29349 24.7822 2.09078 24.7822C0.888075 24.7822 -0.0969105 23.8039 0.00734477 22.6057C1.10956 9.9382 11.7418 0 24.6953 0Z"/><path fill-rule="evenodd" clip-rule="evenodd" d="M24.6953 15.1087C29.2952 15.1087 33.1453 18.3194 34.1267 22.622C34.3942 23.7946 33.3938 24.7822 32.1911 24.7822C30.9884 24.7822 30.0544 23.7674 29.575 22.6644C28.7565 20.7811 26.8797 19.4641 24.6953 19.4641C22.5109 19.4641 20.6341 20.7811 19.8156 22.6644C19.3362 23.7674 18.4022 24.7822 17.1995 24.7822C15.9968 24.7822 14.9965 23.7946 15.2639 22.622C16.2453 18.3194 20.0954 15.1087 24.6953 15.1087Z"/></svg>`,
    home: `<svg viewBox="0 0 357 357" xmlns="http://www.w3.org/2000/svg"><path d="M0 149.818L178.175 5.93915L356.35 149.818V356.349H271.712V295.155C271.712 243.496 229.834 201.618 178.175 201.618C126.515 201.618 84.6374 243.496 84.6374 295.155V356.349H0V149.818Z"/></svg>`,
    about: `<svg viewBox="0 0 357 357" xmlns="http://www.w3.org/2000/svg"><path d="M0 177.581C0 267.114 178.175 177.581 178.175 177.581C178.175 177.581 0 88.0481 0 177.581Z"/><path d="M356.35 177.581C356.35 267.114 178.175 177.581 178.175 177.581C178.175 177.581 356.35 88.0481 356.35 177.581Z"/><path d="M89.0877 331.885C166.625 376.651 178.175 177.581 178.175 177.581C178.175 177.581 11.55 287.118 89.0877 331.885Z"/><path d="M267.262 23.277C344.8 68.0435 178.175 177.581 178.175 177.581C178.175 177.581 189.725 -21.4894 267.262 23.277Z"/><path d="M267.262 331.885C189.724 376.651 178.175 177.581 178.175 177.581C178.175 177.581 344.8 287.118 267.262 331.885Z"/><path d="M89.0871 23.277C11.5494 68.0435 178.175 177.581 178.175 177.581C178.175 177.581 166.625 -21.4894 89.0871 23.277Z"/></svg>`,
    works: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M0.002 200C0 199.834 0 199.667 0 199.5C0 174.111 18.737 153.097 43.137 149.533C18.77 146.188 0 125.286 0 100C0 72.386 22.386 50 50 50H50.5C22.777 50 0.271 27.66 0.002 0H199.998C199.729 27.66 177.224 50 149.5 50H150C177.614 50 200 72.386 200 100C200 125.286 181.23 146.188 156.863 149.533C181.263 153.097 200 174.111 200 199.5V200H0.002Z"/></svg>`,
    services: `<svg viewBox="0 0 357 357" xmlns="http://www.w3.org/2000/svg"><path d="M290.751 178.175C330.786 159.769 356.35 131.752 356.35 100.372C356.35 44.938 276.578 0 178.175 0C79.7716 0 0 44.938 0 100.372C0 131.752 25.5633 159.769 65.5988 178.175C25.5633 196.58 0 224.597 0 255.978C0 311.412 79.7716 356.35 178.175 356.35C276.578 356.35 356.35 311.412 356.35 255.978C356.35 224.597 330.786 196.58 290.751 178.175Z"/></svg>`,
    heart: `<svg viewBox="0 0 357 357" xmlns="http://www.w3.org/2000/svg"><path d="M141.973 85.5469C106.123 54.7091 52.0556 58.797 21.2493 94.6746C-9.51888 130.508 -5.43715 184.493 30.3689 215.293L176.234 340.762L177.581 341.921L178.928 340.762L324.793 215.293C360.599 184.493 364.681 130.508 333.912 94.6746C303.106 58.797 249.039 54.7091 213.188 85.5469L177.581 116.176L141.973 85.5469Z"/></svg>`,
    bolt: `<svg viewBox="0 0 357 357" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M161.287 0H279.807L203.041 101.593H346.847L91.972 355.528L169.695 184.3H26.7266L161.287 0Z"/></svg>`,
    gmail: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4.2-8 5-8-5V6l8 5 8-5v2.2z"/></svg>`,
    chevron: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path fill-rule="evenodd" clip-rule="evenodd" d="M0 0L0 50L100 100L0 150L0 200L100 150V200L200 150V50L100 0V50L0 0ZM100 50V150L200 100L100 50Z"/></svg>`,
    play: `<svg viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M8 5v14l11-7z"/></svg>`,
    clover: `<svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg"><path stroke="#111212" stroke-width="2" fill="#2eb67d" d="M99.9995 168.564C29.6713 227.335 -27.3348 170.329 31.4359 100C-27.3348 29.6718 29.6713 -27.3343 99.9995 31.4363C170.314 -27.3343 227.334 29.6718 168.563 100C227.334 170.275 170.314 227.335 99.9995 168.564Z"/></svg>`,
    arrowRight: `<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M3 8h10M9 4l4 4-4 4"/></svg>`,
  };

  const NAV_ITEMS = [
    { id: "home", label: "Home", href: "index.html", icon: ICONS.home },
    { id: "about", label: "About", href: "about.html", icon: ICONS.about },
    { id: "works", label: "Works", href: "works.html", icon: ICONS.works },
    { id: "services", label: "Services", href: "services.html", icon: ICONS.services },
  ];

  const esc = (s) =>
    String(s ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");

  let toastEl = null;
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) {
      toastEl = document.createElement("div");
      toastEl.className = "toast";
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add("is-shown");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-shown"), 2400);
  }

  function rulerHTML(isBottom = false) {
    const ticks = [];
    for (let i = 0; i <= 56; i++) {
      const major = i % 2 === 0;
      ticks.push(`<div class="ruler-tick${major ? " ruler-tick--major" : ""}">${major ? `<span>${i * 50}</span>` : ""}</div>`);
    }
    return `<div class="ruler-strip${isBottom ? " ruler-strip--bottom" : ""}" aria-hidden="true"><div class="ruler-track">${ticks.join("")}</div></div>`;
  }

  function avatarHTML() {
    if (DATA.profile.profileImage) {
      return `<img src="${esc(DATA.profile.profileImage)}" alt="${esc(DATA.profile.name)}">`;
    }
    return esc(DATA.profile.monogram);
  }

  function mountHeader() {
    const header = document.getElementById("site-header");
    if (!header) return;
    const isContact = currentPage === "contact";
    header.className = "site-header";
    header.innerHTML = `
      <div class="nav-inner">
        <div class="nav-left">
          <a class="nav-brand" href="index.html" aria-label="${esc(DATA.profile.name)} Home">
            ${ICONS.arch}
          </a>
          <div class="nav-divider" aria-hidden="true"></div>
          <nav class="nav-links" aria-label="Primary navigation">
            ${NAV_ITEMS.map(
              (item) => `
              <a class="nav-link" href="${item.href}" ${currentPage === item.id || (currentPage === "project" && item.id === "works") ? 'aria-current="page"' : ""}>
                ${item.icon}<span>${item.label}</span>
              </a>`
            ).join("")}
          </nav>
        </div>

        <div class="nav-right">
          ${DATA.contact.email ? `<a class="nav-circle" href="mailto:${esc(DATA.contact.email)}" title="Email Me" aria-label="Email Me">${ICONS.gmail}</a>` : ""}
          <a class="nav-circle" href="${esc(DATA.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" title="Instagram @${esc(DATA.contact.instagramHandle)}">IG</a>
          <div class="nav-monogram" aria-hidden="true">${avatarHTML()}</div>
          <a class="nav-cta" href="contact.html" ${isContact ? 'style="background:#36c5f0;" aria-current="page"' : ""}>
            ${ICONS.heart}<span>Contact</span>
          </a>
        </div>

        <div class="mobile-controls">
          <div class="nav-monogram" aria-hidden="true">${avatarHTML()}</div>
          <button type="button" class="mobile-menu-btn" id="mobile-menu-btn" aria-expanded="false" aria-label="Toggle menu">Menu</button>
        </div>
      </div>

      <div class="mobile-drawer" id="mobile-drawer" data-open="false">
        ${NAV_ITEMS.map(
          (item) => `
          <a class="mobile-drawer-link" href="${item.href}" ${currentPage === item.id || (currentPage === "project" && item.id === "works") ? 'aria-current="page"' : ""}>
            ${item.icon}<span>${item.label}</span>
          </a>`
        ).join("")}
        <a class="mobile-drawer-link" href="contact.html" ${isContact ? 'aria-current="page"' : ""}>
          ${ICONS.heart}<span>Contact</span>
        </a>
        <div class="mobile-drawer-foot">
          <div style="display:flex;gap:10px;">
            ${DATA.contact.email ? `<a class="nav-circle" href="mailto:${esc(DATA.contact.email)}" title="Email Me" aria-label="Email Me">${ICONS.gmail}</a>` : ""}
            <a class="nav-circle" href="${esc(DATA.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer" title="Instagram">IG</a>
          </div>
          <span class="mono-meta">@${esc(DATA.contact.instagramHandle)}</span>
        </div>
      </div>
    `;

    const btn = header.querySelector("#mobile-menu-btn");
    const drawer = header.querySelector("#mobile-drawer");
    if (btn && drawer) {
      const setOpen = (open) => {
        drawer.setAttribute("data-open", String(open));
        btn.setAttribute("aria-expanded", String(open));
        btn.textContent = open ? "Close" : "Menu";
      };
      btn.addEventListener("click", () => setOpen(drawer.getAttribute("data-open") !== "true"));
      document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") setOpen(false);
      });
    }
  }

  function mountTopRuler() {
    const el = document.getElementById("top-ruler");
    if (el) el.innerHTML = rulerHTML(false);
  }

  function mountFooter() {
    const footer = document.getElementById("site-footer");
    if (!footer) return;
    const hideCta = footer.dataset.compact === "true";
    const year = new Date().getFullYear();

    const arrowBoxHTML = `
      <div class="arrow-box" aria-hidden="true">
        <div class="arrow-diamonds">
          <span class="arrow-diamond arrow-diamond--1"></span>
          <span class="arrow-diamond arrow-diamond--2"></span>
          <span class="arrow-diamond arrow-diamond--3"></span>
          <span class="arrow-diamond arrow-diamond--4"></span>
        </div>
        <div class="arrow-marquee">
          <div class="arrow-track">${ICONS.chevron}${ICONS.chevron}</div>
        </div>
      </div>`;

    footer.className = "site-footer";
    footer.innerHTML = `
      ${
        hideCta
          ? ""
          : `
      <div class="container">
        <div class="footer-top-row reveal">
          <div class="mascot-wrap">
            <div class="mascot" id="footer-mascot">
              ${ICONS.clover}
              <div class="mascot-eyes" id="footer-eyes">
                <div class="mascot-eye"></div>
                <div class="mascot-eye"></div>
              </div>
            </div>
          </div>
          <div class="footer-copy-col">
            <h2 class="display-lg">${esc(DATA.contact.heading)}</h2>
            <p class="body-copy" style="max-width:440px;">${esc(DATA.contact.description)}</p>
          </div>
        </div>
      </div>

      <div class="container">
        <div class="footer-stage-outer reveal">
          <div class="footer-note-card">
            <span class="mono-meta">${esc(DATA.contact.noteTitle)}</span>
            <div class="footer-note-hr"></div>
            <div class="footer-note-body">
              <div class="footer-note-avatar">${avatarHTML()}</div>
              <div>
                <p style="font-weight:700;font-size:15px;">${esc(DATA.profile.name)}</p>
                <p style="font-size:14px;line-height:1.45;color:#2f3030;margin-top:3px;">${esc(DATA.contact.noteBody)}</p>
                <button type="button" class="note-like-btn" id="note-like-btn" aria-label="Like note">
                  ${ICONS.bolt}<span id="note-like-count">1</span>
                </button>
              </div>
            </div>
          </div>

          <div class="footer-stage">
            <div class="footer-squiggle" aria-hidden="true">
              <svg preserveAspectRatio="xMidYMid meet" viewBox="0 0 4950 2960" xmlns="http://www.w3.org/2000/svg" fill="none">
                <path id="footer-squiggle-path" stroke="#fea125" stroke-linecap="round" stroke-width="760"
                  d="M327.577 2005.21C867.788 1350.28 2262.93 169.057 2618.43 336.348c444.36 209.114-1058.64 1638.062-692.69 2208.762 365.95 570.71 2474.51-1860.239 2696.7-2056.283"
                  style="stroke-dasharray: 8903; stroke-dashoffset: 0;" />
              </svg>
            </div>
            <a class="big-contact-btn" href="contact.html">
              <span class="big-handle big-handle--tl"></span>
              <span class="big-handle big-handle--tr"></span>
              <span class="big-handle big-handle--bl"></span>
              <span class="big-handle big-handle--br"></span>
              ${arrowBoxHTML}
              <span class="big-contact-label">Contact</span>
              ${arrowBoxHTML}
            </a>
          </div>
        </div>
      </div>`
      }

      <div class="footer-bottom">
        ${rulerHTML(true)}
        <div class="footer-bottom-inner">
          <div>
            <div class="footer-brand-name">${esc(DATA.profile.name)}</div>
            <div class="footer-tagline">${esc(DATA.profile.footerTagline)}</div>
          </div>
          <div class="footer-links">
            ${DATA.contact.email ? `<a class="footer-social footer-social--email" href="mailto:${esc(DATA.contact.email)}" aria-label="Email ${esc(DATA.contact.email)}">${ICONS.gmail}<span>${esc(DATA.contact.email)}</span></a>` : ""}
            <a class="footer-social" href="${esc(DATA.contact.instagramUrl)}" target="_blank" rel="noopener noreferrer">Instagram</a>
          </div>
          <div class="footer-copy">&copy; ${year} ${esc(DATA.profile.name)}. All rights reserved.</div>
        </div>
      </div>
    `;

    const likeBtn = footer.querySelector("#note-like-btn");
    const likeCount = footer.querySelector("#note-like-count");
    if (likeBtn && likeCount) {
      let liked = false;
      likeBtn.addEventListener("click", () => {
        liked = !liked;
        likeCount.textContent = liked ? "2" : "1";
        likeBtn.style.transform = "scale(1.12)";
        setTimeout(() => { likeBtn.style.transform = "scale(1)"; }, 150);
      });
    }

    const mascot = footer.querySelector("#footer-mascot");
    const eyes = footer.querySelector("#footer-eyes");
    if (mascot && eyes) {
      footer.addEventListener("pointermove", (e) => {
        const rect = mascot.getBoundingClientRect();
        const dx = Math.max(-1, Math.min(1, (e.clientX - (rect.left + rect.width / 2)) / 260));
        const dy = Math.max(-1, Math.min(1, (e.clientY - (rect.top + rect.height / 2)) / 260));
        eyes.style.transform = `translate(calc(-50% + ${dx * 12}px), calc(-50% + ${dy * 10}px))`;
      });
      footer.addEventListener("pointerleave", () => {
        eyes.style.transform = "translate(-50%, -50%)";
      });
    }

    const sq = footer.querySelector("#footer-squiggle-path");
    if (sq && "IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      const len = 8903;
      sq.style.transition = "stroke-dashoffset 1.25s cubic-bezier(0.22, 1, 0.36, 1)";
      if (sq.getBoundingClientRect().top > window.innerHeight) {
        sq.style.strokeDashoffset = String(len);
        const io = new IntersectionObserver(
          (entries) => {
            entries.forEach((en) => {
              if (en.isIntersecting) {
                sq.style.strokeDashoffset = "0";
                io.disconnect();
              }
            });
          },
          { threshold: 0.12 }
        );
        io.observe(footer.querySelector(".footer-stage"));
      }
    }
  }

  function createMediaSlotHTML(opts) {
    const {
      src = "",
      alt = "",
      aspect = "16 / 9",
      tone = "dark",
      objectFit = "cover",
      objectPosition = "center center",
      topLeft = "",
      topRight = "",
      centerTitle = "",
      centerHint = "",
      bottomLeft = "",
      bottomRight = "",
      isVideo = false,
      videoUrl = "",
      modalTitle = "",
      hideMeta = false,
    } = opts;

    const mediaInner = src
      ? `<img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" style="object-fit:${esc(objectFit)};object-position:${esc(objectPosition)};">`
      : "";

    const playBtn = isVideo
      ? `<button type="button" class="slot-play" data-video-modal="true" data-video-src="${esc(videoUrl)}" data-video-title="${esc(modalTitle || centerTitle)}" aria-label="Preview ${esc(modalTitle || centerTitle)}">${ICONS.play}</button>`
      : "";

    const topRow =
      hideMeta || (!topLeft && !topRight)
        ? ""
        : `<div class="slot-top">
            ${topLeft ? `<span class="slot-chip">${esc(topLeft)}</span>` : "<span></span>"}
            ${topRight ? `<span class="slot-chip">${esc(topRight)}</span>` : ""}
          </div>`;

    const bottomRow =
      hideMeta || (!bottomLeft && !bottomRight)
        ? ""
        : `<div class="slot-bottom">
            <span>${esc(bottomLeft)}</span>
            <span>${esc(bottomRight)}</span>
          </div>`;

    return `
      <div class="media-slot media-slot--${esc(tone)}" style="aspect-ratio:${esc(aspect)};">
        ${mediaInner}
        ${src ? "" : '<div class="slot-corners" aria-hidden="true"></div>'}
        ${topRow}
        ${
          src && !isVideo
            ? ""
            : `<div class="slot-center">
                ${playBtn}
                ${!src && centerTitle ? `<div class="slot-monogram">${esc(centerTitle)}</div>` : ""}
                ${!src && centerHint ? `<div class="slot-caption">${esc(centerHint)}</div>` : ""}
              </div>`
        }
        ${bottomRow}
      </div>
    `;
  }

  // Clean Video Editing card — identical 16:9 preview container with centered play button (no Instagram UI)
  function createVideoCardHTML(video, index, compact = false, labelOverride = "") {
    const label = labelOverride || video.title || `SLOT ${index + 1}`;
    return `
      <article class="folder-card folder-card--interactive reveal" data-category="video-editing">
        <a href="project.html?id=${encodeURIComponent(video.id || `video-${index + 1}`)}" style="display:flex;flex-direction:column;">
          <div class="folder-head">
            <div class="folder-tab">
              <span class="folder-dot" style="background:${esc(video.accent || "#36c5f0")};"></span>
              <span class="folder-tab-label">${esc(label)}</span>
            </div>
            <div class="folder-curve"></div>
          </div>
          <div class="folder-body">
            ${createMediaSlotHTML({
              src: video.thumbnail || "",
              alt: label,
              aspect: compact ? "16 / 10" : "16 / 9",
              tone: video.tone || "dark",
              objectPosition: video.objectPosition || "center center",
              hideMeta: true,
              centerTitle: label,
              centerHint: "",
              isVideo: true,
              videoUrl: video.videoUrl || "",
              modalTitle: label,
            })}
          </div>
        </a>
        <h3 class="video-title-clean">${esc(label)}</h3>
      </article>
    `;
  }

  // Clean Poster card — natural uncropped aspect ratio inside equal-width folder frame (no Instagram UI)
  function createPosterCardHTML(poster, index, compact = false, labelOverride = "") {
    const label = labelOverride || `SLOT ${index + 1}`;
    const mediaHTML = poster.src
      ? `<div class="poster-media-wrap">
          <img src="${esc(poster.src)}" alt="${esc(label)}" loading="lazy">
        </div>`
      : createMediaSlotHTML({
          src: "",
          alt: label,
          aspect: "16 / 9",
          tone: compact ? "dark" : (poster.tone || "dark"),
          objectFit: "contain",
          hideMeta: true,
          centerTitle: label,
          centerHint: "",
          isVideo: false,
        });
    return `
      <article class="folder-card folder-card--interactive reveal" data-category="poster-design">
        <a href="project.html?id=${encodeURIComponent(`poster-${index + 1}`)}" aria-label="${esc(label)}">
          <div class="folder-head">
            <div class="folder-tab">
              <span class="folder-dot" style="background:${esc(poster.accent || "#e01e5a")};"></span>
              <span class="folder-tab-label">${esc(label)}</span>
            </div>
            <div class="folder-curve"></div>
          </div>
          <div class="folder-body">
            ${mediaHTML}
          </div>
        </a>
        <h3 class="video-title-clean">${esc(label)}</h3>
      </article>
    `;
  }

  // Photography card — natural uncropped aspect ratio inside equal-width folder frame with View Project link
  function createWorkCardHTML(work, compact = false) {
    const label = work.title || "SLOT";
    const mediaHTML = work.thumbnail
      ? `<div class="poster-media-wrap">
          <img src="${esc(work.thumbnail)}" alt="${esc(label)}" loading="lazy">
        </div>`
      : createMediaSlotHTML({
          src: "",
          alt: label,
          aspect: compact ? "16 / 10" : "4 / 5",
          tone: work.tone || "dark",
          objectFit: "contain",
          hideMeta: true,
          centerTitle: label,
          centerHint: "",
        });
    return `
      <article class="folder-card folder-card--interactive reveal" data-category="${esc(work.categoryId)}">
        <a href="project.html?id=${encodeURIComponent(work.id)}">
          <div class="folder-head">
            <div class="folder-tab">
              <span class="folder-dot" style="background:${esc(work.accent || "#2eb67d")};"></span>
              <span class="folder-tab-label">${esc(label)}</span>
            </div>
            <div class="folder-curve"></div>
          </div>
          <div class="folder-body">
            ${mediaHTML}
          </div>
        </a>
        <div class="work-card-meta" style="padding-top:14px;">
          <h3 class="video-title-clean" style="padding-top:0;">${esc(label)}</h3>
          <a class="work-card-link" href="project.html?id=${encodeURIComponent(work.id)}">
            View Project ${ICONS.arrowRight}
          </a>
        </div>
      </article>
    `;
  }

  // Video Preview Modal
  let modalEl = null;
  function ensureModal() {
    if (modalEl) return modalEl;
    modalEl = document.createElement("div");
    modalEl.className = "modal-backdrop";
    modalEl.setAttribute("data-open", "false");
    modalEl.innerHTML = `
      <div class="modal-panel" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <div class="modal-head">
          <span class="mono-label" id="modal-title">Video Preview</span>
          <button type="button" class="modal-close" id="modal-close">Close</button>
        </div>
        <div class="modal-body" id="modal-body"></div>
      </div>
    `;
    document.body.appendChild(modalEl);
    modalEl.querySelector("#modal-close").addEventListener("click", closeModal);
    modalEl.addEventListener("click", (e) => {
      if (e.target === modalEl) closeModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") closeModal();
    });
    return modalEl;
  }

  function openVideoModal(title, src) {
    const m = ensureModal();
    m.querySelector("#modal-title").textContent = title || "Video Preview";
    const body = m.querySelector("#modal-body");
    if (src) {
      body.innerHTML = `<video controls autoplay playsinline src="${esc(src)}"></video>`;
    } else {
      body.innerHTML = `
        <span class="mono-label" style="color:#36c5f0;">${esc(title || "Video")}</span>
        <div class="display-lg" style="color:#ffffff;font-size:clamp(28px,5vw,56px);">Ready for Your Video</div>
        <p style="max-width:460px;font-size:15px;color:rgba(255,255,255,0.75);line-height:1.5;">
          Drop your MP4 or WebM file inside <code>assets/media/</code> and paste its path into <code>videoUrl</code> inside <code>data.js</code>.
        </p>
      `;
    }
    m.setAttribute("data-open", "true");
  }

  function closeModal() {
    if (!modalEl) return;
    modalEl.setAttribute("data-open", "false");
    modalEl.querySelector("#modal-body").innerHTML = "";
  }

  document.addEventListener("click", (e) => {
    const vidBtn = e.target.closest("[data-video-modal]");
    if (vidBtn) {
      e.preventDefault();
      e.stopPropagation();
      openVideoModal(vidBtn.dataset.videoTitle, vidBtn.dataset.videoSrc);
    }
  });

  function bindRulers() {
    const tracks = Array.from(document.querySelectorAll(".ruler-track"));
    if (!tracks.length || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    window.addEventListener(
      "scroll",
      () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          ticking = false;
          const shift = Math.min(window.scrollY * 0.14, 420);
          tracks.forEach((tr, idx) => {
            tr.style.transform = `translate3d(${idx === 0 ? -shift : shift * 0.45}px, 0, 0)`;
          });
        });
      },
      { passive: true }
    );
  }

  function bindReveals() {
    const els = document.querySelectorAll(".reveal");
    if (!els.length) return;
    if (!("IntersectionObserver" in window) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      els.forEach((el) => el.classList.add("is-visible"));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: "0px 0px -30px 0px" }
    );
    els.forEach((el) => io.observe(el));
  }

  // Signature Nudge cursor follower, contextual pills, ruler X marker, trail dots, click ripple, magnetic buttons & 3D tilt
  function bindCustomCursor() {
    const isFinePointer = window.matchMedia("(pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!isFinePointer || reduced) return;

    const dot = document.createElement("div");
    dot.className = "nudge-cursor-dot";
    const ring = document.createElement("div");
    ring.className = "nudge-cursor-ring";
    ring.innerHTML = `<span class="cursor-label"></span>`;
    const labelEl = ring.querySelector(".cursor-label");
    document.body.appendChild(ring);
    document.body.appendChild(dot);

    const topRuler = document.querySelector("#top-ruler .ruler-strip");
    let rulerMarker = null;
    if (topRuler) {
      rulerMarker = document.createElement("div");
      rulerMarker.className = "nudge-ruler-marker";
      topRuler.appendChild(rulerMarker);
    }

    const trailColors = ["#36c5f0", "#e01e5a", "#fea125", "#2eb67d"];
    let colorIdx = 0;
    let lastTrailX = -999;
    let lastTrailY = -999;
    let lastTrailTime = 0;

    let mouseX = -100;
    let mouseY = -100;
    let dotX = -100;
    let dotY = -100;
    let ringX = -100;
    let ringY = -100;
    let active = false;
    let isDown = false;
    let currentState = "";

    function setCursorState(state, text = "") {
      if (currentState === state && labelEl.textContent === text) return;
      currentState = state;
      ring.classList.remove("state-link", "state-pill", "state-pill--dark", "state-pill--green", "state-pill--pink");
      dot.classList.remove("state-link", "state-pill");
      labelEl.textContent = text;

      if (state === "link") {
        ring.classList.add("state-link");
        dot.classList.add("state-link");
      } else if (state === "work") {
        ring.classList.add("state-pill");
        dot.classList.add("state-pill");
      } else if (state === "play") {
        ring.classList.add("state-pill", "state-pill--pink");
        dot.classList.add("state-pill");
      } else if (state === "mascot") {
        ring.classList.add("state-pill", "state-pill--green");
        dot.classList.add("state-pill");
      } else if (state === "contact") {
        ring.classList.add("state-pill", "state-pill--dark");
        dot.classList.add("state-pill");
      }
    }

    function detectTargetState(target) {
      if (!target || !target.closest) return ["", ""];
      if (target.closest(".slot-play")) return ["play", "PLAY ▸"];
      if (target.closest("#footer-mascot")) return ["mascot", "HEY THERE :)"];
      if (target.closest(".big-contact-btn")) return ["contact", "LET'S CREATE ↗"];
      if (target.closest(".folder-card--interactive")) return ["work", "VIEW WORK →"];
      if (target.closest(".home-cat-card")) return ["work", "EXPLORE →"];
      if (target.closest(".skill-cell")) return ["link", ""];
      if (target.closest("a, button, input, textarea, select, [role='button']")) return ["link", ""];
      return ["", ""];
    }

    window.addEventListener(
      "pointermove",
      (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        if (!active) {
          active = true;
          dotX = mouseX;
          dotY = mouseY;
          ringX = mouseX;
          ringY = mouseY;
          dot.classList.add("is-active");
          ring.classList.add("is-active");
          if (rulerMarker) rulerMarker.classList.add("is-active");
        }

        if (rulerMarker) {
          const rx = Math.max(0, Math.min(window.innerWidth - 2, mouseX));
          rulerMarker.style.transform = `translate3d(${rx}px, 0, 0)`;
          rulerMarker.setAttribute("data-x", `${Math.round(mouseX)}px`);
        }

        const [state, label] = detectTargetState(e.target);
        setCursorState(state, label);

        const now = performance.now();
        const dist = Math.hypot(mouseX - lastTrailX, mouseY - lastTrailY);
        if (dist > 34 && now - lastTrailTime > 38 && state === "") {
          lastTrailX = mouseX;
          lastTrailY = mouseY;
          lastTrailTime = now;
          const td = document.createElement("div");
          td.className = "nudge-trail-dot";
          td.style.left = `${mouseX}px`;
          td.style.top = `${mouseY}px`;
          td.style.background = trailColors[colorIdx % trailColors.length];
          colorIdx++;
          document.body.appendChild(td);
          setTimeout(() => td.remove(), 600);
        }
      },
      { passive: true }
    );

    document.addEventListener("pointerleave", () => {
      active = false;
      dot.classList.remove("is-active");
      ring.classList.remove("is-active");
      if (rulerMarker) rulerMarker.classList.remove("is-active");
    });

    window.addEventListener("pointerdown", (e) => {
      isDown = true;
      const rip = document.createElement("div");
      rip.className = "nudge-click-ripple";
      rip.style.left = `${e.clientX}px`;
      rip.style.top = `${e.clientY}px`;
      document.body.appendChild(rip);
      setTimeout(() => rip.remove(), 480);
    });

    window.addEventListener("pointerup", () => {
      isDown = false;
    });

    function tick() {
      const prevRingX = ringX;
      dotX += (mouseX - dotX) * 0.48;
      dotY += (mouseY - dotY) * 0.48;
      ringX += (mouseX - ringX) * 0.16;
      ringY += (mouseY - ringY) * 0.16;

      const vx = ringX - prevRingX;
      const tilt = currentState ? Math.max(-10, Math.min(10, vx * 0.45)) : 0;
      const scale = isDown ? 0.86 : 1;

      dot.style.transform = `translate3d(${dotX}px, ${dotY}px, 0) translate(-50%, -50%) scale(${scale})`;
      ring.style.transform = `translate3d(${ringX}px, ${ringY}px, 0) translate(-50%, -50%) rotate(${tilt.toFixed(2)}deg) scale(${scale})`;

      requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);

    document.addEventListener("pointermove", (e) => {
      const el = e.target.closest && e.target.closest(".btn, .nav-circle, .big-contact-btn");
      if (!el) return;
      const r = el.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
      const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
      el.style.transform = `translate3d(${dx.toFixed(1)}px, ${dy.toFixed(1)}px, 0)`;
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      const el = e.target.closest && e.target.closest(".btn, .nav-circle, .big-contact-btn");
      if (!el || (e.relatedTarget && el.contains(e.relatedTarget))) return;
      el.style.transform = "";
    });

    document.addEventListener("pointermove", (e) => {
      const card = e.target.closest && e.target.closest("#hero-portrait-card, .equipment-card");
      if (!card) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      card.style.transition = "transform 0.12s ease-out";
      card.style.transform = `perspective(900px) rotateY(${(px * 6).toFixed(2)}deg) rotateX(${(-py * 6).toFixed(2)}deg)`;
    }, { passive: true });

    document.addEventListener("pointerout", (e) => {
      const card = e.target.closest && e.target.closest("#hero-portrait-card, .equipment-card");
      if (!card || (e.relatedTarget && card.contains(e.relatedTarget))) return;
      card.style.transition = "transform 0.45s cubic-bezier(0.22, 1, 0.36, 1)";
      card.style.transform = "";
    });
  }

  window.SiteUI = {
    ICONS,
    esc,
    showToast,
    createMediaSlotHTML,
    createVideoCardHTML,
    createPosterCardHTML,
    createWorkCardHTML,
    openVideoModal,
    bindReveals,
  };

  mountHeader();
  mountTopRuler();
  mountFooter();
  bindRulers();
  bindReveals();
  bindCustomCursor();
})();
