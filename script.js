// =====================================================================
// EASY CODE CONFIG: Put your files inside a "media/" folder next to
// index.html and set their paths & captions below. Leave "" to hide a slot.
// =====================================================================
const MEDIA_CONFIG = {
  heroPhoto: "media/hero pic.jpg",
  groupPhoto: "media/WIN_20261211_10_45_01_Pro.jpg",
  groupPins: {
    m1: { x: 23.7, y: 22.9 },
    m2: { x: 53.2, y: 17.5 },
    m3: { x: 84.5, y: 28.1 }
  },

  pythonLogo: "media/python_logo.png",

  talkPhotos: [
    "media/D1_100kRobot.JPG",
    "media/D1_StudentProjectPresentations.JPG"
  ],

  rpiBoard: "media/pi.jpg",
  rpiLogo: "media/pi_logo.png",

  thymioMap: "media/Screenshot 2026-12-11 102344.png",

  c1HeaderPhoto: "media/Jetarm picture.jpg",
  c2HeaderPhoto: "media/thymio picture.jpg",

  galleries: {
    // Challenge 1: Robotics & AI (Can You Grab It)
    c1: [
      { type: "image", src: "media/Labelling watch pictures wide.jpg", caption: "Labelling watch pictures" },
      { type: "image", src: "media/Simulation testing of the ai model.jpg", caption: "Simulation test — 99.5% accuracy" },
      { type: "video", src: "media/jetarm sorting watch tight.mp4", caption: "Detecting, grabbing and sorting the watch" },
      { type: "video", src: "media/Jetarm identifying watch from unseen angle.mp4", caption: "Sorting unseen orientation of the watch" },
      { type: "video", src: "media/Jetarm sorting watch landscape.mp4", caption: "sorting watch video" }
    ],

    // Challenge 2: Thymio Robot Challenge
    c2: [
      { type: "image", src: "media/Thymio SUTD final.jpg", caption: "SUTD writing" },
      { type: "image", src: "media/D9_ThymioChallenge1Write.jpg", caption: "writing sutd" },
      { type: "video", src: "media/Thymio SUTD portrait.mp4", caption: "writing sutd" },
      { type: "image", src: "media/Studying the maze.jpg", caption: "studying the maze" },
      { type: "video", src: "media/Thymio solving maze portrait.mp4", caption: "Solving the maze" },
      { type: "video", src: "media/D9_ThymioChallenge3WallTrack.MOV", caption: "Solving the maze" }
    ],

    // Challenge 3: Build with AI (Canteen Rush)
    c3: [
      { type: "image", src: "media/Screenshot 2026-12-10 150258.png", caption: "Final tests success rate" },
      { type: "image", src: "media/01_2 robots share a closed door to beat the clock.gif", caption: "Robot 1 tells Robot 2 about the closed door, robot 2 goes around" },
      { type: "image", src: "media/02_2 robots meet head-on and one gives way.gif", caption: "Robot 2 gives way to Robot 1 in a narrow corridor" },
      { type: "image", src: "media/06_wait for the cleaning cart then drive through.gif", caption: "Wait for the obstructing cleaning cart to leave" },
      { type: "image", src: "media/12_a whole campus with random doors.gif", caption: "Very big campus map simulation" },
      { type: "image", src: "media/13_the one stand-off we still cannot solve.gif", caption: "Only non-success: Robot 3 is stuck in between 1 and 2 forever" }
    ]
  }
};

// --- Apply single image slots ---
function setImageSlot(imgId, placeholderId, src, caption) {
  const img = document.getElementById(imgId);
  const placeholder = document.getElementById(placeholderId);
  if (!img || !placeholder || !src) return;
  img.src = src;
  img.dataset.caption = caption || img.alt || "";
  img.classList.remove("hidden");
  placeholder.classList.add("hidden");
}

