(() => {
  "use strict";

  /* =========================================================
     TOP 3-STEP NAVIGATION + LINKEDIN CAROUSEL MOCKUP
     ========================================================= */
  const stepTabs = document.querySelectorAll(".step-tab");
  const stepViews = {
    1: document.getElementById("view-step-1"),
    2: document.getElementById("view-step-2"),
    3: document.getElementById("view-step-3"),
  };

  function switchStep(stepNum, { syncUrl = true, smoothScroll = true } = {}) {
    if (![1, 2, 3].includes(stepNum)) return;
    stepTabs.forEach((t) =>
      t.classList.toggle("active", Number(t.dataset.step) === stepNum),
    );
    Object.entries(stepViews).forEach(([k, el]) => {
      if (el) el.classList.toggle("hidden", Number(k) !== stepNum);
    });

    if (syncUrl) {
      const url = new URL(window.location.href);
      url.searchParams.set("tab", String(stepNum));
      url.hash = `tab-${stepNum}`;
      window.history.replaceState({ tab: stepNum }, "", url);
    }

    if (smoothScroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  stepTabs.forEach((tab) => {
    tab.addEventListener("click", () => switchStep(Number(tab.dataset.step)));
  });

  document.querySelectorAll("[data-goto-step]").forEach((btn) => {
    btn.addEventListener("click", () =>
      switchStep(Number(btn.dataset.gotoStep)),
    );
  });

  function applyTabFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const qTab = Number(params.get("tab") || params.get("step"));
    const hashMatch = (window.location.hash || "").match(/([123])/);
    const target = [1, 2, 3].includes(qTab)
      ? qTab
      : hashMatch
        ? Number(hashMatch[1])
        : 1;
    switchStep(target, { syncUrl: true, smoothScroll: false });
  }

  applyTabFromUrl();
  window.addEventListener("hashchange", applyTabFromUrl);
  window.addEventListener("popstate", applyTabFromUrl);

  function applyTabFromUrl() {
    const params = new URLSearchParams(window.location.search);
    const qTab = Number(params.get("tab") || params.get("step"));
    const hashMatch = (window.location.hash || "").match(/([123])/);
    const target = [1, 2, 3].includes(qTab)
      ? qTab
      : hashMatch
        ? Number(hashMatch[1])
        : 0;
    if (target === 1 || target === 2 || target === 3) {
      switchStep(target);
    }
  }

  applyTabFromUrl();
  window.addEventListener("hashchange", applyTabFromUrl);

  /* TASK 2 TEMPLATE TOGGLE (PLACEHOLDER VS. FILLED EXAMPLE) */
  const tplRoot = document.getElementById("task2-templates-root");
  const tplToggleBtn = document.getElementById("btn-tpl-toggle");
  const setTplMode = (filled) => {
    if (!tplRoot || !tplToggleBtn) return;
    tplRoot.dataset.mode = filled ? "filled" : "placeholder";
    tplToggleBtn.setAttribute("aria-checked", String(filled));
  };
  tplToggleBtn?.addEventListener("click", () => {
    setTplMode(tplRoot?.dataset.mode !== "filled");
  });
  document
    .getElementById("lbl-mode-tpl")
    ?.addEventListener("click", () => setTplMode(false));
  document
    .getElementById("lbl-mode-ex")
    ?.addEventListener("click", () => setTplMode(true));

  /* =========================================================
     LINKEDIN & INSTAGRAM CAROUSELS (AUTO-LOADS PNGS OR FALLBACK)
     ========================================================= */
  const LI_SLIDES = [
    {
      tag: "FOPH CONSULTATION · 11 DEC 2026",
      title: "US-FDA Devices in Switzerland: Shortcut or Strategic Lock-In?",
      quote: "",
      body: "The Swiss Federal Council opened consultation to allow US-FDA cleared medical devices in Switzerland.\n\nFour architectural rules every MedTech and SaMD team should evaluate early.",
      cta: "Swipe through the 4 key rules →",
    },
    {
      tag: "01 // ENTRY CONDITIONS",
      title: "FDA Clearance Still Requires Swiss Onboarding",
      quote: "US-FDA approval does not mean instant plug-and-play access.",
      body: "• Private conformity assessment body review for higher-risk classes\n• Mandatory registration in Swissmedic's swissdamed\n• Dedicated Swiss conformity mark (replaces CE)",
      cta: "Next: Cross-border scaling →",
    },
    {
      tag: "02 // MARKET ARCHITECTURE",
      title: "The Border Rule: Strictly Switzerland Only",
      quote: "Zero EU passporting on the US-FDA to Switzerland pathway.",
      body: "Products entering via US-FDA clearance carry a strict domestic market restriction and cannot be re-exported into the EU.",
      cta: "Next: Engineering impact →",
    },
    {
      tag: "03 // DAY-1 SYSTEM DESIGN",
      title: "Treat Regulation as Product Architecture",
      quote: "",
      body: "Choosing between FDA-CH and Dual EU-MDR shapes your foundation from Day 1:\n• Clinical validation scope\n• Post-market AI change control\n• Technical documentation & QMS",
      cta: "Next: Test your roadmap →",
    },
    {
      tag: "CAS ETH IN REGULATORY THINKING",
      title: "Stress-Test Your Launch Strategy in 2 Minutes",
      quote: "Upcoming 45-Min Online Info-Zoom (Lunch Briefing)",
      body: "Play our interactive FOPH / US-FDA desktop scenario on the ETH CAS page and join our live Online Info-Zoom for upcoming cohorts.",
      cta: "Link in Post · Play Scenario & Join Info-Zoom →",
    },
  ];

  const IG_SLIDES = [
    {
      tag: "HEALTHTECH SPIN-OFF REALITY",
      title: "3 Sentences That Cost MedTech Teams 12 Months.",
      quote: "Triggered by the Dec 2026 Swiss / US-FDA device proposal.",
      body: "Building clinical software, AI diagnostics, or hardware in the lab? Watch out for these three classic launch traps.",
      cta: "Swipe for the 3 blind spots →",
    },
    {
      tag: "TRAP 01 // THE MVP MYTH",
      title: "Waiting Until Code Freeze to Check Compliance",
      quote:
        '"Let\'s finish the AI prototype first and handle regulatory right before launch."',
      body: "One clinical claim on your website shifts your risk class, training data rules, and audit logs on Day 1.",
      cta: "Swipe →",
    },
    {
      tag: "TRAP 02 // NEW FOPH RULE",
      title: "Assuming US-FDA to Switzerland Unlocks Europe",
      quote:
        '"Our US partner has FDA clearance. Let\'s launch in Zurich and ship straight to Berlin!"',
      body: "The proposed FOPH pathway stops at the Swiss border (no EU export) and still requires swissdamed plus a Swiss mark.",
      cta: "Swipe →",
    },
    {
      tag: "TRAP 03 // THE HOTFIX MYTH",
      title: "Pushing Clinical AI Updates Like Normal App Patches",
      quote:
        '"New patient data arrived, let\'s push updated model weights on Friday at 5 PM."',
      body: "Clinical software needs structured change control and immutable update logs so improvements keep your clearance intact.",
      cta: "Swipe →",
    },
    {
      tag: "ETH ZURICH · D-HEST",
      title: "Can Your Project Survive Launch Day?",
      quote: "CAS ETH in Regulatory Thinking · 15 ECTS · English",
      body: "Play our 2-minute Regulatory Desk mini-game via the link in bio and join our 45-min Online Info-Zoom for upcoming cohorts.",
      cta: "Link in Bio · Play Game & Join Info-Zoom",
    },
  ];

  function initPostCarousel({
    prefix,
    variant,
    slides,
    stageId,
    counterId,
    prevId,
    nextId,
  }) {
    const stageEl = document.getElementById(stageId);
    const counterEl = document.getElementById(counterId);
    if (!stageEl || !counterEl) return;
    let idx = 0;

    const track = document.createElement("div");
    track.className = "carousel-track";

    slides.forEach((s, i) => {
      const slot = document.createElement("div");
      slot.className = "carousel-slide-slot";

      const img = document.createElement("img");
      img.className = "carousel-slide-img";
      img.alt = `${s.tag} - ${s.title}`;
      img.decoding = "async";
      img.loading = "eager";

      let triedSlidesFolder = false;
      img.onerror = () => {
        if (!triedSlidesFolder) {
          triedSlidesFolder = true;
          img.src = `slides/${prefix}-${i + 1}.png`;
        } else {
          slot.innerHTML = `
            <div class="slide-fallback ${variant === "ig" ? "fb-ig" : "fb-li"}">
              <div class="fb-top">
                <span>ETH ZURICH · D-HEST</span>
                <span>0${i + 1} / 0${slides.length}</span>
              </div>
              <div class="fb-mid">
                <span class="fb-tag">${s.tag}</span>
                <h3>${s.title}</h3>
                ${s.quote ? `<div class="fb-quote">${s.quote}</div>` : ""}
                <p>${s.body}</p>
              </div>
              <div class="fb-cta">${s.cta || ""}</div>
            </div>
          `;
        }
      };

      // Direkt aus dem Hauptordner laden (kein unnötiger 404-Umweg über slides/)
      img.src = `${prefix}-${i + 1}.png`;
      slot.appendChild(img);
      track.appendChild(slot);
    });

    stageEl.innerHTML = "";
    stageEl.appendChild(track);

    function updatePosition() {
      counterEl.textContent = `Slide ${idx + 1} / ${slides.length}`;
      track.style.transform = `translate3d(-${idx * 100}%, 0, 0)`;
    }

    document.getElementById(prevId)?.addEventListener("click", () => {
      idx = idx > 0 ? idx - 1 : slides.length - 1;
      updatePosition();
    });

    document.getElementById(nextId)?.addEventListener("click", () => {
      idx = (idx + 1) % slides.length;
      updatePosition();
    });

    // Optionaler Touch-Swipe auf Mobile
    let touchStartX = null;
    stageEl.addEventListener(
      "touchstart",
      (e) => {
        touchStartX = e.touches[0].clientX;
      },
      { passive: true },
    );
    stageEl.addEventListener(
      "touchend",
      (e) => {
        if (touchStartX === null) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        touchStartX = null;
        if (Math.abs(dx) > 40) {
          idx =
            dx < 0
              ? (idx + 1) % slides.length
              : idx > 0
                ? idx - 1
                : slides.length - 1;
          updatePosition();
        }
      },
      { passive: true },
    );

    updatePosition();
  }

  initPostCarousel({
    prefix: "linkedin",
    variant: "li",
    slides: LI_SLIDES,
    stageId: "li-slide-content",
    counterId: "li-slide-counter",
    prevId: "li-prev",
    nextId: "li-next",
  });

  initPostCarousel({
    prefix: "insta",
    variant: "ig",
    slides: IG_SLIDES,
    stageId: "ig-slide-content",
    counterId: "ig-slide-counter",
    prevId: "ig-prev",
    nextId: "ig-next",
  });

  /* =========================================================
     PURE SVG ICON SET (NO NUMBERS OR LETTERS)
     ========================================================= */
  const ICONS = {
    wave: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12h3l2-6 4 12 3-8 2 2h6"/></svg>',
    mic: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="9" y="2" width="6" height="11" rx="3"/><path d="M5 10a7 7 0 0 0 14 0"/><line x1="12" y1="17" x2="12" y2="22"/></svg>',
    chip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="5" width="14" height="14" rx="2"/><rect x="9" y="9" width="6" height="6"/></svg>',
    shield:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>',
    heart:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8l1 1.1L12 21l7.8-7.5 1-1.1a5.5 5.5 0 0 0 0-7.8z"/></svg>',
    bolt: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
    cloud:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 10h-1.26A8 8 0 1 0 9 20h9a5 5 0 0 0 0-10z"/></svg>',
    sensor:
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a8 8 0 0 0 0-6"/><path d="M4.6 9a8 8 0 0 0 0 6"/></svg>',
  };

  /* =========================================================
     GAME DATA & SOUND
     ========================================================= */
  const VENTURES = [
    {
      id: "fondue",
      tag: "CLASS IIa SaMD",
      name: "FondueDigest AI",
      desc: "Smartphone mic reads stomach acoustics to suggest cheese enzyme dosing.",
      intro:
        "You are building FondueDigest AI, a smartphone acoustics app for clinical enzyme dosing.",
      dndSet1: ["mic", "chip", "cloud"],
      dndSet2: ["wave", "shield", "bolt"],
      sliderIcons: ["mic", "wave", "shield"],
      labTitle: "ReguGrid: Acoustic Safety Matrix",
      labPrompt: "Select all four valid clinical verification cells.",
      labGood: ["IIa SCOPE", "CLINICAL DATA", "ALARM LIMIT", "TRACE LOG"],
      labBad: ["KIRSCH BOOST", "NOISE SKIP", "MEME TAG", "FAST SHIP"],
    },
    {
      id: "yodel",
      tag: "CARDIAC IMPLANT",
      name: "YodelPulse 3000",
      desc: "US-FDA cleared cardiac pacemaker now planning entry into Switzerland & Europe.",
      intro:
        "You are launching YodelPulse 3000, a US-tested cardiac implant, across Europe.",
      dndSet1: ["heart", "chip", "shield"],
      dndSet2: ["bolt", "wave", "sensor"],
      sliderIcons: ["heart", "bolt", "shield"],
      labTitle: "ReguGrid: Implant Safety Matrix",
      labPrompt: "Select all four valid implant compliance cells.",
      labGood: ["FDA FILE", "SWISSDAMED", "RISK FILE", "POST-MARKET"],
      labBad: ["YODEL LOOP", "NO CHECKS", "CE COPY", "SKIP TRIAL"],
    },
    {
      id: "sniffer",
      tag: "IVD DIAGNOSTIC",
      name: "PhD-BurnoutSniffer",
      desc: "USB breath sensor reading clinical exhaustion markers from espresso vapors.",
      intro:
        "You are building PhD-BurnoutSniffer, a USB breath sensor diagnosing clinical exhaustion.",
      dndSet1: ["sensor", "chip", "bolt"],
      dndSet2: ["wave", "cloud", "shield"],
      sliderIcons: ["sensor", "chip", "shield"],
      labTitle: "ReguGrid: Diagnostic Verification",
      labPrompt: "Select all four valid diagnostic verification cells.",
      labGood: ["INTENDED USE", "ANALYTICAL", "SWISSDAMED", "CHANGE LOG"],
      labBad: ["ESPRESSO FIX", "GUESS SCORE", "NO SPEC", "RUSH EXIT"],
    },
  ];

  const SEQUENCES = [
    { code: "01", name: "Signal Tuning", regType: "CHAT", dock: "chat" },
    { code: "02", name: "Core Assembly", regType: "MAIL", dock: "mail" },
    { code: "03", name: "Wave Alignment", regType: "FOPH_CHAT", dock: "chat" },
    { code: "04", name: "Module Docking", regType: "AI_MAIL", dock: "mail" },
    { code: "05", name: "Release Mix", regType: "TOOL_GRID", dock: "grid" },
  ];

  class SoundFX {
    constructor() {
      this.ctx = null;
      this.muted = false;
    }
    init() {
      if (!this.ctx) {
        const AC = window.AudioContext || window.webkitAudioContext;
        if (AC) this.ctx = new AC();
      }
      if (this.ctx && this.ctx.state === "suspended") this.ctx.resume();
    }
    beep(freq, dur, type = "triangle", vol = 0.08) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }
    ok() {
      this.beep(640, 0.07, "triangle", 0.08);
    }
    snap() {
      this.beep(780, 0.05, "sine", 0.07);
    }
    notify() {
      this.beep(740, 0.06, "sine", 0.08);
      setTimeout(() => this.beep(980, 0.08, "sine", 0.07), 75);
    }
    done() {
      this.beep(520, 0.07, "triangle", 0.08);
      setTimeout(() => this.beep(780, 0.11, "triangle", 0.08), 70);
    }
    warn() {
      this.beep(190, 0.14, "sawtooth", 0.08);
    }
  }

  const sfx = new SoundFX();

  const state = {
    ventureIdx: 0,
    targetMarket: "ch",
    day: 1,
    dossiers: 0,
    debt: 0,
    debtItems: [],
    seqStatus: ["pending", "pending", "pending", "pending", "pending"],
    seqIndex: 0,
    euBlockedByFda: false,
    runwayCHF: 480000,
    reworkInterval: null,
    impactEntries: [],
  };

  /* === DOM === */
  const embedShell = document.getElementById("game-embed-shell");
  const screenSelect = document.getElementById("screen-select");
  const screenTutorial = document.getElementById("screen-tutorial");
  const projectWindow = document.getElementById("project-window");
  const macDock = document.getElementById("mac-dock");
  const screenRework = document.getElementById("screen-rework");
  const screenResult = document.getElementById("screen-result");
  const interruptLayer = document.getElementById("interrupt-layer");
  const buildPanel = document.getElementById("build-panel");
  const impactLog = document.getElementById("impact-log");
  const impactBadge = document.getElementById("impact-latest-badge");
  const milestoneList = document.getElementById("milestone-list");
  const btnMute = document.getElementById("btn-mute");

  const isTouch = () =>
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth <= 800;

  /* === SINGLE BOTTOM-RIGHT FULLSCREEN & SOUND ICON CONTROLS === */
  function toggleFullscreen() {
    if (document.fullscreenElement === embedShell) {
      document.exitFullscreen();
    } else if (embedShell.classList.contains("is-fullscreen")) {
      embedShell.classList.remove("is-fullscreen");
    } else if (embedShell.requestFullscreen) {
      embedShell
        .requestFullscreen()
        .catch(() => embedShell.classList.toggle("is-fullscreen"));
    } else {
      embedShell.classList.toggle("is-fullscreen");
    }
  }

  document
    .getElementById("btn-fullscreen")
    ?.addEventListener("click", toggleFullscreen);
  document
    .getElementById("btn-fs-inner")
    ?.addEventListener("click", toggleFullscreen);

  btnMute?.addEventListener("click", () => {
    sfx.muted = !sfx.muted;
    btnMute.classList.toggle("muted", sfx.muted);
    const iconOn = document.getElementById("icon-sound-on");
    const iconOff = document.getElementById("icon-sound-off");
    if (iconOn && iconOff) {
      iconOn.classList.toggle("hidden", sfx.muted);
      iconOff.classList.toggle("hidden", !sfx.muted);
    }
  });

  /* === INFO-ZOOM MOCKUP MODAL === */
  const zoomModal = document.getElementById("zoom-modal");
  const zoomFormView = document.getElementById("zoom-form-view");
  const zoomConfirmView = document.getElementById("zoom-confirm-view");
  const zoomRegForm = document.getElementById("zoom-reg-form");

  function openZoomModal() {
    if (document.fullscreenElement === embedShell)
      document.exitFullscreen().catch(() => {});
    embedShell.classList.remove("is-fullscreen");
    zoomFormView.classList.remove("hidden");
    zoomConfirmView.classList.add("hidden");
    zoomRegForm.reset();
    zoomModal.classList.remove("hidden");
  }

  function closeZoomModal() {
    zoomModal.classList.add("hidden");
  }

  document
    .getElementById("btn-open-zoom-box")
    ?.addEventListener("click", openZoomModal);
  document
    .getElementById("btn-result-zoom")
    ?.addEventListener("click", openZoomModal);
  document
    .getElementById("btn-close-zoom")
    ?.addEventListener("click", closeZoomModal);
  document
    .getElementById("btn-done-zoom")
    ?.addEventListener("click", closeZoomModal);

  zoomRegForm?.addEventListener("submit", (e) => {
    e.preventDefault();
    zoomFormView.classList.add("hidden");
    zoomConfirmView.classList.remove("hidden");
  });

  /* === SCREEN 1: CAROUSEL & MARKET === */
  function renderCarousel() {
    const v = VENTURES[state.ventureIdx];
    document.getElementById("venture-tag").textContent = v.tag;
    document.getElementById("venture-name").textContent = v.name;
    document.getElementById("venture-desc").textContent = v.desc;
    document.querySelectorAll("#venture-dots .dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === state.ventureIdx);
    });
  }

  document.getElementById("prev-venture").addEventListener("click", () => {
    state.ventureIdx =
      (state.ventureIdx + VENTURES.length - 1) % VENTURES.length;
    renderCarousel();
  });

  document.getElementById("next-venture").addEventListener("click", () => {
    state.ventureIdx = (state.ventureIdx + 1) % VENTURES.length;
    renderCarousel();
  });

  document.querySelectorAll(".market-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document
        .querySelectorAll(".market-btn")
        .forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.targetMarket = btn.dataset.market;
    });
  });

  const isIphoneMode = () => window.innerWidth <= 768;

  /* === SCREEN 2: BRIEFING === */
  function renderTutorial() {
    const v = VENTURES[state.ventureIdx];
    const marketName =
      state.targetMarket === "eu" ? "Switzerland and the EU" : "Switzerland";
    document.getElementById("tutorial-project-intro").textContent =
      `${v.intro} Launch target: ${marketName} within 180 days.`;

    const label = document.getElementById("tutorial-device-label");
    const box = document.getElementById("tutorial-controls-box");
    const startBtn = document.getElementById("btn-start-game");

    if (isIphoneMode()) {
      label.textContent = "Mobile Briefing";
      box.innerHTML = `<div class="ctrl-row"><span class="key-cap">TOUCH</span><span class="ctrl-desc">Adjust sliders, drag icons into slots, and answer incoming app alerts</span></div>`;
      startBtn.textContent = "Open Studio →";
    } else if (isTouch()) {
      label.textContent = "Touch Briefing";
      box.innerHTML = `<div class="ctrl-row"><span class="key-cap">DRAG & SLIDE</span><span class="ctrl-desc">Adjust sliders, drag icons into slots, and handle pop-ups</span></div>`;
      startBtn.textContent = "Open Project Studio →";
    } else {
      label.textContent = "Desktop Briefing";
      box.innerHTML = `<div class="ctrl-row"><span class="key-cap">DRAG & SLIDE</span><span class="ctrl-desc">Adjust sliders, drag icons into slots, and handle pop-ups</span></div>`;
      startBtn.textContent = "Open Project Studio →";
    }
  }

  window.addEventListener("resize", () => {
    if (!screenTutorial.classList.contains("hidden")) renderTutorial();
  });

  document.getElementById("btn-to-tutorial").addEventListener("click", () => {
    sfx.init();
    renderTutorial();
    screenSelect.classList.add("hidden");
    screenTutorial.classList.remove("hidden");
  });

  document.getElementById("btn-back-select").addEventListener("click", () => {
    screenTutorial.classList.add("hidden");
    screenSelect.classList.remove("hidden");
  });

  document.getElementById("btn-start-game").addEventListener("click", () => {
    sfx.init();
    startDesktopSession();
  });

  /* === START SESSION === */
  function startDesktopSession() {
    const v = VENTURES[state.ventureIdx];
    state.day = 1;
    state.dossiers = 0;
    state.debt = 0;
    state.debtItems = [];
    state.seqStatus = ["pending", "pending", "pending", "pending", "pending"];
    state.seqIndex = 0;
    state.euBlockedByFda = false;
    state.runwayCHF = 480000;
    state.impactEntries = [
      {
        tone: "entry-note",
        text: `Initialized ${v.name} (${state.targetMarket === "eu" ? "CH + EU" : "CH Only"}).`,
      },
    ];
    clearInterval(state.reworkInterval);

    screenTutorial.classList.add("hidden");
    screenResult.classList.add("hidden");
    screenRework.classList.add("hidden");
    interruptLayer.classList.add("hidden");
    projectWindow.classList.remove("hidden");
    macDock.classList.remove("hidden");
    document.getElementById("menu-market").classList.remove("hidden");
    document.getElementById("menu-day-wrap").classList.remove("hidden");
    document.getElementById("ios-day-wrap")?.classList.remove("hidden");

    document.getElementById("proj-win-title").textContent = `Studio: ${v.name}`;
    document.getElementById("menu-market").textContent =
      state.targetMarket === "eu" ? "CH + EU" : "CH ONLY";

    setDockState("project", false);
    renderImpactLog("READY", false);
    syncDesktopUI();
    renderMiniPuzzle();
  }

  function advanceDays(days) {
    state.day = Math.min(180, state.day + days);
    syncDesktopUI();
  }

  function addProjectUpdate(text, badgeText, isGood = true) {
    state.impactEntries.unshift({
      tone: isGood ? "entry-good" : "entry-note",
      text,
    });
    renderImpactLog(badgeText, !isGood);
  }

  function renderImpactLog(badgeText, isWarn) {
    impactBadge.textContent = badgeText;
    impactBadge.classList.toggle("warn", isWarn);
    impactLog.innerHTML = state.impactEntries
      .map((e) => `<li class="impact-entry ${e.tone}">${e.text}</li>`)
      .join("");
  }

  function setDockState(activeApp, showNotifyBadge) {
    ["project", "chat", "mail", "grid"].forEach((key) => {
      const el = document.getElementById(`dock-${key}`);
      el.classList.toggle(
        "open",
        isIphoneMode()
          ? key === activeApp
          : key === "project" || key === activeApp,
      );
      const badge = document.getElementById(`badge-${key}`);
      if (badge)
        badge.classList.toggle(
          "hidden",
          !(key === activeApp && showNotifyBadge),
        );
    });
    const labels = {
      project: "Project Studio",
      chat: "TeamChat",
      mail: "Mail",
      grid: "ReguGrid",
    };
    document.getElementById("menu-active-app").textContent =
      labels[activeApp] || "Project Studio";
  }

  function syncDesktopUI() {
    const dayStr = String(state.day).padStart(2, "0");
    document.getElementById("menu-day").textContent = dayStr;
    const iosDay = document.getElementById("ios-day");
    if (iosDay) iosDay.textContent = dayStr;

    const pct = Math.min(100, Math.round((state.day / 180) * 100));
    document.getElementById("sidebar-day-pct").textContent = `${pct}%`;
    document.getElementById("sidebar-day-fill").style.width = `${pct}%`;
    document.getElementById("proj-progress-pill").textContent =
      `M ${Math.min(5, state.seqIndex + 1)} / 5`;

    const iosTlDay = document.getElementById("ios-tl-day");
    const iosTlFill = document.getElementById("ios-tl-fill");
    const iosMsSteps = document.getElementById("ios-ms-steps");
    if (iosTlDay) iosTlDay.textContent = `D${dayStr}/180`;
    if (iosTlFill) iosTlFill.style.width = `${pct}%`;
    if (iosMsSteps) {
      iosMsSteps.innerHTML = SEQUENCES.map((_, i) => {
        let cls = "ios-ms-dot";
        if (i === state.seqIndex) cls += " active";
        else if (state.seqStatus[i] === "done") cls += " done";
        return `<span class="${cls}"></span>`;
      }).join("");
    }

    milestoneList.innerHTML = SEQUENCES.map((s, i) => {
      let cls = "ms-item";
      let tag = "";
      if (i === state.seqIndex) {
        cls += " active";
        tag = "ACTIVE";
      } else if (state.seqStatus[i] === "done") {
        cls += " done";
        tag = "OK";
      } else if (state.seqStatus[i] === "skipped") {
        tag = "DONE";
      }
      return `<li class="${cls}"><span>${s.code} ${s.name}</span><span>${tag}</span></li>`;
    }).join("");
  }

  function finishBuildStep() {
    sfx.done();
    advanceDays(18);
    setTimeout(() => openInterruptPopup(), 240);
  }

  /* =========================================================
     HELPERS: TACTILE SLIDER RAIL + ICON DRAG & DROP
     ========================================================= */
  function sliderZoneBg(minZone, maxZone) {
    return `background: linear-gradient(90deg, #e2e8f0 0%, #e2e8f0 ${minZone}%, #bbf7d0 ${minZone}%, #bbf7d0 ${maxZone}%, #e2e8f0 ${maxZone}%, #e2e8f0 100%);`;
  }

  function setupIconDragDrop(iconKeys, titleText, onAllMatched) {
    let selectedToken = null;
    let filledCount = 0;
    let ghostEl = null;
    const targetOrder = [iconKeys[1], iconKeys[2], iconKeys[0]];

    buildPanel.innerHTML = `
      <div>
        <span class="action-cue">DRAG ICONS INTO MATCHING SLOTS</span>
        <h3>${titleText}</h3>
        <p class="build-desc">Drag or tap each component icon into its matching silhouette slot.</p>
        <div class="dnd-arena">
          <div class="dnd-tray">
            ${iconKeys.map((k) => `<div class="dnd-token" data-type="${k}">${ICONS[k]}</div>`).join("")}
          </div>
          <div class="dnd-targets">
            ${targetOrder.map((k) => `<div class="dnd-slot" data-accept="${k}">${ICONS[k]}</div>`).join("")}
          </div>
        </div>
      </div>
    `;

    const clearGhost = () => {
      if (ghostEl) {
        ghostEl.remove();
        ghostEl = null;
      }
      buildPanel
        .querySelectorAll(".dnd-slot")
        .forEach((s) => s.classList.remove("drag-over"));
    };

    const fillSlot = (tokenEl, slotEl) => {
      if (!tokenEl || !slotEl || slotEl.classList.contains("filled")) return;
      sfx.ok();
      tokenEl.classList.add("placed");
      tokenEl.classList.remove("selected-tap");
      slotEl.classList.add("filled");
      selectedToken = null;
      filledCount += 1;
      if (filledCount >= iconKeys.length) setTimeout(onAllMatched, 240);
    };

    buildPanel.querySelectorAll(".dnd-token").forEach((tok) => {
      tok.addEventListener("pointerdown", (e) => {
        if (tok.classList.contains("placed")) return;
        e.preventDefault();
        tok.setPointerCapture(e.pointerId);
        const startX = e.clientX;
        const startY = e.clientY;
        let moved = false;

        ghostEl = document.createElement("div");
        ghostEl.className = "dnd-floating-ghost";
        ghostEl.innerHTML = tok.innerHTML;
        ghostEl.style.left = `${startX}px`;
        ghostEl.style.top = `${startY}px`;
        (document.fullscreenElement === embedShell
          ? embedShell
          : document.body
        ).appendChild(ghostEl);

        const onMove = (ev) => {
          if (!ghostEl) return;
          if (Math.hypot(ev.clientX - startX, ev.clientY - startY) > 6)
            moved = true;
          ghostEl.style.left = `${ev.clientX}px`;
          ghostEl.style.top = `${ev.clientY}px`;

          buildPanel
            .querySelectorAll(".dnd-slot")
            .forEach((s) => s.classList.remove("drag-over"));
          const under = document
            .elementFromPoint(ev.clientX, ev.clientY)
            ?.closest(".dnd-slot");
          if (under && !under.classList.contains("filled")) {
            under.classList.add("drag-over");
          }
        };

        const onUp = (ev) => {
          tok.removeEventListener("pointermove", onMove);
          tok.removeEventListener("pointerup", onUp);
          tok.removeEventListener("pointercancel", onUp);
          const dropTarget = document
            .elementFromPoint(ev.clientX, ev.clientY)
            ?.closest(".dnd-slot");
          clearGhost();

          if (
            dropTarget &&
            !dropTarget.classList.contains("filled") &&
            dropTarget.dataset.accept === tok.dataset.type
          ) {
            fillSlot(tok, dropTarget);
          } else if (!moved) {
            sfx.snap();
            buildPanel
              .querySelectorAll(".dnd-token")
              .forEach((t) => t.classList.remove("selected-tap"));
            tok.classList.add("selected-tap");
            selectedToken = tok;
          }
        };

        tok.addEventListener("pointermove", onMove);
        tok.addEventListener("pointerup", onUp);
        tok.addEventListener("pointercancel", onUp);
      });
    });

    buildPanel.querySelectorAll(".dnd-slot").forEach((slot) => {
      slot.addEventListener("click", () => {
        if (
          selectedToken &&
          selectedToken.dataset.type === slot.dataset.accept
        ) {
          fillSlot(selectedToken, slot);
        }
      });
      slot.addEventListener("demo-drop", () => {
        const tok = buildPanel.querySelector(
          `.dnd-token[data-type="${slot.dataset.accept}"]`,
        );
        fillSlot(tok, slot);
      });
    });
  }

  /* =========================================================
     5 PURE ICON SLIDER & DRAG-AND-DROP BUILD ACTIVITIES
     ========================================================= */
  function renderMiniPuzzle() {
    const v = VENTURES[state.ventureIdx];

    if (state.seqIndex === 0) {
      // M1: DUAL HAPTIC SLIDERS + LIVE WAVE EQUALIZER
      buildPanel.innerHTML = `
        <div>
          <span class="action-cue">SLIDE INTO THE GREEN ZONES</span>
          <h3>Calibrate ${v.name}</h3>
          <div class="eq-bars" id="eq-bars">
            ${Array.from({ length: 12 }, () => '<div class="eq-bar" style="height:35%"></div>').join("")}
          </div>
          <div class="slider-stack" style="margin-top:10px;">
            <div class="slider-row">
              <div class="slider-icon">${ICONS[v.sliderIcons[0]]}</div>
              <input type="range" class="haptic-range" id="sl-a" min="0" max="100" value="16" style="${sliderZoneBg(58, 76)}" />
              <span class="slider-dot" id="dot-a"></span>
            </div>
            <div class="slider-row">
              <div class="slider-icon">${ICONS[v.sliderIcons[1]]}</div>
              <input type="range" class="haptic-range" id="sl-b" min="0" max="100" value="84" style="${sliderZoneBg(24, 44)}" />
              <span class="slider-dot" id="dot-b"></span>
            </div>
          </div>
        </div>
      `;
      let completed = false;
      let prevA = false;
      let prevB = false;
      const slA = document.getElementById("sl-a");
      const slB = document.getElementById("sl-b");
      const dotA = document.getElementById("dot-a");
      const dotB = document.getElementById("dot-b");
      const eq = document.getElementById("eq-bars");

      const check = () => {
        const a = Number(slA.value);
        const b = Number(slB.value);
        const okA = a >= 58 && a <= 76;
        const okB = b >= 24 && b <= 44;
        if ((okA && !prevA) || (okB && !prevB)) sfx.snap();
        prevA = okA;
        prevB = okB;

        slA.classList.toggle("in-zone", okA);
        slB.classList.toggle("in-zone", okB);
        dotA.classList.toggle("locked", okA);
        dotB.classList.toggle("locked", okB);
        eq.classList.toggle("synced", okA && okB);
        eq.querySelectorAll(".eq-bar").forEach((bar, i) => {
          const h =
            okA && okB
              ? 62 + Math.sin(i * 0.8) * 24
              : 20 + ((a * (i + 2) + b * 5) % 72);
          bar.style.height = `${Math.round(h)}%`;
        });
        if (okA && okB && !completed) {
          completed = true;
          setTimeout(finishBuildStep, 300);
        }
      };
      slA.addEventListener("input", check);
      slB.addEventListener("input", check);
      check();
    } else if (state.seqIndex === 1) {
      // M2: ICON DRAG & DROP (SET 1)
      setupIconDragDrop(v.dndSet1, `Assemble ${v.name} Core`, finishBuildStep);
    } else if (state.seqIndex === 2) {
      // M3: DUAL HARMONIC SLIDERS
      buildPanel.innerHTML = `
        <div>
          <span class="action-cue">ALIGN SIGNAL CHANNELS</span>
          <h3>Sync ${v.name} Architecture</h3>
          <p class="build-desc">Slide both controls smoothly into the highlighted target bands.</p>
          <div class="slider-stack">
            <div class="slider-row">
              <div class="slider-icon">${ICONS.bolt}</div>
              <input type="range" class="haptic-range" id="sl-p1" min="0" max="100" value="12" style="${sliderZoneBg(66, 84)}" />
              <span class="slider-dot" id="dot-p1"></span>
            </div>
            <div class="slider-row">
              <div class="slider-icon">${ICONS.wave}</div>
              <input type="range" class="haptic-range" id="sl-p2" min="0" max="100" value="90" style="${sliderZoneBg(30, 48)}" />
              <span class="slider-dot" id="dot-p2"></span>
            </div>
          </div>
        </div>
      `;
      let completed = false;
      let prev1 = false;
      let prev2 = false;
      const s1 = document.getElementById("sl-p1");
      const s2 = document.getElementById("sl-p2");
      const d1 = document.getElementById("dot-p1");
      const d2 = document.getElementById("dot-p2");

      const check = () => {
        const ok1 = Number(s1.value) >= 66 && Number(s1.value) <= 84;
        const ok2 = Number(s2.value) >= 30 && Number(s2.value) <= 48;
        if ((ok1 && !prev1) || (ok2 && !prev2)) sfx.snap();
        prev1 = ok1;
        prev2 = ok2;
        s1.classList.toggle("in-zone", ok1);
        d1.classList.toggle("locked", ok1);
        s2.classList.toggle("in-zone", ok2);
        d2.classList.toggle("locked", ok2);
        if (ok1 && ok2 && !completed) {
          completed = true;
          setTimeout(finishBuildStep, 300);
        }
      };
      s1.addEventListener("input", check);
      s2.addEventListener("input", check);
    } else if (state.seqIndex === 3) {
      // M4: ICON DRAG & DROP (SET 2)
      setupIconDragDrop(v.dndSet2, `Dock ${v.name} Modules`, finishBuildStep);
    } else {
      // M5: TRIPLE LAUNCH MIXER SLIDERS
      buildPanel.innerHTML = `
        <div>
          <span class="action-cue">LOCK ALL THREE LAUNCH CHANNELS</span>
          <h3>Power Up ${v.name}</h3>
          <div class="slider-stack">
            <div class="slider-row">
              <div class="slider-icon">${ICONS[v.sliderIcons[0]]}</div>
              <input type="range" class="haptic-range" id="sl-1" min="0" max="100" value="15" style="${sliderZoneBg(70, 90)}" />
              <span class="slider-dot" id="dot-1"></span>
            </div>
            <div class="slider-row">
              <div class="slider-icon">${ICONS[v.sliderIcons[1]]}</div>
              <input type="range" class="haptic-range" id="sl-2" min="0" max="100" value="88" style="${sliderZoneBg(16, 36)}" />
              <span class="slider-dot" id="dot-2"></span>
            </div>
            <div class="slider-row">
              <div class="slider-icon">${ICONS[v.sliderIcons[2]]}</div>
              <input type="range" class="haptic-range" id="sl-3" min="0" max="100" value="20" style="${sliderZoneBg(62, 82)}" />
              <span class="slider-dot" id="dot-3"></span>
            </div>
          </div>
        </div>
      `;
      let completed = false;
      let p1 = false;
      let p2 = false;
      let p3 = false;
      const s1 = document.getElementById("sl-1");
      const s2 = document.getElementById("sl-2");
      const s3 = document.getElementById("sl-3");
      const d1 = document.getElementById("dot-1");
      const d2 = document.getElementById("dot-2");
      const d3 = document.getElementById("dot-3");

      const checkAll = () => {
        const ok1 = Number(s1.value) >= 70 && Number(s1.value) <= 90;
        const ok2 = Number(s2.value) >= 16 && Number(s2.value) <= 36;
        const ok3 = Number(s3.value) >= 62 && Number(s3.value) <= 82;
        if ((ok1 && !p1) || (ok2 && !p2) || (ok3 && !p3)) sfx.snap();
        p1 = ok1;
        p2 = ok2;
        p3 = ok3;
        s1.classList.toggle("in-zone", ok1);
        d1.classList.toggle("locked", ok1);
        s2.classList.toggle("in-zone", ok2);
        d2.classList.toggle("locked", ok2);
        s3.classList.toggle("in-zone", ok3);
        d3.classList.toggle("locked", ok3);
        if (ok1 && ok2 && ok3 && !completed) {
          completed = true;
          setTimeout(finishBuildStep, 300);
        }
      };
      s1.addEventListener("input", checkAll);
      s2.addEventListener("input", checkAll);
      s3.addEventListener("input", checkAll);
    }
  }

  /* =========================================================
     INTERRUPTING POP-UPS (SKIP INTEGRATED DIRECTLY IN CHOICES)
     ========================================================= */
  function openInterruptPopup() {
    const seq = SEQUENCES[state.seqIndex];
    sfx.notify();
    interruptLayer.dataset.app = seq.dock;
    setDockState(seq.dock, true);
    interruptLayer.classList.remove("hidden");

    if (seq.regType === "CHAT") renderChatScopePopup();
    else if (seq.regType === "MAIL") renderMailPopup("evidence");
    else if (seq.regType === "FOPH_CHAT") renderFophChatPopup();
    else if (seq.regType === "AI_MAIL") renderMailPopup("ai");
    else if (seq.regType === "TOOL_GRID") renderReguGridPopup();
  }

  function closeInterruptAndAdvance({
    solved,
    days,
    updateText,
    badgeText,
    debtReason,
  }) {
    interruptLayer.classList.add("hidden");
    setDockState("project", false);

    if (solved) {
      sfx.done();
      state.dossiers += 1;
      state.seqStatus[state.seqIndex] = "done";
      addProjectUpdate(updateText, badgeText, true);
    } else {
      state.debt += 1;
      if (debtReason) state.debtItems.push(debtReason);
      state.seqStatus[state.seqIndex] = "skipped";
      addProjectUpdate(updateText, badgeText, false);
    }

    advanceDays(days);
    state.seqIndex += 1;

    if (state.seqIndex >= SEQUENCES.length) {
      finishDesktopRun();
      return;
    }

    syncDesktopUI();
    renderMiniPuzzle();
  }

  function renderChatScopePopup() {
    interruptLayer.innerHTML = `
      <div class="mac-window popup-window">
        <div class="mac-titlebar">
          <div class="traffic-lights"><span class="tl tl-red"></span><span class="tl tl-yellow"></span><span class="tl tl-green"></span></div>
          <div class="win-title">TeamChat: #product-launch</div>
          <div style="width:36px;"></div>
        </div>
        <div class="popup-body">
          <div class="chat-feed">
            <div class="chat-bubble">
              <span class="chat-sender">MARKETING</span>
              Can we publish "cures acute symptoms in 10 minutes" on our website today?
            </div>
            <div class="chat-bubble alert-bubble">
              <span class="chat-sender">CLINICAL LEAD</span>
              Our evidence only supports assistive screening. A cure claim raises our risk class.
            </div>
          </div>
          <div class="choice-stack">
            <button type="button" class="choice-btn" data-act="good">Keep wording as assistive screening support matching our evidence.</button>
            <button type="button" class="choice-btn" data-act="bad">Publish the cure claim now and sort out documentation later.</button>
            <button type="button" class="choice-btn skip-choice" data-act="skip">Mute thread and get straight back to building (Fastest)</button>
          </div>
        </div>
      </div>
    `;

    interruptLayer.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const act = btn.dataset.act;
        if (act === "good") {
          closeInterruptAndAdvance({
            solved: true,
            days: 14,
            updateText:
              "Spec updated: Intended use locked as assistive screening.",
            badgeText: "SPEC UPDATED",
          });
        } else if (act === "bad") {
          sfx.warn();
          closeInterruptAndAdvance({
            solved: false,
            days: 14,
            updateText:
              "Spec note: Marketing published an unverified cure claim.",
            badgeText: "UNVERIFIED",
            debtReason: "Unverified clinical claim & risk class mismatch",
          });
        } else {
          closeInterruptAndAdvance({
            solved: false,
            days: 8,
            updateText: "TeamChat muted: marketing claim left unreviewed.",
            badgeText: "MUTED",
            debtReason: "Unreviewed clinical cure claim in marketing copy",
          });
        }
      });
    });
  }

  function renderMailPopup(mode) {
    const isEvidence = mode === "evidence";
    const title = isEvidence
      ? "Mail: QA Lead (Swiss Dossier)"
      : "Mail: Systems Lead (AI Updates)";
    const body = isEvidence
      ? "Confirm what supports our clinical claims and which Swiss database tracks our device."
      : "New patient data arrives weekly after launch. Confirm our software update rule.";
    const words = isEvidence
      ? ["clinical evidence", "swissdamed ID", "blog quotes", "quick estimate"]
      : [
          "change control",
          "silent hotfixes",
          "update logs",
          "untracked weights",
        ];
    const answer0 = isEvidence ? "clinical evidence" : "change control";
    const answer1 = isEvidence ? "swissdamed ID" : "update logs";

    const picked = [null, null];

    interruptLayer.innerHTML = `
      <div class="mac-window popup-window">
        <div class="mac-titlebar">
          <div class="traffic-lights"><span class="tl tl-red"></span><span class="tl tl-yellow"></span><span class="tl tl-green"></span></div>
          <div class="win-title">${title}</div>
          <div style="width:36px;"></div>
        </div>
        <div class="popup-body">
          <div class="mail-card">
            <div class="mail-meta">INCOMING EMAIL</div>
            <p class="mail-text">${body}</p>
          </div>
          <div class="slot-sentence">
            ${
              isEvidence
                ? 'We back our claims with <span class="blank-token" id="slot-0">________</span> and register our <span class="blank-token" id="slot-1">________</span>.'
                : 'Every update passes through <span class="blank-token" id="slot-0">________</span> and writes <span class="blank-token" id="slot-1">________</span>.'
            }
          </div>
          <div class="word-bank">
            ${words.map((w) => `<button type="button" class="word-tile" data-word="${w}">${w}</button>`).join("")}
          </div>
          <div class="popup-action-row">
            <button type="button" class="mac-primary-btn" id="btn-send-mail" disabled>Send Reply</button>
            <button type="button" class="mac-secondary-btn" id="btn-skip-mail">Archive & Keep Building</button>
          </div>
        </div>
      </div>
    `;

    const slot0El = document.getElementById("slot-0");
    const slot1El = document.getElementById("slot-1");
    const sendBtn = document.getElementById("btn-send-mail");
    const tileBtns = interruptLayer.querySelectorAll(".word-tile");

    const refreshMailDOM = () => {
      slot0El.textContent = picked[0] || "________";
      slot1El.textContent = picked[1] || "________";
      tileBtns.forEach((b) => {
        const w = b.dataset.word;
        b.classList.toggle("picked", picked[0] === w || picked[1] === w);
      });
      sendBtn.disabled = !(picked[0] && picked[1]);
    };

    slot0El.addEventListener("click", () => {
      picked[0] = null;
      refreshMailDOM();
    });
    slot1El.addEventListener("click", () => {
      picked[1] = null;
      refreshMailDOM();
    });

    tileBtns.forEach((tile) => {
      tile.addEventListener("click", () => {
        sfx.ok();
        const w = tile.dataset.word;
        if (picked[0] === w) picked[0] = null;
        else if (picked[1] === w) picked[1] = null;
        else if (!picked[0]) picked[0] = w;
        else if (!picked[1]) picked[1] = w;
        else picked[1] = w;
        refreshMailDOM();
      });
    });

    document.getElementById("btn-skip-mail").addEventListener("click", () => {
      closeInterruptAndAdvance({
        solved: false,
        days: 8,
        updateText: isEvidence
          ? "Mail archived: QA checklist skipped."
          : "Mail archived: AI policy skipped.",
        badgeText: "ARCHIVED",
        debtReason: isEvidence
          ? "Unanswered clinical evidence & swissdamed checklist"
          : "Missing post-market AI change control",
      });
    });

    sendBtn.addEventListener("click", () => {
      if (picked[0] === answer0 && picked[1] === answer1) {
        closeInterruptAndAdvance({
          solved: true,
          days: 15,
          updateText: isEvidence
            ? "Spec updated: Clinical evidence & swissdamed slot linked."
            : "Spec updated: AI change control & update logs enabled.",
          badgeText: isEvidence ? "DOSSIER READY" : "AI GOVERNED",
        });
      } else {
        sfx.warn();
        closeInterruptAndAdvance({
          solved: false,
          days: 15,
          updateText: isEvidence
            ? "Mail sent with invalid evidence terms."
            : "Policy saved with untracked AI steps.",
          badgeText: "INCOMPLETE",
          debtReason: isEvidence
            ? "Invalid evidence & swissdamed terms"
            : "Untracked post-market AI hotfixes",
        });
      }
    });
  }

  function renderFophChatPopup() {
    const goalText =
      state.targetMarket === "eu" ? "Switzerland + EU" : "Switzerland Only";
    interruptLayer.innerHTML = `
      <div class="mac-window popup-window">
        <div class="mac-titlebar">
          <div class="traffic-lights"><span class="tl tl-red"></span><span class="tl tl-yellow"></span><span class="tl tl-green"></span></div>
          <div class="win-title">TeamChat: #regulatory-news</div>
          <div style="width:36px;"></div>
        </div>
        <div class="popup-body">
          <div class="chat-feed">
            <div class="chat-bubble alert-bubble">
              <span class="chat-sender">FOPH CONSULTATION (11 DEC 2026)</span>
              Switzerland plans to recognize US-FDA cleared devices. Requires Swiss mark, swissdamed, private assessment for higher risk, and forbids EU re-export.
            </div>
            <div class="chat-bubble">
              <span class="chat-sender">FOUNDER NOTE</span>
              Our target market is <strong>${goalText}</strong>. Which pathway should we build in?
            </div>
          </div>
          <div class="choice-stack">
            <button type="button" class="choice-btn" data-path="fda_ch">Adopt US-FDA to Switzerland pathway (Swiss mark + swissdamed, CH only).</button>
            <button type="button" class="choice-btn" data-path="eu_mdr">Build full EU-MDR + Swiss compliance to keep EU expansion open.</button>
            <button type="button" class="choice-btn skip-choice" data-path="skip">Ignore news for now and keep building (Fastest)</button>
          </div>
        </div>
      </div>
    `;

    interruptLayer.querySelectorAll(".choice-btn").forEach((btn) => {
      btn.addEventListener("click", () => {
        const path = btn.dataset.path;
        if (path === "skip") {
          closeInterruptAndAdvance({
            solved: false,
            days: 8,
            updateText: "FOPH update ignored: market pathway undecided.",
            badgeText: "DEFERRED",
            debtReason:
              "No market clearance pathway selected (FDA-CH vs EU-MDR)",
          });
        } else if (path === "fda_ch") {
          state.euBlockedByFda = true;
          document.getElementById("menu-market").textContent = "CH ONLY (FDA)";
          if (state.targetMarket === "eu") {
            sfx.warn();
            closeInterruptAndAdvance({
              solved: false,
              days: 14,
              updateText: "Pathway set to FDA-CH: EU re-export blocked.",
              badgeText: "EU BLOCKED",
              debtReason: "FDA-CH pathway blocks planned EU expansion",
            });
          } else {
            closeInterruptAndAdvance({
              solved: true,
              days: 12,
              updateText:
                "Spec updated: US-FDA to Switzerland pathway configured.",
              badgeText: "CH FAST-TRACK",
            });
          }
        } else {
          closeInterruptAndAdvance({
            solved: true,
            days: 16,
            updateText:
              "Spec updated: Dual EU-MDR + Swiss architecture locked.",
            badgeText: "EU + CH OPEN",
          });
        }
      });
    });
  }

  function renderReguGridPopup() {
    const v = VENTURES[state.ventureIdx];
    const cells = [
      v.labGood[0],
      v.labBad[0],
      v.labBad[1],
      v.labGood[1],
      v.labGood[2],
      v.labBad[2],
      v.labGood[3],
      v.labBad[3],
    ];
    const selected = new Set();

    interruptLayer.innerHTML = `
      <div class="mac-window popup-window">
        <div class="mac-titlebar">
          <div class="traffic-lights"><span class="tl tl-red"></span><span class="tl tl-yellow"></span><span class="tl tl-green"></span></div>
          <div class="win-title">${v.labTitle}</div>
          <div style="width:36px;"></div>
        </div>
        <div class="popup-body">
          <p class="mail-text"><strong>${v.labPrompt}</strong> (<span id="grid-count">0</span> / 4)</p>
          <div class="grid-board">
            ${cells.map((label) => `<button type="button" class="grid-cell" data-cell="${label}">${label}</button>`).join("")}
          </div>
          <div class="popup-action-row">
            <button type="button" class="mac-primary-btn" id="btn-submit-grid" disabled>Verify Release</button>
            <button type="button" class="mac-secondary-btn" id="btn-skip-grid">Bypass Check & Ship</button>
          </div>
        </div>
      </div>
    `;

    const countEl = document.getElementById("grid-count");
    const subBtn = document.getElementById("btn-submit-grid");

    interruptLayer.querySelectorAll(".grid-cell").forEach((cell) => {
      cell.addEventListener("click", () => {
        sfx.ok();
        const label = cell.dataset.cell;
        if (selected.has(label)) {
          selected.delete(label);
          cell.classList.remove("selected");
        } else if (selected.size < 4) {
          selected.add(label);
          cell.classList.add("selected");
        }
        countEl.textContent = String(selected.size);
        subBtn.disabled = selected.size !== 4;
      });
    });

    document.getElementById("btn-skip-grid").addEventListener("click", () => {
      closeInterruptAndAdvance({
        solved: false,
        days: 8,
        updateText: "ReguGrid bypassed: final verification skipped.",
        badgeText: "BYPASSED",
        debtReason: "Skipped final ReguGrid safety verification",
      });
    });

    subBtn.addEventListener("click", () => {
      const allGood = v.labGood.every((g) => selected.has(g));
      if (allGood) {
        closeInterruptAndAdvance({
          solved: true,
          days: 15,
          updateText: "Spec updated: Final ReguGrid release check passed.",
          badgeText: "RELEASE READY",
        });
      } else {
        sfx.warn();
        closeInterruptAndAdvance({
          solved: false,
          days: 15,
          updateText: "ReguGrid check saved with mismatched safety cells.",
          badgeText: "CHECK FAILED",
          debtReason: "Failed ReguGrid pre-launch verification",
        });
      }
    });
  }

  /* === END OF RUN: WINDOWS 98 REWORK WALL OR NATIVE MACOS RESULT === */
  function finishDesktopRun() {
    projectWindow.classList.add("hidden");
    if (state.debt > 0) openReworkWall();
    else openResultModal({ gaveUp: false, clearedBacklog: false });
  }

  function openReworkWall() {
    screenRework.classList.remove("hidden");
    const desk = document.getElementById("win98-workspace");
    desk.innerHTML = "";
    const mobileMode = isIphoneMode();

    const items =
      state.debtItems.length > 0
        ? [...state.debtItems]
        : ["Pending compliance item"];
    let leftCount = items.length;
    document.getElementById("rework-tasks-left").textContent =
      String(leftCount);
    document.getElementById("rework-cash").textContent =
      `CHF ${state.runwayCHF.toLocaleString("en-US")}`;

    items.forEach((reason, idx) => {
      const win = document.createElement("div");
      win.className = mobileMode ? "w98-modal w98-mobile-card" : "w98-modal";
      if (!mobileMode) {
        const positions = [
          [3, 5],
          [48, 7],
          [18, 30],
          [53, 33],
          [30, 16],
        ];
        const [lx, ty] = positions[idx % positions.length];
        win.style.left = `${lx}%`;
        win.style.top = `${ty}%`;
      }

      win.innerHTML = mobileMode
        ? `
          <div class="w98-head">BACKLOG ITEM #0${idx + 1}</div>
          <div class="w98-body">
            <strong>${reason}</strong>
            <label><input type="checkbox" class="w98-chk" /> Confirm documentation updated</label>
            <button type="button" class="w98-btn w98-stamp" data-left="3">TAP STAMP (3x LEFT)</button>
            <button type="button" class="w98-btn w98-done">CLOSE ITEM</button>
          </div>
        `
        : `
          <div class="w98-head">BACKLOG ITEM #0${idx + 1}</div>
          <div class="w98-body">
            <strong>${reason}</strong>
            <label><input type="checkbox" class="w98-chk" /> Confirm documentation updated</label>
            <input type="text" class="w98-input" placeholder="Type READY" />
            <button type="button" class="w98-btn w98-done">CLOSE ITEM</button>
          </div>
        `;

      let stampsLeft = 3;
      const stampBtn = win.querySelector(".w98-stamp");
      if (stampBtn) {
        stampBtn.addEventListener("click", () => {
          sfx.snap();
          stampsLeft = Math.max(0, stampsLeft - 1);
          stampBtn.textContent =
            stampsLeft > 0
              ? `TAP STAMP (${stampsLeft}x LEFT)`
              : "STAMPED: READY";
        });
      }

      win.querySelector(".w98-done").addEventListener("click", () => {
        const checked = win.querySelector(".w98-chk").checked;
        const readyOk = mobileMode
          ? stampsLeft <= 0
          : win.querySelector(".w98-input").value.trim().toUpperCase() ===
            "READY";
        if (checked && readyOk) {
          sfx.ok();
          win.remove();
          leftCount -= 1;
          document.getElementById("rework-tasks-left").textContent =
            String(leftCount);
          if (leftCount <= 0) {
            clearInterval(state.reworkInterval);
            screenRework.classList.add("hidden");
            openResultModal({ gaveUp: false, clearedBacklog: true });
          }
        } else {
          sfx.warn();
        }
      });

      desk.appendChild(win);
    });

    clearInterval(state.reworkInterval);
    state.reworkInterval = setInterval(() => {
      state.runwayCHF = Math.max(0, state.runwayCHF - 12000);
      document.getElementById("rework-cash").textContent =
        `CHF ${state.runwayCHF.toLocaleString("en-US")}`;
    }, 600);
  }

  document.getElementById("btn-give-up").addEventListener("click", () => {
    clearInterval(state.reworkInterval);
    screenRework.classList.add("hidden");
    openResultModal({ gaveUp: true, clearedBacklog: false });
  });

  function openResultModal({ gaveUp, clearedBacklog }) {
    const v = VENTURES[state.ventureIdx];
    const iconEl = document.getElementById("res-icon");

    let kicker = "CLEAN LAUNCH";
    let title = `${v.name}: LAUNCH READY`;
    let oneLine =
      "All five regulatory checkpoints integrated cleanly into your launch.";
    let isWarn = false;

    if (gaveUp) {
      kicker = "LAUNCH STALLED";
      title = `${v.name}: BLOCKED BY REWORK`;
      oneLine =
        "Deferred compliance items piled up right before launch and halted release.";
      isWarn = true;
    } else if (clearedBacklog) {
      kicker = "DELAYED LAUNCH";
      title = `${v.name}: COSTLY LATE FIXES`;
      oneLine =
        "You cleared the manual backlog by hand, draining runway right before launch.";
      isWarn = true;
    } else if (state.targetMarket === "eu" && state.euBlockedByFda) {
      kicker = "MARKET LOCK-IN";
      title = `${v.name}: SWITZERLAND ONLY`;
      oneLine =
        "The US-FDA to Switzerland pathway cleared CH, while blocking your EU expansion.";
      isWarn = true;
    }

    iconEl.textContent = isWarn ? "!" : "\u2713";
    iconEl.classList.toggle("warn", isWarn);
    document.getElementById("res-kicker").textContent = kicker;
    document.getElementById("res-title").textContent = title;
    document.getElementById("res-summary").textContent = oneLine;

    document.getElementById("res-dossiers").textContent =
      `${state.dossiers} / 5`;
    document.getElementById("res-dossier-bar").style.width =
      `${(state.dossiers / 5) * 100}%`;
    document.getElementById("res-runway").textContent =
      `CHF ${Math.round(state.runwayCHF / 1000)}k`;
    document.getElementById("res-cash-bar").style.width =
      `${Math.max(4, Math.round((state.runwayCHF / 480000) * 100))}%`;

    screenResult.classList.remove("hidden");
  }

  document.getElementById("btn-play-again").addEventListener("click", () => {
    stopDemo();
    screenResult.classList.add("hidden");
    macDock.classList.add("hidden");
    document.getElementById("menu-market").classList.add("hidden");
    document.getElementById("menu-day-wrap").classList.add("hidden");
    document.getElementById("menu-active-app").textContent = "Regulatory Desk";
    screenSelect.classList.remove("hidden");
  });

  /* =========================================================
     AUTO-PLAY DEMO ENGINE (PROACTIVE STRATEGY VS REACTIVE RUSH)
     ========================================================= */
  const btnDemo = document.getElementById("btn-demo");
  const demoMenu = document.getElementById("demo-menu");
  const demoCursor = document.getElementById("demo-cursor");
  const demoLabel = document.getElementById("demo-btn-label");
  const iconDemoPlay = document.getElementById("icon-demo-play");
  const iconDemoStop = document.getElementById("icon-demo-stop");

  const demoState = {
    active: false,
    runId: 0,
    cx: 240,
    cy: 260,
    activeGhost: null,
  };

  function setDemoRunningUI(running) {
    demoState.active = running;
    btnDemo?.classList.toggle("is-running", running);
    iconDemoPlay?.classList.toggle("hidden", running);
    iconDemoStop?.classList.toggle("hidden", !running);
    if (demoLabel) demoLabel.textContent = running ? "STOP" : "DEMO";
    if (!running) {
      demoCursor?.classList.add("hidden");
      demoCursor?.classList.remove("is-pressing");
      if (demoState.activeGhost) {
        demoState.activeGhost.remove();
        demoState.activeGhost = null;
      }
    }
  }

  function stopDemo() {
    demoState.runId += 1;
    setDemoRunningUI(false);
  }

  btnDemo?.addEventListener("click", (e) => {
    e.stopPropagation();
    if (demoState.active) {
      stopDemo();
      return;
    }
    demoMenu?.classList.toggle("hidden");
  });

  document.addEventListener("click", (e) => {
    if (
      demoMenu &&
      !demoMenu.classList.contains("hidden") &&
      !demoMenu.contains(e.target) &&
      e.target !== btnDemo
    ) {
      demoMenu.classList.add("hidden");
    }
  });

  document.querySelectorAll("[data-demo-mode]").forEach((optBtn) => {
    optBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      sfx.init();
      demoMenu?.classList.add("hidden");
      startAutoDemo(optBtn.dataset.demoMode);
    });
  });

  function checkDemoAlive(runId) {
    if (
      !demoState.active ||
      demoState.runId !== runId ||
      embedShell.getClientRects().length === 0
    ) {
      throw new Error("DEMO_ABORT");
    }
  }

  function demoWait(ms, runId) {
    return new Promise((resolve, reject) => {
      const start = performance.now();
      const tick = (now) => {
        try {
          checkDemoAlive(runId);
        } catch (err) {
          reject(err);
          return;
        }
        if (now - start >= ms) resolve();
        else requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    });
  }

  function waitForVisible(el, runId) {
    return new Promise((resolve, reject) => {
      const start = performance.now();
      const poll = (now) => {
        try {
          checkDemoAlive(runId);
        } catch (err) {
          reject(err);
          return;
        }
        if (el && !el.classList.contains("hidden")) {
          resolve();
        } else if (now - start > 4500) {
          reject(new Error("DEMO_TIMEOUT"));
        } else {
          requestAnimationFrame(poll);
        }
      };
      requestAnimationFrame(poll);
    });
  }

  function getRelCoords(el, xRatio = 0.5, yRatio = 0.5) {
    const shellRect = embedShell.getBoundingClientRect();
    const r = el.getBoundingClientRect();
    return {
      x: r.left - shellRect.left + r.width * xRatio,
      y: r.top - shellRect.top + r.height * yRatio,
      clientX: r.left + r.width * xRatio,
      clientY: r.top + r.height * yRatio,
    };
  }

  function placeCursor(x, y) {
    demoState.cx = x;
    demoState.cy = y;
    if (demoCursor) {
      demoCursor.style.left = `${x}px`;
      demoCursor.style.top = `${y}px`;
    }
  }

  function moveCursorDynamic(getTargetPos, durationMs, runId, onFrame) {
    return new Promise((resolve, reject) => {
      const startX = demoState.cx;
      const startY = demoState.cy;
      const start = performance.now();
      const step = (now) => {
        try {
          checkDemoAlive(runId);
        } catch (err) {
          reject(err);
          return;
        }
        const target = getTargetPos();
        const t = Math.min(1, (now - start) / Math.max(1, durationMs));
        const ease = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
        const nx = startX + (target.x - startX) * ease;
        const ny = startY + (target.y - startY) * ease;
        placeCursor(nx, ny);
        if (onFrame) onFrame(ease, nx, ny, target);
        if (t >= 1) resolve();
        else requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  async function moveCursorToEl(
    el,
    durationMs,
    runId,
    xRatio = 0.5,
    yRatio = 0.5,
  ) {
    if (!el) return;
    if (isIphoneMode()) {
      const r = el.getBoundingClientRect();
      if (r.top < 55 || r.bottom > window.innerHeight - 20) {
        el.scrollIntoView({ block: "center", behavior: "smooth" });
        await demoWait(220, runId);
      }
    }
    await moveCursorDynamic(
      () => getRelCoords(el, xRatio, yRatio),
      durationMs,
      runId,
    );
  }

  async function demoTap(el, runId, moveMs = 380) {
    if (!el) return;
    await moveCursorToEl(el, moveMs, runId);
    demoCursor?.classList.add("is-pressing");
    await demoWait(115, runId);
    checkDemoAlive(runId);
    el.click();
    await demoWait(95, runId);
    demoCursor?.classList.remove("is-pressing");
  }

  async function demoSlide(sliderEl, targetVal, durationMs, runId) {
    if (!sliderEl) return;
    const startVal = Number(sliderEl.value);
    const thumbRatio = (v) => {
      const w = Math.max(40, sliderEl.getBoundingClientRect().width);
      const pad = 11 / w;
      return pad + (v / 100) * (1 - pad * 2);
    };
    await moveCursorToEl(sliderEl, 300, runId, thumbRatio(startVal), 0.5);
    demoCursor?.classList.add("is-pressing");
    await demoWait(90, runId);

    await moveCursorDynamic(
      () => getRelCoords(sliderEl, thumbRatio(targetVal), 0.5),
      durationMs,
      runId,
      (ease) => {
        const curVal = Math.round(startVal + (targetVal - startVal) * ease);
        if (Number(sliderEl.value) !== curVal) {
          sliderEl.value = String(curVal);
          sliderEl.dispatchEvent(new Event("input", { bubbles: true }));
        }
      },
    );
    sliderEl.value = String(targetVal);
    sliderEl.dispatchEvent(new Event("input", { bubbles: true }));
    await demoWait(90, runId);
    demoCursor?.classList.remove("is-pressing");
  }

  async function demoSolveDragDrop(runId) {
    const tokens = [...buildPanel.querySelectorAll(".dnd-token")];
    for (const tok of tokens) {
      const type = tok.dataset.type;
      const slot = buildPanel.querySelector(`.dnd-slot[data-accept="${type}"]`);
      if (!slot) continue;

      await moveCursorToEl(tok, 260, runId);
      demoCursor?.classList.add("is-pressing");
      await demoWait(90, runId);

      const startCoords = getRelCoords(tok);
      const ghost = document.createElement("div");
      ghost.className = "dnd-floating-ghost";
      ghost.style.position = "absolute";
      ghost.style.zIndex = "80";
      ghost.innerHTML = tok.innerHTML;
      ghost.style.left = `${startCoords.x}px`;
      ghost.style.top = `${startCoords.y}px`;
      embedShell.appendChild(ghost);
      demoState.activeGhost = ghost;

      await moveCursorDynamic(
        () => getRelCoords(slot),
        410,
        runId,
        (ease, nx, ny) => {
          ghost.style.left = `${nx}px`;
          ghost.style.top = `${ny}px`;
          if (ease > 0.55) slot.classList.add("drag-over");
        },
      );

      slot.classList.remove("drag-over");
      ghost.remove();
      demoState.activeGhost = null;
      slot.dispatchEvent(new Event("demo-drop"));
      demoCursor?.classList.remove("is-pressing");
      await demoWait(150, runId);
    }
  }

  function resetToStartForDemo() {
    clearInterval(state.reworkInterval);
    screenTutorial.classList.add("hidden");
    projectWindow.classList.add("hidden");
    interruptLayer.classList.add("hidden");
    screenRework.classList.add("hidden");
    screenResult.classList.add("hidden");
    macDock.classList.add("hidden");
    document.getElementById("menu-market").classList.add("hidden");
    document.getElementById("menu-day-wrap").classList.add("hidden");
    document.getElementById("menu-active-app").textContent = "Regulatory Desk";
    screenSelect.classList.remove("hidden");
    renderCarousel();
  }

  async function startAutoDemo(mode) {
    stopDemo();
    const runId = ++demoState.runId;
    resetToStartForDemo();
    setDemoRunningUI(true);

    const shellRect = embedShell.getBoundingClientRect();
    placeCursor(shellRect.width * 0.72, shellRect.height * 0.78);
    demoCursor?.classList.remove("hidden");

    try {
      await demoWait(260, runId);

      // 1. Setup Screen: Select CH + EU & Continue
      await demoTap(
        document.querySelector('.market-btn[data-market="eu"]'),
        runId,
        380,
      );
      await demoWait(240, runId);
      await demoTap(document.getElementById("btn-to-tutorial"), runId, 360);

      // 2. Briefing Screen: Open Studio
      await demoWait(480, runId);
      await demoTap(document.getElementById("btn-start-game"), runId, 360);

      // 3. Play All 5 Milestones + Incoming Regulatory Interrupts
      for (let step = 0; step < 5; step++) {
        await demoWait(340, runId);

        if (step === 0) {
          await demoSlide(document.getElementById("sl-a"), 67, 480, runId);
          await demoWait(120, runId);
          await demoSlide(document.getElementById("sl-b"), 34, 480, runId);
        } else if (step === 1) {
          await demoSolveDragDrop(runId);
        } else if (step === 2) {
          await demoSlide(document.getElementById("sl-p1"), 75, 460, runId);
          await demoWait(120, runId);
          await demoSlide(document.getElementById("sl-p2"), 39, 460, runId);
        } else if (step === 3) {
          await demoSolveDragDrop(runId);
        } else if (step === 4) {
          await demoSlide(document.getElementById("sl-1"), 80, 420, runId);
          await demoWait(100, runId);
          await demoSlide(document.getElementById("sl-2"), 26, 420, runId);
          await demoWait(100, runId);
          await demoSlide(document.getElementById("sl-3"), 72, 420, runId);
        }

        await waitForVisible(interruptLayer, runId);
        await demoWait(580, runId);

        if (mode === "proactive") {
          if (step === 0) {
            await demoTap(
              interruptLayer.querySelector('.choice-btn[data-act="good"]'),
              runId,
              440,
            );
          } else if (step === 1) {
            await demoTap(
              interruptLayer.querySelector(
                '.word-tile[data-word="clinical evidence"]',
              ),
              runId,
              380,
            );
            await demoWait(160, runId);
            await demoTap(
              interruptLayer.querySelector(
                '.word-tile[data-word="swissdamed ID"]',
              ),
              runId,
              360,
            );
            await demoWait(200, runId);
            await demoTap(document.getElementById("btn-send-mail"), runId, 340);
          } else if (step === 2) {
            await demoWait(250, runId);
            await demoTap(
              interruptLayer.querySelector('.choice-btn[data-path="eu_mdr"]'),
              runId,
              440,
            );
          } else if (step === 3) {
            await demoTap(
              interruptLayer.querySelector(
                '.word-tile[data-word="change control"]',
              ),
              runId,
              380,
            );
            await demoWait(160, runId);
            await demoTap(
              interruptLayer.querySelector(
                '.word-tile[data-word="update logs"]',
              ),
              runId,
              360,
            );
            await demoWait(200, runId);
            await demoTap(document.getElementById("btn-send-mail"), runId, 340);
          } else if (step === 4) {
            for (const goodLabel of VENTURES[state.ventureIdx].labGood) {
              await demoTap(
                interruptLayer.querySelector(
                  `.grid-cell[data-cell="${goodLabel}"]`,
                ),
                runId,
                280,
              );
              await demoWait(90, runId);
            }
            await demoWait(180, runId);
            await demoTap(
              document.getElementById("btn-submit-grid"),
              runId,
              340,
            );
          }
        } else {
          // REACTIVE RUSH: Fast-skip pop-ups + take blind FDA-CH shortcut on Step 2
          if (step === 0) {
            await demoTap(
              interruptLayer.querySelector('.choice-btn[data-act="skip"]'),
              runId,
              420,
            );
          } else if (step === 1) {
            await demoTap(document.getElementById("btn-skip-mail"), runId, 420);
          } else if (step === 2) {
            await demoWait(240, runId);
            await demoTap(
              interruptLayer.querySelector('.choice-btn[data-path="fda_ch"]'),
              runId,
              440,
            );
          } else if (step === 3) {
            await demoTap(document.getElementById("btn-skip-mail"), runId, 420);
          } else if (step === 4) {
            await demoTap(document.getElementById("btn-skip-grid"), runId, 420);
          }
        }
      }

      // 4. Reactive Rush hits the Windows-98 Backlog Wall before giving up
      if (mode === "reactive") {
        await waitForVisible(screenRework, runId);
        await demoWait(680, runId);
        const topModal = screenRework.querySelector(".w98-modal:last-child");
        const chk = topModal?.querySelector(".w98-chk");
        if (chk) await demoTap(chk, runId, 440);
        await demoWait(550, runId);
        const otherModal = screenRework.querySelector(".w98-modal:first-child");
        if (otherModal) await moveCursorToEl(otherModal, 460, runId);
        await demoWait(650, runId);
        await demoTap(document.getElementById("btn-give-up"), runId, 500);
      }

      // 5. Land on Result Summary & point at Info-Zoom CTA
      await waitForVisible(screenResult, runId);
      await moveCursorToEl(
        document.getElementById("btn-result-zoom"),
        480,
        runId,
      );
      await demoWait(450, runId);
      setDemoRunningUI(false);
    } catch (err) {
      if (demoState.runId === runId) {
        setDemoRunningUI(false);
      }
    }
  }

  renderCarousel();
})();