setImageSlot("heroPhotoImg", "heroPhotoPlaceholder", MEDIA_CONFIG.heroPhoto, "SUTD ISDT JC1 Programme 2026 — Team 7");
setImageSlot("groupPhotoImg", "groupPhotoPlaceholder", MEDIA_CONFIG.groupPhoto, "Team 7 Group Photo");
setImageSlot("pythonLogoImg", "pythonLogoPlaceholder", MEDIA_CONFIG.pythonLogo, "Python Workshop — Python Logo");
setImageSlot("talkPhoto1Img", "talkPhoto1Placeholder", MEDIA_CONFIG.talkPhotos[0], "Physical AI Talk by Prof Jihong — Photo 1");
setImageSlot("talkPhoto2Img", "talkPhoto2Placeholder", MEDIA_CONFIG.talkPhotos[1], "Physical AI Talk by Prof Jihong — Photo 2");
setImageSlot("rpiBoardImg", "rpiBoardPlaceholder", MEDIA_CONFIG.rpiBoard, "Raspberry Pi Workshop — Board");
setImageSlot("rpiLogoImg", "rpiLogoPlaceholder", MEDIA_CONFIG.rpiLogo, "Raspberry Pi Workshop — Logo");
setImageSlot("thymioMapImg", "thymioMapPlaceholder", MEDIA_CONFIG.thymioMap, "Thymio Station 3 — 2D Line Following Map");
setImageSlot("c1HeaderImg", "c1HeaderPlaceholder", MEDIA_CONFIG.c1HeaderPhoto, "Challenge 1 — Can You Grab It");
setImageSlot("c2HeaderImg", "c2HeaderPlaceholder", MEDIA_CONFIG.c2HeaderPhoto, "Challenge 2 — Thymio Robot Challenge");

// --- Team 7 Group Photo Name Pins ---
(function initGroupPhotoPins() {
  const pins = Array.from(document.querySelectorAll(".name-pin"));

  pins.forEach((pin) => {
    const cfg = MEDIA_CONFIG.groupPins?.[pin.dataset.pinId];
    const xPct = cfg ? cfg.x : parseFloat(pin.dataset.x || "50");
    const yPct = cfg ? cfg.y : parseFloat(pin.dataset.y || "50");
    pin.style.left = `${xPct}%`;
    pin.style.top = `${yPct}%`;
  });
})();

// --- Render Code-Configured Galleries ---
Object.entries(MEDIA_CONFIG.galleries || {}).forEach(([key, items]) => {
  const grid = document.getElementById(`gallery-${key}`);
  if (!grid) return;

  if (!items || !items.length) {
    grid.innerHTML = `<p class="gallery-empty">Add items to <code>MEDIA_CONFIG.galleries.${key}</code> in <code>script.js</code>.</p>`;
    return;
  }

  items.forEach((item) => {
    const isVideo =
      item.type === "video" || /\.(mp4|webm|ogg|mov)(\?.*)?$/i.test(item.src || "");
    const captionText = item.caption || item.src || "";

    const card = document.createElement("div");
    card.className = "media-item";

    const thumbWrap = document.createElement("div");
    thumbWrap.className = "media-thumb-wrap";

    const badge = document.createElement("span");
    badge.className = "media-badge";
    badge.textContent = isVideo ? "Video" : "Photo";

    const mediaEl = document.createElement(isVideo ? "video" : "img");
    mediaEl.src = item.src;
    if (isVideo) {
      mediaEl.muted = true;
      mediaEl.preload = "metadata";
    } else {
      mediaEl.alt = captionText;
    }

    const captionEl = document.createElement("div");
    captionEl.className = "media-caption";
    captionEl.textContent = captionText;

    thumbWrap.appendChild(mediaEl);
    thumbWrap.appendChild(badge);
    card.appendChild(thumbWrap);
    card.appendChild(captionEl);

    thumbWrap.addEventListener("click", () => {
      openLightbox({
        type: isVideo ? "video" : "image",
        src: item.src,
        caption: captionText
      });
    });

    grid.appendChild(card);
  });
});

// --- Full-Screen Lightbox Viewer ---
const lightbox = document.getElementById("lightboxModal");
const lightboxImg = document.getElementById("lightboxImg");
const lightboxVideo = document.getElementById("lightboxVideo");
const lightboxCaption = document.getElementById("lightboxCaption");
const lightboxClose = document.getElementById("lightboxClose");

const no1TeamPopupCard = document.getElementById("no1TeamPopupCard");
const no1TeamPopupTitle = document.getElementById("no1TeamPopupTitle");
const no1TeamPopupDesc = document.getElementById("no1TeamPopupDesc");
const team1PopupMediaCard = document.getElementById("team1PopupMediaCard");

function openLightbox({ type, src, caption }) {
  if (!lightbox || !src) return;
  lightbox.classList.remove("team1-mode");
  no1TeamPopupCard?.classList.add("hidden");
  team1PopupMediaCard?.classList.add("hidden");
  lightboxImg.classList.add("hidden");
  lightboxVideo.classList.add("hidden");
  lightboxVideo.pause();

  if (type === "video") {
    lightboxVideo.src = src;
    lightboxVideo.classList.remove("hidden");
  } else {
    lightboxImg.src = src;
    lightboxImg.alt = caption || "Enlarged view";
    lightboxImg.classList.remove("hidden");
  }

  lightboxCaption.textContent = caption || "";
  lightbox.classList.remove("hidden");
}

function closeLightbox() {
  if (!lightbox) return;
  lightbox.classList.add("hidden");
  lightbox.classList.remove("team1-mode");
  no1TeamPopupCard?.classList.add("hidden");
  team1PopupMediaCard?.classList.add("hidden");
  lightboxVideo.pause();
}

lightboxClose?.addEventListener("click", closeLightbox);
lightbox?.addEventListener("click", (e) => {
  if (e.target === lightbox) closeLightbox();
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeLightbox();
});

const no1TeamRibbonBtn = document.getElementById("no1TeamRibbonBtn");
const NO_1_TEAM_TITLE = "No. 1 Team";
const NO_1_TEAM_NOTE =
  "We finished as the no. 1 team in the challenges and the final team presentation (decided by the judges).";

no1TeamRibbonBtn?.addEventListener("click", () => {
  if (!lightbox || !lightboxImg || !lightboxVideo || !lightboxCaption) return;
  const heroPhotoImg = document.getElementById("heroPhotoImg");

  lightbox.classList.add("team1-mode");
  lightboxVideo.classList.add("hidden");
  lightboxVideo.pause();

  if (heroPhotoImg && heroPhotoImg.src && !heroPhotoImg.classList.contains("hidden")) {
    lightboxImg.src = heroPhotoImg.src;
    lightboxImg.alt = heroPhotoImg.alt || "Team 7 highlight photo";
    lightboxImg.classList.remove("hidden");
    team1PopupMediaCard?.classList.remove("hidden");
  } else {
    lightboxImg.classList.add("hidden");
    team1PopupMediaCard?.classList.add("hidden");
  }

  if (no1TeamPopupTitle) no1TeamPopupTitle.textContent = NO_1_TEAM_TITLE;
  if (no1TeamPopupDesc) no1TeamPopupDesc.textContent = NO_1_TEAM_NOTE;
  no1TeamPopupCard?.classList.remove("hidden");
  lightboxCaption.textContent = "";
  lightbox.classList.remove("hidden");
});

document.querySelectorAll("[data-expand-target]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.getAttribute("data-expand-target");
    const targetImg = document.getElementById(targetId);
    if (targetImg && targetImg.src && !targetImg.classList.contains("hidden")) {
      openLightbox({
        type: "image",
        src: targetImg.src,
        caption: targetImg.dataset.caption || targetImg.alt || ""
      });
    }
  });
});

// --- Sliding Highlight Pill for Top Nav (Scroll + Click) ---
let refreshNavPill = null;

(function initSlidingNavPill() {
  const nav = document.querySelector(".nav-links");
  const navLinks = Array.from(document.querySelectorAll(".nav-links a[href^='#']"));
  if (!nav || !navLinks.length) return;

  const pill = document.createElement("span");
  pill.className = "nav-pill";
  pill.setAttribute("aria-hidden", "true");
  nav.prepend(pill);

  const sections = navLinks
    .map((link) => {
      const id = link.getAttribute("href").slice(1);
      const el = document.getElementById(id);
      return el ? { id, el, link } : null;
    })
    .filter(Boolean);

  let currentActiveId = null;
  let clickLockId = null;
  let clickLockTimer = null;

  function movePillToLink(targetLink) {
    if (!targetLink) {
      pill.style.opacity = "0";
      return;
    }

    const navRect = nav.getBoundingClientRect();
    const linkRect = targetLink.getBoundingClientRect();

    const x = linkRect.left - navRect.left;
    const y = linkRect.top - navRect.top;

    pill.style.width = `${linkRect.width}px`;
    pill.style.height = `${linkRect.height}px`;
    pill.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    pill.style.opacity = "1";
  }

  refreshNavPill = () => {
    const activeObj = sections.find((s) => s.id === currentActiveId);
    if (activeObj) movePillToLink(activeObj.link);
  };

  function setActiveById(activeId, forceMove = false) {
    if (!activeId) return;
    const changed = activeId !== currentActiveId;
    currentActiveId = activeId;

    let activeLink = null;
    sections.forEach(({ id, link }) => {
      const isMatch = id === activeId;
      link.classList.toggle("active", isMatch);
      if (isMatch) activeLink = link;
    });

    if (changed || forceMove) {
      movePillToLink(activeLink);
    }
  }

  function getScrollSectionId() {
    if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40) {
      return sections[sections.length - 1].id;
    }

    const offset = 160;
    let currentId = sections[0].id;

    for (const { id, el } of sections) {
      if (el.getBoundingClientRect().top <= offset) {
        currentId = id;
      }
    }

    return currentId;
  }

  sections.forEach(({ id, link }) => {
    link.addEventListener("click", () => {
      clickLockId = id;
      setActiveById(id, true);
      clearTimeout(clickLockTimer);
      clickLockTimer = setTimeout(() => {
        clickLockId = null;
        setActiveById(getScrollSectionId(), true);
      }, 700);
    });
  });

  function onScroll() {
    if (clickLockId) {
      const targetObj = sections.find((s) => s.id === clickLockId);
      if (targetObj) {
        const dist = Math.abs(targetObj.el.getBoundingClientRect().top - 70);
        if (dist < 40) {
          clickLockId = null;
          clearTimeout(clickLockTimer);
        } else {
          return;
        }
      }
    }
    setActiveById(getScrollSectionId());
  }

  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", refreshNavPill);

  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(refreshNavPill);
  }

  setActiveById(getScrollSectionId(), true);
})();

// --- Width-Based Section Menu Pop-Up ---
(function initMobileNavMenu() {
  const toggleBtn = document.getElementById("mobileNavToggle");
  const nav = document.getElementById("primaryNav") || document.querySelector(".nav-links");
  if (!toggleBtn || !nav) return;

  function setMenuOpen(isOpen) {
    nav.classList.toggle("open", isOpen);
    toggleBtn.setAttribute("aria-expanded", String(isOpen));
    if (isOpen && typeof refreshNavPill === "function") {
      requestAnimationFrame(refreshNavPill);
    }
  }

  toggleBtn.addEventListener("click", (e) => {
    e.preventDefault();
    e.stopPropagation();
    setMenuOpen(!nav.classList.contains("open"));
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => setMenuOpen(false));
  });

  document.addEventListener("click", (e) => {
    if (!nav.contains(e.target) && !toggleBtn.contains(e.target)) {
      setMenuOpen(false);
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenuOpen(false);
  });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 1020) {
      setMenuOpen(false);
    }
  });
})();