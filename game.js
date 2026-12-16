(() => {
  "use strict";

  /* === VENTURE CATALOG === */
  const VENTURES = [
    {
      id: "fondue",
      tag: "CLASS IIa SaMD",
      name: "FondueDigest AI",
      desc: "Smartphone mic analyzes stomach acoustics to dose clinical cheese enzymes.",
      labTitle: "05 // AUDIO LAB",
      reworkForm:
        "Recalibrate clinical audio classifier & ISO 62304 software logs",
    },
    {
      id: "yodel",
      tag: "US-FDA IMPLANT",
      name: "YodelPulse 3000",
      desc: "US-FDA cleared cardiac pacemaker tuned to soothing Alpine frequencies.",
      labTitle: "05 // EMC TUNNEL LAB",
      reworkForm:
        "File Gotthard electromagnetic shield certificate & implant dossier",
    },
    {
      id: "sniffer",
      tag: "IVD DIAGNOSTIC",
      name: "PhD-BurnoutSniffer",
      desc: "USB breath sensor diagnosing clinical exhaustion from espresso molecules.",
      labTitle: "05 // SENSOR LAB",
      reworkForm:
        "Validate IVDR breath specificity & espresso cross-reactivity batch",
    },
  ];

  /* === 5 CONCRETE REGULATORY PORTALS === */
  const PORTAL_DEFS = [
    {
      id: 0,
      title: "01 // RISK CLASS",
      debtTag: "Unverified medical scope & missing QMS",
    },
    {
      id: 1,
      title: "02 // CLINICAL DATA",
      debtTag: "Missing validated clinical trial dataset",
    },
    {
      id: 2,
      title: "03 // FDA-SWISS RULE",
      debtTag: "Illegal unverified import & missing swissdamed ID",
    },
    {
      id: 3,
      title: "04 // AI UPDATES",
      debtTag: "Uncontrolled live model updates in patient care",
    },
    {
      id: 4,
      title: "05 // SWISS LAB TEST",
      debtTag: "Failed hardware stress & interference verification",
    },
  ];

  const LANE_ANGLES = [-0.72, 0, 0.72];

  /* === SOUND SYNTHESIZER (ZERO ASSETS) === */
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
    tone(freq, dur, type = "triangle", vol = 0.1, slideTo = null) {
      if (this.muted || !this.ctx) return;
      const now = this.ctx.currentTime;
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = type;
      osc.frequency.setValueAtTime(freq, now);
      if (slideTo)
        osc.frequency.exponentialRampToValueAtTime(slideTo, now + dur);
      gain.gain.setValueAtTime(vol, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + dur);
      osc.connect(gain);
      gain.connect(this.ctx.destination);
      osc.start(now);
      osc.stop(now + dur);
    }
    hitGood() {
      this.tone(520, 0.09, "triangle", 0.12, 780);
    }
    sectorClear() {
      this.tone(440, 0.1, "triangle", 0.12);
      setTimeout(() => this.tone(660, 0.12, "triangle", 0.12), 70);
      setTimeout(() => this.tone(880, 0.18, "triangle", 0.14), 140);
    }
    hitBad() {
      this.tone(150, 0.2, "sawtooth", 0.13, 85);
    }
    turbo() {
      this.tone(240, 0.32, "sawtooth", 0.11, 720);
    }
    hop() {
      this.tone(340, 0.11, "sine", 0.1, 620);
    }
  }

  const sfx = new SoundFX();

  /* === DOM REFERENCES === */
  const canvas = document.getElementById("tunnel-canvas");
  const ctx = canvas.getContext("2d");
  const hud = document.getElementById("hud");
  const hudVenture = document.getElementById("hud-venture");
  const pillCh = document.getElementById("pill-ch");
  const pillEu = document.getElementById("pill-eu");
  const progressFill = document.getElementById("progress-fill");
  const sectorBanner = document.getElementById("sector-banner");
  const sectorTitleEl = document.getElementById("sector-title");
  const sectorProgressEl = document.getElementById("sector-progress");
  const dossierSlots = document.querySelectorAll("#dossier-slots .slot");
  const hudDebt = document.getElementById("hud-debt");
  const hudTurbo = document.getElementById("hud-turbo");
  const btnTurboHud = document.getElementById("btn-turbo-hud");
  const btnMute = document.getElementById("btn-mute");
  const flashStamp = document.getElementById("flash-stamp");
  const touchControls = document.getElementById("touch-controls");

  const screenSelect = document.getElementById("screen-select");
  const screenTutorial = document.getElementById("screen-tutorial");
  const screenRework = document.getElementById("screen-rework");
  const screenResult = document.getElementById("screen-result");

  /* === DEVICE DETECTION === */
  const isTouchDevice = () =>
    "ontouchstart" in window ||
    navigator.maxTouchPoints > 0 ||
    window.innerWidth <= 800;

  /* === GAME STATE === */
  const ROUTE_LENGTH = 7600;
  const PORTAL_ZS = [1250, 2650, 4100, 5550, 6950];

  const state = {
    ventureIdx: 0,
    targetMarket: "ch", // 'ch' or 'eu'
    phase: "MENU", // 'MENU' | 'CRUISE' | 'SECTOR' | 'REWORK' | 'RESULT'
    blueprint: false,
    routeZ: 0,
    baseSpeed: 430,
    speed: 430,
    turboCount: 0,
    turboTimer: 0,
    dossiers: 0,
    debt: 0,
    debtReasons: [],
    euOpen: true,
    fdaShortcutTaken: false,
    runwayCHF: 480000,
    shake: 0,
    player: {
      angle: 0,
      velAngle: 0,
      hop: 0,
      hopVel: 0,
      pulseTimer: 0,
    },
    keys: { left: false, right: false },
    portals: [],
    debtBlocks: [],
    turboPickups: [],
    sector: null,
    reworkTimer: null,
  };

  /* === RESIZE CANVAS === */
  function resize() {
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.floor(window.innerWidth * dpr);
    canvas.height = Math.floor(window.innerHeight * dpr);
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  }
  window.addEventListener("resize", resize);
  resize();

  /* === SCREEN 1: VENTURE CAROUSEL & MARKET === */
  function renderVentureCarousel() {
    const v = VENTURES[state.ventureIdx];
    document.getElementById("venture-tag").textContent = v.tag;
    document.getElementById("venture-name").textContent = v.name;
    document.getElementById("venture-desc").textContent = v.desc;
    document.querySelectorAll("#venture-dots .dot").forEach((d, idx) => {
      d.classList.toggle("active", idx === state.ventureIdx);
    });
  }

  document.getElementById("prev-venture").addEventListener("click", () => {
    state.ventureIdx =
      (state.ventureIdx + VENTURES.length - 1) % VENTURES.length;
    renderVentureCarousel();
  });

  document.getElementById("next-venture").addEventListener("click", () => {
    state.ventureIdx = (state.ventureIdx + 1) % VENTURES.length;
    renderVentureCarousel();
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

  /* === SCREEN 2: SINGLE-DEVICE ADAPTIVE TUTORIAL === */
  function populateAdaptiveTutorial() {
    const mobile = isTouchDevice();
    const label = document.getElementById("tutorial-device-label");
    const box = document.getElementById("tutorial-controls-box");

    if (mobile) {
      label.textContent = "TOUCH CONTROLS";
      box.innerHTML = `
        <div class="ctrl-row">
          <span class="key-cap">← / → PADS</span>
          <span class="ctrl-desc">Steer across floor & curved walls</span>
        </div>
        <div class="ctrl-row">
          <span class="key-cap">PULSE / TURBO</span>
          <span class="ctrl-desc">Jump hurdles, lock rings, or fire Turbo</span>
        </div>
      `;
    } else {
      label.textContent = "KEYBOARD CONTROLS";
      box.innerHTML = `
        <div class="ctrl-row">
          <span class="key-cap">A / D or ← / →</span>
          <span class="ctrl-desc">Steer across floor & curved walls</span>
        </div>
        <div class="ctrl-row">
          <span class="key-cap">SPACE</span>
          <span class="ctrl-desc">Jump hurdles, lock rings, or fire Turbo</span>
        </div>
      `;
    }
  }

  document.getElementById("btn-to-tutorial").addEventListener("click", () => {
    sfx.init();
    populateAdaptiveTutorial();
    screenSelect.classList.add("hidden");
    screenTutorial.classList.remove("hidden");
  });

  document.getElementById("btn-back-select").addEventListener("click", () => {
    screenTutorial.classList.add("hidden");
    screenSelect.classList.remove("hidden");
  });

  document.getElementById("btn-start-run").addEventListener("click", () => {
    sfx.init();
    startRun();
  });

  document.getElementById("btn-play-again").addEventListener("click", () => {
    screenResult.classList.add("hidden");
    screenSelect.classList.remove("hidden");
    state.phase = "MENU";
    state.blueprint = false;
  });

  btnMute.addEventListener("click", () => {
    sfx.muted = !sfx.muted;
    btnMute.classList.toggle("muted", sfx.muted);
    btnMute.textContent = sfx.muted ? "OFF" : "SND";
  });

  /* === INPUT HANDLING === */
  window.addEventListener("keydown", (e) => {
    if (e.code === "ArrowLeft" || e.code === "KeyA") state.keys.left = true;
    if (e.code === "ArrowRight" || e.code === "KeyD") state.keys.right = true;
    if (e.code === "Space") {
      if (state.phase === "CRUISE" || state.phase === "SECTOR") {
        e.preventDefault();
        triggerAction();
      }
    }
  });

  window.addEventListener("keyup", (e) => {
    if (e.code === "ArrowLeft" || e.code === "KeyA") state.keys.left = false;
    if (e.code === "ArrowRight" || e.code === "KeyD") state.keys.right = false;
  });

  function bindHold(el, keyName) {
    const down = (e) => {
      e.preventDefault();
      state.keys[keyName] = true;
    };
    const up = (e) => {
      e.preventDefault();
      state.keys[keyName] = false;
    };
    el.addEventListener("touchstart", down, { passive: false });
    el.addEventListener("touchend", up, { passive: false });
    el.addEventListener("touchcancel", up, { passive: false });
    el.addEventListener("mousedown", down);
    el.addEventListener("mouseup", up);
    el.addEventListener("mouseleave", up);
  }

  bindHold(document.getElementById("touch-left"), "left");
  bindHold(document.getElementById("touch-right"), "right");

  document.getElementById("touch-action").addEventListener(
    "touchstart",
    (e) => {
      e.preventDefault();
      triggerAction();
    },
    { passive: false },
  );
  document.getElementById("touch-action").addEventListener("mousedown", (e) => {
    e.preventDefault();
    triggerAction();
  });

  btnTurboHud.addEventListener("click", () => {
    if (state.phase === "CRUISE") fireTurbo();
  });

  /* === FLASH STAMP HELPER === */
  let stampTimeout = null;
  function showStamp(text, tone = "good") {
    flashStamp.textContent = text;
    flashStamp.className = `flash-stamp ${tone === "good" ? "stamp-good" : "stamp-bad"}`;
    flashStamp.classList.remove("hidden");
    clearTimeout(stampTimeout);
    stampTimeout = setTimeout(() => {
      flashStamp.classList.add("hidden");
    }, 850);
  }

  /* === START RUN === */
  function startRun() {
    const venture = VENTURES[state.ventureIdx];
    screenTutorial.classList.add("hidden");
    screenResult.classList.add("hidden");
    screenRework.classList.add("hidden");
    hud.classList.remove("hidden");
    hud.classList.remove("blueprint-hud");
    sectorBanner.classList.add("hidden");

    if (isTouchDevice()) {
      touchControls.classList.remove("hidden");
    } else {
      touchControls.classList.add("hidden");
    }

    state.phase = "CRUISE";
    state.blueprint = false;
    state.routeZ = 0;
    state.baseSpeed = 430;
    state.speed = 430;
    state.turboCount = 0;
    state.turboTimer = 0;
    state.dossiers = 0;
    state.debt = 0;
    state.debtReasons = [];
    state.euOpen = true;
    state.fdaShortcutTaken = false;
    state.runwayCHF = 480000;
    state.shake = 0;
    state.player.angle = 0;
    state.player.velAngle = 0;
    state.player.hop = 0;
    state.player.hopVel = 0;
    state.player.pulseTimer = 0;
    state.sector = null;

    state.portals = PORTAL_ZS.map((z, idx) => ({
      index: idx,
      z,
      title: idx === 4 ? venture.labTitle : PORTAL_DEFS[idx].title,
      debtTag: idx === 4 ? venture.reworkForm : PORTAL_DEFS[idx].debtTag,
      resolved: false,
    }));

    state.debtBlocks = [];
    state.turboPickups = [
      { z: 1950, angle: -0.75, taken: false },
      { z: 4820, angle: 0.75, taken: false },
    ];

    hudVenture.textContent = venture.name.toUpperCase();
    syncHud();
  }

  function syncHud() {
    pillCh.textContent = "CH OPEN";
    pillCh.className = "mpill open";
    if (state.euOpen) {
      pillEu.textContent = "EU OPEN";
      pillEu.className = "mpill open";
    } else {
      pillEu.textContent = "EU LOCKED";
      pillEu.className = "mpill locked";
    }

    dossierSlots.forEach((s, i) =>
      s.classList.toggle("filled", i < state.dossiers),
    );
    hudDebt.textContent = String(state.debt);
    hudDebt.classList.toggle("danger", state.debt > 0);
    hudTurbo.textContent = String(state.turboCount);
    btnTurboHud.classList.toggle(
      "ready",
      state.turboCount > 0 && state.phase === "CRUISE",
    );
    progressFill.style.width = `${Math.min(100, (state.routeZ / ROUTE_LENGTH) * 100).toFixed(1)}%`;
  }

  /* === ACTION BUTTON: TURBO IN CRUISE, HOP + LOCK IN SECTOR === */
  function fireTurbo() {
    if (state.turboCount <= 0 || state.turboTimer > 0) return;
    state.turboCount -= 1;
    state.turboTimer = 2.2;
    sfx.turbo();
    showStamp("TURBO BOOST", "good");
    syncHud();
  }

  function triggerAction() {
    if (state.phase === "CRUISE") {
      if (state.turboCount > 0 && state.turboTimer <= 0) {
        fireTurbo();
      } else if (state.player.hop <= 0.01) {
        state.player.hopVel = 3.9;
        sfx.hop();
      }
      return;
    }

    if (state.phase === "SECTOR" && state.sector) {
      state.player.pulseTimer = 0.24;
      if (state.player.hop <= 0.02) {
        state.player.hopVel = 4.2;
        sfx.hop();
      }
      // Sector 3 (index 3): Precision Ring Lock check
      if (state.sector.id === 3) {
        let lockedAny = false;
        for (const ring of state.sector.rings) {
          if (!ring.done && ring.z > -45 && ring.z < 145) {
            if (Math.abs(state.player.angle - ring.angle) < 0.34) {
              ring.done = true;
              ring.success = true;
              state.sector.hits += 1;
              lockedAny = true;
              sfx.hitGood();
              updateSectorBanner();
              break;
            }
          }
        }
        if (!lockedAny) {
          state.shake = 0.12;
        }
      }
    }
  }

  /* === SPAWN DEBT BLOCKS IN CRUISE TUNNEL === */
  function spawnDebtClutter(afterZ, count) {
    for (let i = 0; i < count; i++) {
      const z = afterZ + 220 + i * 210 + Math.random() * 80;
      if (z < ROUTE_LENGTH - 220) {
        const lane = LANE_ANGLES[Math.floor(Math.random() * 3)];
        state.debtBlocks.push({ z, angle: lane, hit: false });
      }
    }
  }

  function addDebt(amount, reason, currentZ) {
    state.debt += amount;
    if (reason && !state.debtReasons.includes(reason)) {
      state.debtReasons.push(reason);
    }
    spawnDebtClutter(currentZ, amount * 2);
    syncHud();
  }

  /* === BUILD IN-TUNNEL SECTORS (NO POPUPS!) === */
  function enterSector(portal) {
    state.phase = "SECTOR";
    state.blueprint = true;
    state.turboTimer = 0;
    hud.classList.add("blueprint-hud");
    sectorBanner.classList.remove("hidden");
    sfx.hitGood();

    const id = portal.index;
    const sec = {
      id,
      title: portal.title,
      debtTag: portal.debtTag,
      speed: 485,
      hits: 0,
      goal: 4,
      strikes: 0,
      maxStrikes: 2,
      timer: 0,
      endZ: 2100,
      dist: 0,
    };

    if (id === 0) {
      // 01 // RISK CLASS: 5 rapid 3-lane barrier waves (pick valid regulatory pillar)
      sec.goal = 4;
      sec.maxStrikes = 2;
      const waves = [
        {
          validLane: 0,
          good: "CLINICAL SCOPE",
          bad: ["MIRACLE AD", "NO LIMITS"],
        },
        {
          validLane: 2,
          good: "CLASS IIa FILE",
          bad: ["SKIP AUDIT", "ZERO DOCS"],
        },
        {
          validLane: 1,
          good: "ISO 13485 QMS",
          bad: ["TEST IN PROD", "AD-HOC FIX"],
        },
        { validLane: 0, good: "RISK MATRIX", bad: ["BLIND LAUNCH", "NO LOGS"] },
        {
          validLane: 2,
          good: "TRACEABILITY",
          bad: ["BLACKBOX AI", "WIPE DATA"],
        },
      ];
      sec.waves = waves.map((w, idx) => ({
        z: 520 + idx * 380,
        resolved: false,
        panels: [0, 1, 2].map((laneIdx) => {
          const isGood = laneIdx === w.validLane;
          const badLabel =
            laneIdx < w.validLane ? w.bad[0] : w.bad[w.bad.length - 1];
          return {
            angle: LANE_ANGLES[laneIdx],
            good: isGood,
            label: isGood ? w.good : badLabel,
          };
        }),
      }));
      sec.endZ = 520 + waves.length * 380 + 180;
    } else if (id === 1) {
      // 02 // CLINICAL DATA: Stay inside moving Cobalt Data Ribbon + Jump 4 Bad Sample hurdles
      sec.speed = 470;
      sec.charge = 0;
      sec.goal = 100;
      sec.duration = 7.8;
      sec.streamAngle = 0;
      sec.hurdles = [
        { z: 760, hit: false },
        { z: 1450, hit: false },
        { z: 2180, hit: false },
        { z: 2900, hit: false },
      ];
      sec.endZ = 3550;
    } else if (id === 2) {
      // 03 // FDA-SWISS RULE: Wave 0 Fork (FDA->CH vs EU-MDR+CH), followed by 4 compliance waves
      sec.goal = 3;
      sec.maxStrikes = 2;
      sec.speed = 490;
      sec.branch = null; // 'fda_ch' or 'eu_mdr'
      sec.forkZ = 540;
      sec.forkResolved = false;
      sec.waves = [];
      sec.endZ = 2500;
    } else if (id === 3) {
      // 04 // AI UPDATES: 5 Precision Checksum Rings (align lane + press SPACE in lock window)
      sec.goal = 4;
      sec.maxStrikes = 2;
      sec.speed = 485;
      const ringLanes = [1, 0, 2, 0, 1];
      sec.rings = ringLanes.map((lIdx, idx) => ({
        z: 560 + idx * 410,
        angle: LANE_ANGLES[lIdx],
        done: false,
        success: false,
      }));
      sec.endZ = 560 + ringLanes.length * 410 + 180;
    } else if (id === 4) {
      // 05 // SWISS LAB TEST: 6 sweeping red interference arcs + 3 Cobalt Pass Nodes
      sec.goal = 3;
      sec.maxStrikes = 2;
      sec.speed = 510;
      sec.rotWalls = [0, 1, 2, 3, 4, 5].map((idx) => ({
        z: 520 + idx * 330,
        basePhase: idx * 1.15,
        speed: (idx % 2 === 0 ? 1 : -1) * 1.85,
        resolved: false,
      }));
      sec.nodes = [
        { z: 685, angle: -0.72, taken: false },
        { z: 1345, angle: 0.72, taken: false },
        { z: 2005, angle: 0, taken: false },
      ];
      sec.endZ = 2480;
    }

    state.sector = sec;
    updateSectorBanner();
  }

  function buildFophBranchWaves(branch) {
    const raw =
      branch === "fda_ch"
        ? [
            {
              validLane: 0,
              good: "PRIVATE BODY",
              bad: ["FREE PASS", "NO REVIEW"],
            },
            {
              validLane: 1,
              good: "SWISSDAMED",
              bad: ["SKIP DB", "US DB ONLY"],
            },
            {
              validLane: 2,
              good: "SWISS MARK",
              bad: ["CE STICKER", "US LABEL"],
            },
            {
              validLane: 0,
              good: "CH ONLY",
              bad: ["EU EXPORT", "BERLIN SALE"],
            },
          ]
        : [
            {
              validLane: 2,
              good: "NOTIFIED BODY",
              bad: ["SELF CERT", "NO AUDIT"],
            },
            {
              validLane: 1,
              good: "CLINICAL EVAL",
              bad: ["BLOG POST", "SKIP TRIAL"],
            },
            {
              validLane: 0,
              good: "CE + CH-REP",
              bad: ["FDA STICKER", "NO CH-REP"],
            },
            {
              validLane: 2,
              good: "SWISSDAMED",
              bad: ["SKIP DB", "HIDDEN FILE"],
            },
          ];

    return raw.map((w, idx) => ({
      z: 420 + idx * 380,
      resolved: false,
      panels: [0, 1, 2].map((laneIdx) => {
        const isGood = laneIdx === w.validLane;
        const badLabel =
          laneIdx < w.validLane ? w.bad[0] : w.bad[w.bad.length - 1];
        return {
          angle: LANE_ANGLES[laneIdx],
          good: isGood,
          label: isGood ? w.good : badLabel,
        };
      }),
    }));
  }

  function updateSectorBanner() {
    const sec = state.sector;
    if (!sec) return;
    sectorTitleEl.textContent = sec.title;
    if (sec.id === 1) {
      sectorProgressEl.textContent = `${Math.min(100, Math.floor(sec.charge))}%`;
    } else {
      sectorProgressEl.textContent = `${sec.hits} / ${sec.goal}`;
    }
  }

  function finishSector(passed) {
    const sec = state.sector;
    state.phase = "CRUISE";
    state.blueprint = false;
    state.sector = null;
    hud.classList.remove("blueprint-hud");
    sectorBanner.classList.add("hidden");

    if (passed) {
      state.dossiers += 1;
      state.turboCount += 1;
      state.baseSpeed += 42;
      sfx.sectorClear();
      showStamp("SECTOR CLEAR +TURBO", "good");
    } else {
      addDebt(1, sec.debtTag, state.routeZ);
      state.shake = 0.35;
      sfx.hitBad();
      showStamp("INCOMPLETE +1 DEBT", "bad");
    }
    syncHud();
  }

  /* === MAIN UPDATE LOOP === */
  let lastTime = performance.now();

  function update(dt) {
    if (state.shake > 0) state.shake = Math.max(0, state.shake - dt);
    if (state.player.pulseTimer > 0)
      state.player.pulseTimer = Math.max(0, state.player.pulseTimer - dt);

    if (state.phase !== "CRUISE" && state.phase !== "SECTOR") return;

    // Responsive direct steering across cylinder [-0.96, +0.96]
    const steerInput = (state.keys.right ? 1 : 0) - (state.keys.left ? 1 : 0);
    const steerSpeed = state.phase === "SECTOR" ? 2.75 : 2.55;
    if (steerInput !== 0) {
      state.player.velAngle = steerInput * steerSpeed;
    } else {
      state.player.velAngle *= Math.pow(0.001, dt);
    }

    // Subtle uncalibrated drift when high debt accumulates in cruise
    if (state.phase === "CRUISE" && state.debt >= 2) {
      state.player.angle +=
        Math.sin(performance.now() * 0.004) * 0.003 * state.debt;
    }

    state.player.angle = Math.max(
      -0.96,
      Math.min(0.96, state.player.angle + state.player.velAngle * dt),
    );

    // Hop physics
    if (state.player.hop > 0 || state.player.hopVel !== 0) {
      state.player.hop += state.player.hopVel * dt;
      state.player.hopVel -= 13.5 * dt;
      if (state.player.hop <= 0) {
        state.player.hop = 0;
        state.player.hopVel = 0;
      }
    }

    if (state.phase === "CRUISE") {
      updateCruise(dt);
    } else if (state.phase === "SECTOR") {
      updateSector(dt);
    }
  }

  function updateCruise(dt) {
    if (state.turboTimer > 0) {
      state.turboTimer = Math.max(0, state.turboTimer - dt);
    }
    const targetSpeed = state.baseSpeed + (state.turboTimer > 0 ? 390 : 0);
    state.speed += (targetSpeed - state.speed) * Math.min(1, dt * 8);
    state.routeZ += state.speed * dt;

    // Turbo cell pickups
    for (const cell of state.turboPickups) {
      if (
        !cell.taken &&
        cell.z <= state.routeZ + 32 &&
        cell.z >= state.routeZ - 36
      ) {
        if (Math.abs(state.player.angle - cell.angle) < 0.28) {
          cell.taken = true;
          state.turboCount += 1;
          sfx.hitGood();
          showStamp("+1 TURBO CELL", "good");
          syncHud();
        }
      }
    }

    // Debt clutter blocks
    for (const b of state.debtBlocks) {
      if (!b.hit && b.z <= state.routeZ + 28 && b.z >= state.routeZ - 28) {
        if (
          state.turboTimer <= 0 &&
          state.player.hop < 0.22 &&
          Math.abs(state.player.angle - b.angle) < 0.26
        ) {
          b.hit = true;
          state.speed = Math.max(220, state.speed - 180);
          state.runwayCHF = Math.max(40000, state.runwayCHF - 25000);
          state.shake = 0.28;
          sfx.hitBad();
          showStamp("AUDIT FRICTION", "bad");
        }
      }
    }

    // Regulation Portals
    for (const p of state.portals) {
      if (!p.resolved && p.z <= state.routeZ + 26) {
        p.resolved = true;
        // Center floor engages portal; curved left/right walls skip it
        if (Math.abs(state.player.angle) <= 0.45) {
          enterSector(p);
          return;
        } else {
          addDebt(1, p.debtTag, state.routeZ);
          sfx.hitBad();
          showStamp("SKIPPED +1 DEBT", "bad");
        }
      }
    }

    syncHud();

    if (state.routeZ >= ROUTE_LENGTH) {
      concludeFlight();
    }
  }

  function updateSector(dt) {
    const sec = state.sector;
    if (!sec) return;

    const dz = sec.speed * dt;
    sec.dist += dz;
    sec.timer += dt;

    if (sec.id === 0) {
      for (const w of sec.waves) {
        w.z -= dz;
        if (!w.resolved && w.z <= 24) {
          w.resolved = true;
          const hitPanel = w.panels.reduce((best, cur) =>
            Math.abs(cur.angle - state.player.angle) <
            Math.abs(best.angle - state.player.angle)
              ? cur
              : best,
          );
          if (hitPanel.good) {
            sec.hits += 1;
            sfx.hitGood();
          } else {
            sec.strikes += 1;
            state.shake = 0.25;
            sfx.hitBad();
          }
          updateSectorBanner();
          if (sec.strikes >= sec.maxStrikes) {
            finishSector(false);
            return;
          }
        }
      }
      if (sec.dist >= sec.endZ) {
        finishSector(sec.hits >= sec.goal);
      }
    } else if (sec.id === 1) {
      // Weaving Data Ribbon + Noise Hurdles
      sec.streamAngle = Math.sin(sec.timer * 1.55) * 0.72;
      const aligned = Math.abs(state.player.angle - sec.streamAngle) < 0.3;
      if (aligned) {
        sec.charge = Math.min(100, sec.charge + 22.5 * dt);
      }
      for (const h of sec.hurdles) {
        h.z -= dz;
        if (!h.hit && h.z <= 24 && h.z >= -24) {
          if (
            Math.abs(state.player.angle - sec.streamAngle) < 0.34 &&
            state.player.hop < 0.22
          ) {
            h.hit = true;
            sec.charge = Math.max(0, sec.charge - 22);
            state.shake = 0.25;
            sfx.hitBad();
          } else if (h.z < -10) {
            h.hit = true;
            sfx.hitGood();
          }
        }
      }
      updateSectorBanner();
      if (sec.charge >= 100) {
        finishSector(true);
      } else if (sec.dist >= sec.endZ) {
        finishSector(false);
      }
    } else if (sec.id === 2) {
      // FOPH FDA-Swiss Fork
      if (!sec.forkResolved) {
        sec.forkZ -= dz;
        if (sec.forkZ <= 24) {
          sec.forkResolved = true;
          if (state.player.angle < 0) {
            sec.branch = "fda_ch";
            state.fdaShortcutTaken = true;
            state.euOpen = false;
            syncHud();
            showStamp("FDA-CH // EU LOCKED", "bad");
          } else {
            sec.branch = "eu_mdr";
            sec.speed = 535;
            showStamp("EU-MDR + CH PATH", "good");
          }
          sec.waves = buildFophBranchWaves(sec.branch);
          sec.dist = 0;
          sec.endZ = 420 + sec.waves.length * 380 + 180;
          sfx.hitGood();
        }
      } else {
        for (const w of sec.waves) {
          w.z -= dz;
          if (!w.resolved && w.z <= 24) {
            w.resolved = true;
            const hitPanel = w.panels.reduce((best, cur) =>
              Math.abs(cur.angle - state.player.angle) <
              Math.abs(best.angle - state.player.angle)
                ? cur
                : best,
            );
            if (hitPanel.good) {
              sec.hits += 1;
              sfx.hitGood();
            } else {
              sec.strikes += 1;
              state.shake = 0.25;
              sfx.hitBad();
            }
            updateSectorBanner();
            if (sec.strikes >= sec.maxStrikes) {
              finishSector(false);
              return;
            }
          }
        }
        if (sec.dist >= sec.endZ) {
          finishSector(sec.hits >= sec.goal);
        }
      }
    } else if (sec.id === 3) {
      // AI Updates: Precision Lock Rings
      for (const r of sec.rings) {
        r.z -= dz;
        if (!r.done && r.z < -48) {
          r.done = true;
          r.success = false;
          sec.strikes += 1;
          state.shake = 0.2;
          sfx.hitBad();
          if (sec.strikes >= sec.maxStrikes) {
            finishSector(false);
            return;
          }
        }
      }
      if (sec.dist >= sec.endZ) {
        finishSector(sec.hits >= sec.goal);
      }
    } else if (sec.id === 4) {
      // Swiss Lab Test: Rotating Interference Arcs + Pass Nodes
      for (const n of sec.nodes) {
        n.z -= dz;
        if (!n.taken && n.z <= 28 && n.z >= -28) {
          if (Math.abs(state.player.angle - n.angle) < 0.3) {
            n.taken = true;
            sec.hits += 1;
            sfx.hitGood();
            updateSectorBanner();
          }
        }
      }
      for (const wall of sec.rotWalls) {
        wall.z -= dz;
        const dangerAngle =
          Math.sin(sec.timer * wall.speed + wall.basePhase) * 0.72;
        wall.currentAngle = dangerAngle;
        if (!wall.resolved && wall.z <= 22 && wall.z >= -20) {
          wall.resolved = true;
          if (
            Math.abs(state.player.angle - dangerAngle) < 0.34 &&
            state.player.hop < 0.25
          ) {
            sec.strikes += 1;
            state.shake = 0.28;
            sfx.hitBad();
            if (sec.strikes >= sec.maxStrikes) {
              finishSector(false);
              return;
            }
          } else {
            // Surviving the final two walls awards last point if 2 nodes collected
            if (
              sec === state.sector &&
              wall === sec.rotWalls[sec.rotWalls.length - 1] &&
              sec.hits >= 2
            ) {
              sec.hits = 3;
              updateSectorBanner();
            }
          }
        }
      }
      if (sec.dist >= sec.endZ) {
        finishSector(sec.hits >= 2 && sec.strikes < sec.maxStrikes);
      }
    }
  }

  /* === 3D CYLINDRICAL TUNNEL PROJECTION === */
  function projectCylinder(zRel, angle, w, h, baseR) {
    const fov = state.turboTimer > 0 ? 275 : 330;
    const zClamped = Math.max(12, zRel);
    const scale = fov / (fov + zClamped);
    const r = baseR * scale;
    const cx = w * 0.5;
    const cy = h * 0.47;
    // angle 0 = bottom floor (Math.PI / 2 in screen circle)
    const theta = Math.PI * 0.5 - angle;
    return {
      x: cx + Math.cos(theta) * r,
      y: cy + Math.sin(theta) * r,
      scale,
      r,
    };
  }

  function render() {
    const w = window.innerWidth;
    const h = window.innerHeight;
    const baseR = Math.min(w, h) * 0.44;
    const bp = state.blueprint;

    ctx.save();
    if (state.shake > 0) {
      const mag = state.shake * 18;
      ctx.translate((Math.random() - 0.5) * mag, (Math.random() - 0.5) * mag);
    }

    // Background (Stealth Dark vs High-Contrast Swiss Blueprint Paper)
    ctx.fillStyle = bp ? "#f2f2ec" : "#0a0b0d";
    ctx.fillRect(-20, -20, w + 40, h + 40);

    const scrollZ =
      state.phase === "SECTOR" && state.sector
        ? state.sector.dist
        : state.routeZ;
    const ringSpacing = 130;
    const offset = scrollZ % ringSpacing;

    // Cylindrical Depth Rings
    for (let z = 1430 - offset; z >= 20; z -= ringSpacing) {
      const fov = state.turboTimer > 0 ? 275 : 330;
      const scale = fov / (fov + z);
      const r = baseR * scale;
      ctx.beginPath();
      ctx.arc(w * 0.5, h * 0.47, r, 0, Math.PI * 2);
      ctx.strokeStyle = bp
        ? `rgba(15, 17, 21, ${Math.min(0.45, scale * 0.65)})`
        : `rgba(255, 255, 255, ${Math.min(0.24, scale * 0.35)})`;
      ctx.lineWidth = bp ? 1.3 : 1;
      ctx.stroke();
    }

    // Longitudinal Cylinder Spokes + 3 Active Guide Rails
    const spokeAngles = [
      -2.5,
      -1.8,
      -1.12,
      -0.72,
      -0.38,
      0,
      0.38,
      0.72,
      1.12,
      1.8,
      2.5,
      Math.PI,
    ];
    for (const a of spokeAngles) {
      const pNear = projectCylinder(16, a, w, h, baseR);
      const pFar = projectCylinder(1430, a, w, h, baseR);
      const isTrack = a === 0 || Math.abs(a) === 0.72;
      ctx.beginPath();
      ctx.moveTo(pNear.x, pNear.y);
      ctx.lineTo(pFar.x, pFar.y);
      if (isTrack) {
        ctx.strokeStyle = bp
          ? "rgba(0, 82, 255, 0.45)"
          : "rgba(255, 255, 255, 0.28)";
        ctx.lineWidth = 1.6;
      } else {
        ctx.strokeStyle = bp
          ? "rgba(15, 17, 21, 0.14)"
          : "rgba(255, 255, 255, 0.08)";
        ctx.lineWidth = 1;
      }
      ctx.stroke();
    }

    // Center Axis Crosshair (Swiss CAD precision marker)
    ctx.strokeStyle = bp
      ? "rgba(15, 17, 21, 0.3)"
      : "rgba(255, 255, 255, 0.16)";
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(w * 0.5 - 10, h * 0.47);
    ctx.lineTo(w * 0.5 + 10, h * 0.47);
    ctx.moveTo(w * 0.5, h * 0.47 - 10);
    ctx.lineTo(w * 0.5, h * 0.47 + 10);
    ctx.stroke();

    if (state.phase === "CRUISE") {
      renderCruiseObjects(w, h, baseR);
    } else if (state.phase === "SECTOR" && state.sector) {
      renderSectorObjects(w, h, baseR);
    }

    if (state.phase === "CRUISE" || state.phase === "SECTOR") {
      renderCraft(w, h, baseR);
    }

    ctx.restore();
  }

  /* === RENDER CRUISE OBJECTS (BACK TO FRONT) === */
  function renderCruiseObjects(w, h, baseR) {
    const items = [];

    for (const p of state.portals) {
      const zRel = p.z - state.routeZ;
      if (!p.resolved && zRel > 10 && zRel < 1420) {
        items.push({ type: "portal", zRel, obj: p });
      }
    }
    for (const b of state.debtBlocks) {
      const zRel = b.z - state.routeZ;
      if (!b.hit && zRel > 10 && zRel < 1300) {
        items.push({ type: "debt", zRel, obj: b });
      }
    }
    for (const c of state.turboPickups) {
      const zRel = c.z - state.routeZ;
      if (!c.taken && zRel > 10 && zRel < 1300) {
        items.push({ type: "turbo", zRel, obj: c });
      }
    }

    const finishRel = ROUTE_LENGTH - state.routeZ;
    if (finishRel > 10 && finishRel < 1400) {
      items.push({ type: "finish", zRel: finishRel });
    }

    items.sort((a, b) => b.zRel - a.zRel);

    for (const it of items) {
      if (it.type === "portal") {
        drawPortalArch(it.zRel, it.obj, w, h, baseR);
      } else if (it.type === "debt") {
        drawPanelOnWall(
          it.zRel,
          it.obj.angle,
          0.24,
          "#e62419",
          "#ffffff",
          "DEBT",
          w,
          h,
          baseR,
        );
      } else if (it.type === "turbo") {
        drawDiamondPickup(
          it.zRel,
          it.obj.angle,
          "#0052ff",
          "TURBO",
          w,
          h,
          baseR,
        );
      } else if (it.type === "finish") {
        const p = projectCylinder(it.zRel, 0, w, h, baseR);
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = Math.max(2, 5 * p.scale);
        ctx.beginPath();
        ctx.arc(w * 0.5, h * 0.47, p.r, 0, Math.PI * 2);
        ctx.stroke();
      }
    }
  }

  function drawPortalArch(zRel, portal, w, h, baseR) {
    const pL = projectCylinder(zRel, -0.43, w, h, baseR);
    const pC = projectCylinder(zRel, 0, w, h, baseR);
    const pR = projectCylinder(zRel, 0.43, w, h, baseR);
    const archH = 125 * pC.scale;

    // Bright Swiss White / Cobalt Portal Frame on Center Floor
    ctx.fillStyle = "rgba(0, 82, 255, 0.22)";
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, 4.5 * pC.scale);

    ctx.beginPath();
    ctx.moveTo(pL.x, pL.y);
    ctx.lineTo(pL.x, pL.y - archH);
    ctx.lineTo(pR.x, pR.y - archH);
    ctx.lineTo(pR.x, pR.y);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // High-contrast Title Header directly on the Portal
    const bannerH = Math.max(16, 34 * pC.scale);
    const bannerW = Math.max(84, (pR.x - pL.x) * 1.18);
    const bx = pC.x - bannerW * 0.5;
    const by = pL.y - archH - bannerH * 0.85;

    ctx.fillStyle = "#ffffff";
    ctx.fillRect(bx, by, bannerW, bannerH);
    ctx.strokeStyle = "#0f1115";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(bx, by, bannerW, bannerH);

    ctx.fillStyle = "#0f1115";
    ctx.font = `800 ${Math.max(10, Math.round(16 * pC.scale))}px Inter, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(portal.title, pC.x, by + bannerH * 0.52);

    // Subtle side wall hint ONLY on Portal 1
    if (portal.index === 0 && zRel < 980) {
      const wL = projectCylinder(zRel, -0.78, w, h, baseR);
      const wR = projectCylinder(zRel, 0.78, w, h, baseR);
      ctx.fillStyle = "rgba(255, 255, 255, 0.65)";
      ctx.font = `700 ${Math.max(9, Math.round(12 * pC.scale))}px "JetBrains Mono", monospace`;
      ctx.fillText("SKIP", wL.x, wL.y - 16 * pC.scale);
      ctx.fillText("SKIP", wR.x, wR.y - 16 * pC.scale);
    }
  }

  /* === RENDER IN-TUNNEL BLUEPRINT SECTOR OBJECTS === */
  function renderSectorObjects(w, h, baseR) {
    const sec = state.sector;

    if (sec.id === 0 || (sec.id === 2 && sec.forkResolved)) {
      const sorted = [...sec.waves]
        .filter((wv) => !wv.resolved && wv.z > 10 && wv.z < 1350)
        .sort((a, b) => b.z - a.z);
      for (const wv of sorted) {
        for (const pan of wv.panels) {
          const bg = pan.good ? "#0052ff" : "#e62419";
          drawPanelOnWall(
            wv.z,
            pan.angle,
            0.27,
            bg,
            "#ffffff",
            pan.label,
            w,
            h,
            baseR,
          );
        }
      }
    } else if (sec.id === 1) {
      // Continuous Cobalt Data Stream Ribbon along cylinder
      ctx.beginPath();
      for (let z = 20; z <= 1150; z += 45) {
        const futureT = sec.timer + z / sec.speed;
        const a = Math.sin(futureT * 1.55) * 0.72;
        const pL = projectCylinder(z, a - 0.2, w, h, baseR);
        if (z === 20) ctx.moveTo(pL.x, pL.y);
        else ctx.lineTo(pL.x, pL.y);
      }
      for (let z = 1150; z >= 20; z -= 45) {
        const futureT = sec.timer + z / sec.speed;
        const a = Math.sin(futureT * 1.55) * 0.72;
        const pR = projectCylinder(z, a + 0.2, w, h, baseR);
        ctx.lineTo(pR.x, pR.y);
      }
      ctx.closePath();
      ctx.fillStyle = "rgba(0, 82, 255, 0.24)";
      ctx.fill();
      ctx.strokeStyle = "#0052ff";
      ctx.lineWidth = 2;
      ctx.stroke();

      // Low Red Noise Hurdles (Jump with SPACE)
      const hurdles = [...sec.hurdles]
        .filter((hd) => !hd.hit && hd.z > 10 && hd.z < 1250)
        .sort((a, b) => b.z - a.z);
      for (const hd of hurdles) {
        const futureT = sec.timer + hd.z / sec.speed;
        const a = Math.sin(futureT * 1.55) * 0.72;
        drawLowHurdle(hd.z, a, "JUMP // NOISE", w, h, baseR);
      }
    } else if (sec.id === 2 && !sec.forkResolved) {
      if (sec.forkZ > 12) {
        drawPanelOnWall(
          sec.forkZ,
          -0.48,
          0.42,
          "#0f1115",
          "#ffffff",
          "FDA -> SWISS (CH ONLY)",
          w,
          h,
          baseR,
        );
        drawPanelOnWall(
          sec.forkZ,
          0.48,
          0.42,
          "#0052ff",
          "#ffffff",
          "EU-MDR + CH (EU OPEN)",
          w,
          h,
          baseR,
        );
      }
    } else if (sec.id === 3) {
      const rings = [...sec.rings]
        .filter((r) => !r.done && r.z > -20 && r.z < 1350)
        .sort((a, b) => b.z - a.z);
      for (const r of rings) {
        const p = projectCylinder(Math.max(16, r.z), r.angle, w, h, baseR);
        const rad = Math.max(14, 52 * p.scale);
        const inZone = r.z < 145 && r.z > -40;

        ctx.beginPath();
        ctx.arc(p.x, p.y - 26 * p.scale, rad, 0, Math.PI * 2);
        ctx.strokeStyle = inZone ? "#e62419" : "#0052ff";
        ctx.lineWidth = Math.max(2.5, 6 * p.scale);
        ctx.stroke();

        // Shrinking timing halo
        if (r.z < 420 && r.z > 0) {
          const halo = rad * (1 + r.z / 240);
          ctx.beginPath();
          ctx.arc(p.x, p.y - 26 * p.scale, halo, 0, Math.PI * 2);
          ctx.strokeStyle = "rgba(15, 17, 21, 0.45)";
          ctx.lineWidth = 1.5;
          ctx.stroke();
        }

        ctx.fillStyle = "#0f1115";
        ctx.font = `800 ${Math.max(9, Math.round(13 * p.scale))}px "JetBrains Mono", monospace`;
        ctx.textAlign = "center";
        ctx.fillText(inZone ? "SPACE!" : "LOCK", p.x, p.y - 26 * p.scale + 4);
      }
    } else if (sec.id === 4) {
      const combined = [];
      for (const n of sec.nodes) {
        if (!n.taken && n.z > 10 && n.z < 1350)
          combined.push({ kind: "node", z: n.z, obj: n });
      }
      for (const rw of sec.rotWalls) {
        if (!rw.resolved && rw.z > 10 && rw.z < 1350)
          combined.push({ kind: "wall", z: rw.z, obj: rw });
      }
      combined.sort((a, b) => b.z - a.z);
      for (const item of combined) {
        if (item.kind === "node") {
          drawDiamondPickup(
            item.z,
            item.obj.angle,
            "#0052ff",
            "PASS",
            w,
            h,
            baseR,
          );
        } else {
          const a =
            Math.sin(
              (sec.timer + item.z / sec.speed) * item.obj.speed +
                item.obj.basePhase,
            ) * 0.72;
          drawPanelOnWall(
            item.z,
            a,
            0.3,
            "#e62419",
            "#ffffff",
            "EMC SPIKE",
            w,
            h,
            baseR,
          );
        }
      }
    }
  }

  function drawPanelOnWall(
    zRel,
    angle,
    halfArc,
    fillHex,
    textHex,
    label,
    w,
    h,
    baseR,
  ) {
    const pL = projectCylinder(zRel, angle - halfArc, w, h, baseR);
    const pC = projectCylinder(zRel, angle, w, h, baseR);
    const pR = projectCylinder(zRel, angle + halfArc, w, h, baseR);
    const hBox = Math.max(16, 74 * pC.scale);

    // Extrude inward toward tunnel center
    const cx = w * 0.5;
    const cy = h * 0.47;
    const inLx = pL.x + ((cx - pL.x) / Math.max(1, pL.r)) * hBox;
    const inLy = pL.y + ((cy - pL.y) / Math.max(1, pL.r)) * hBox;
    const inRx = pR.x + ((cx - pR.x) / Math.max(1, pR.r)) * hBox;
    const inRy = pR.y + ((cy - pR.y) / Math.max(1, pR.r)) * hBox;

    ctx.beginPath();
    ctx.moveTo(pL.x, pL.y);
    ctx.lineTo(inLx, inLy);
    ctx.lineTo(inRx, inRy);
    ctx.lineTo(pR.x, pR.y);
    ctx.closePath();
    ctx.fillStyle = fillHex;
    ctx.fill();
    ctx.strokeStyle = state.blueprint ? "#0f1115" : "#ffffff";
    ctx.lineWidth = Math.max(1.2, 2.5 * pC.scale);
    ctx.stroke();

    if (zRel < 980) {
      const mx = (pL.x + pR.x + inLx + inRx) * 0.25;
      const my = (pL.y + pR.y + inLy + inRy) * 0.25;
      ctx.fillStyle = textHex;
      ctx.font = `800 ${Math.max(9, Math.round(13 * pC.scale))}px Inter, sans-serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, mx, my);
    }
  }

  function drawLowHurdle(zRel, angle, label, w, h, baseR) {
    drawPanelOnWall(
      zRel,
      angle,
      0.28,
      "#e62419",
      "#ffffff",
      label,
      w,
      h,
      baseR * 0.98,
    );
  }

  function drawDiamondPickup(zRel, angle, colorHex, label, w, h, baseR) {
    const p = projectCylinder(zRel, angle, w, h, baseR);
    const cx = w * 0.5;
    const cy = h * 0.47;
    const lift = 34 * p.scale;
    const px = p.x + ((cx - p.x) / Math.max(1, p.r)) * lift;
    const py = p.y + ((cy - p.y) / Math.max(1, p.r)) * lift;
    const sz = Math.max(7, 24 * p.scale);

    ctx.beginPath();
    ctx.moveTo(px, py - sz);
    ctx.lineTo(px + sz, py);
    ctx.lineTo(px, py + sz);
    ctx.lineTo(px - sz, py);
    ctx.closePath();
    ctx.fillStyle = colorHex;
    ctx.fill();
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = 2;
    ctx.stroke();

    if (zRel < 850) {
      ctx.fillStyle = state.blueprint ? "#0f1115" : "#ffffff";
      ctx.font = `700 ${Math.max(9, Math.round(11 * p.scale))}px "JetBrains Mono", monospace`;
      ctx.textAlign = "center";
      ctx.fillText(label, px, py - sz - 8);
    }
  }

  /* === RENDER PLAYER CRAFT (UPGRADES VISUALLY WITH EACH DOSSIER!) === */
  function renderCraft(w, h, baseR) {
    const p = projectCylinder(26, state.player.angle, w, h, baseR);
    const cx = w * 0.5;
    const cy = h * 0.47;
    const hopLift = (18 + state.player.hop * 68) * p.scale;
    const sx = p.x + ((cx - p.x) / Math.max(1, p.r)) * hopLift;
    const sy = p.y + ((cy - p.y) / Math.max(1, p.r)) * hopLift;

    ctx.save();
    ctx.translate(sx, sy);
    ctx.rotate(-state.player.angle);

    // Pulse Lock Ring visual
    if (state.player.pulseTimer > 0) {
      const pr = 34 + (0.24 - state.player.pulseTimer) * 140;
      ctx.beginPath();
      ctx.arc(0, 0, pr, 0, Math.PI * 2);
      ctx.strokeStyle = state.blueprint ? "#0052ff" : "#ffffff";
      ctx.lineWidth = 2.5;
      ctx.stroke();
    }

    // Visual Upgrade Wings based on completed Dossiers (0..5)
    const bp = state.blueprint;
    if (state.dossiers >= 1) {
      ctx.fillStyle = bp ? "#0052ff" : "#ffffff";
      ctx.beginPath();
      ctx.moveTo(-22, 6);
      ctx.lineTo(-38 - state.dossiers * 3, 14);
      ctx.lineTo(-18, 14);
      ctx.closePath();
      ctx.fill();

      ctx.beginPath();
      ctx.moveTo(22, 6);
      ctx.lineTo(38 + state.dossiers * 3, 14);
      ctx.lineTo(18, 14);
      ctx.closePath();
      ctx.fill();
    }

    if (state.dossiers >= 3) {
      ctx.strokeStyle = "#e62419";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-28, -4);
      ctx.lineTo(0, -24);
      ctx.lineTo(28, -4);
      ctx.stroke();
    }

    // Core Swiss Geometric Craft Body
    ctx.beginPath();
    ctx.moveTo(0, -18);
    ctx.lineTo(24, 12);
    ctx.lineTo(0, 6);
    ctx.lineTo(-24, 12);
    ctx.closePath();
    ctx.fillStyle = bp ? "#0f1115" : "#ffffff";
    ctx.fill();
    ctx.strokeStyle = state.turboTimer > 0 ? "#0052ff" : "#e62419";
    ctx.lineWidth = 2.2;
    ctx.stroke();

    // Thruster bar
    ctx.fillStyle = state.turboTimer > 0 ? "#0052ff" : "#e62419";
    ctx.fillRect(-9, 9, 18, state.turboTimer > 0 ? 10 : 5);

    ctx.restore();
  }

  /* === PRE-LAUNCH RESOLUTION & WINDOWS-98 REWORK WALL === */
  function concludeFlight() {
    hud.classList.add("hidden");
    touchControls.classList.add("hidden");

    if (state.debt >= 2) {
      launchReworkWall();
    } else {
      evaluateEnding({ gaveUp: false, groundThroughRework: false });
    }
  }

  function launchReworkWall() {
    state.phase = "REWORK";
    screenRework.classList.remove("hidden");
    const workspace = document.getElementById("win98-workspace");
    workspace.innerHTML = "";

    const tasks =
      state.debtReasons.length > 0
        ? [...state.debtReasons]
        : ["Retroactive Conformity Dossier"];
    let remaining = tasks.length;
    document.getElementById("rework-tasks-left").textContent =
      String(remaining);

    tasks.forEach((reason, idx) => {
      const win = document.createElement("div");
      win.className = "w98-modal";
      win.style.left = `${16 + ((idx * 52) % 340)}px`;
      win.style.top = `${14 + ((idx * 44) % 210)}px`;

      const mode = idx % 3;
      let controlsHtml = "";
      if (mode === 0) {
        controlsHtml = `
          <div>Check all 4 mandatory swissdamed verification boxes:</div>
          <div style="display:flex;gap:10px;padding:4px 0;">
            <input type="checkbox" class="w98-chk" />
            <input type="checkbox" class="w98-chk" />
            <input type="checkbox" class="w98-chk" />
            <input type="checkbox" class="w98-chk" />
          </div>
          <button type="button" class="w98-btn w98-submit">FILE RETROACTIVE RECORD</button>
        `;
      } else if (mode === 1) {
        controlsHtml = `
          <div>Click 5 times to strip invalid stickers & rewrite specs:</div>
          <button type="button" class="w98-btn w98-mash" data-left="5">REWRITE SPEC (5 LEFT)</button>
        `;
      } else {
        controlsHtml = `
          <div>Type <strong>DAY ONE</strong> to authorize architecture audit:</div>
          <input type="text" class="w98-input" placeholder="DAY ONE" />
          <button type="button" class="w98-btn w98-type-btn">SUBMIT STAMP</button>
        `;
      }

      win.innerHTML = `
        <div class="w98-head">AUDIT DEFECT #0${idx + 1}</div>
        <div class="w98-body">
          <strong>${reason}</strong>
          ${controlsHtml}
        </div>
      `;

      const closeTask = () => {
        sfx.hitGood();
        win.remove();
        remaining -= 1;
        document.getElementById("rework-tasks-left").textContent =
          String(remaining);
        if (remaining <= 0) {
          clearInterval(state.reworkTimer);
          screenRework.classList.add("hidden");
          evaluateEnding({ gaveUp: false, groundThroughRework: true });
        }
      };

      if (mode === 0) {
        win.querySelector(".w98-submit").addEventListener("click", () => {
          const allChecked = [...win.querySelectorAll(".w98-chk")].every(
            (c) => c.checked,
          );
          if (allChecked) closeTask();
          else {
            sfx.hitBad();
            win.style.left = `${Math.floor(Math.random() * 280)}px`;
          }
        });
      } else if (mode === 1) {
        const mash = win.querySelector(".w98-mash");
        mash.addEventListener("click", () => {
          let left = Number(mash.dataset.left) - 1;
          mash.dataset.left = String(left);
          if (left <= 0) closeTask();
          else {
            mash.textContent = `REWRITE SPEC (${left} LEFT)`;
            win.style.top = `${12 + Math.floor(Math.random() * 210)}px`;
          }
        });
      } else {
        const inp = win.querySelector(".w98-input");
        win.querySelector(".w98-type-btn").addEventListener("click", () => {
          if (inp.value.trim().toUpperCase() === "DAY ONE") closeTask();
          else sfx.hitBad();
        });
      }

      workspace.appendChild(win);
    });

    clearInterval(state.reworkTimer);
    state.reworkTimer = setInterval(() => {
      state.runwayCHF = Math.max(0, state.runwayCHF - 18000);
      document.getElementById("rework-cash").textContent =
        `CHF ${state.runwayCHF.toLocaleString("en-US")}`;
      if (state.runwayCHF <= 0) {
        clearInterval(state.reworkTimer);
        screenRework.classList.add("hidden");
        evaluateEnding({
          gaveUp: false,
          groundThroughRework: false,
          outOfCash: true,
        });
      }
    }, 450);
  }

  document.getElementById("btn-give-up").addEventListener("click", () => {
    clearInterval(state.reworkTimer);
    screenRework.classList.add("hidden");
    evaluateEnding({ gaveUp: true, groundThroughRework: false });
  });

  /* === RESULT EVALUATION (NO DASHES, NO "NOT X BUT Y", NO ENDING COUNTS) === */
  function evaluateEnding({
    gaveUp = false,
    groundThroughRework = false,
    outOfCash = false,
  }) {
    state.phase = "RESULT";
    const venture = VENTURES[state.ventureIdx];

    let kicker = "AUDIT VERDICT";
    let title = "PROACTIVE ARCHITECT";
    let summary = "";
    let marketResult = state.euOpen ? "CH + EU" : "CH ONLY";

    if (gaveUp || outOfCash) {
      kicker = "LAUNCH HALTED";
      title = "BURIED IN REWORK";
      marketResult = "BLOCKED";
      summary =
        "Skipping early compliance created a massive documentation backlog right before launch. Addressing regulatory architecture from Day 1 prevents costly late-stage redesigns.";
    } else if (groundThroughRework) {
      kicker = "RETROACTIVE CLEARANCE";
      title = "DEPLETED RUNWAY";
      summary =
        "You fought through every retroactive audit form by hand and finally cleared review with almost zero budget left. Early regulatory planning saves months of manual rework.";
    } else if (state.targetMarket === "eu" && !state.euOpen) {
      kicker = "MARKET MISMATCH";
      title = "LOCKED IN SWITZERLAND";
      marketResult = "CH ONLY";
      summary =
        "You cleared the new December 2026 FOPH pathway for US-FDA devices in Switzerland. That approval strictly forbids re-export into the European Union, blocking your planned European expansion.";
    } else if (state.debt === 1 || state.dossiers <= 3) {
      kicker = "DOWNGRADED SCOPE";
      title = "WELLNESS PIVOT";
      marketResult = "NON-MEDICAL";
      summary =
        "Gaps in your clinical evidence forced you to strip every medical claim before release. Strong regulatory thinking keeps your full clinical value intact.";
    } else {
      kicker = "CLEAN CLEARANCE";
      title = "PROACTIVE ARCHITECT";
      marketResult = state.targetMarket === "eu" ? "CH + EU" : "CH FAST-TRACK";
      summary =
        "Every regulatory requirement became part of your engineering momentum from Day 1. Your venture launched at top speed with complete working dossiers and full market alignment.";
    }

    document.getElementById("res-kicker").textContent = kicker;
    document.getElementById("res-venture-meta").textContent =
      venture.name.toUpperCase();
    document.getElementById("res-title").textContent = title;
    document.getElementById("res-summary").textContent = summary;
    document.getElementById("res-dossiers").textContent =
      `${state.dossiers} / 5`;
    document.getElementById("res-markets").textContent = marketResult;
    document.getElementById("res-runway").textContent =
      `CHF ${Math.round(state.runwayCHF / 1000)}k`;

    screenResult.classList.remove("hidden");
  }

  /* === ANIMATION FRAME === */
  function loop(now) {
    const dt = Math.min(0.05, (now - lastTime) / 1000);
    lastTime = now;
    update(dt);
    render();
    requestAnimationFrame(loop);
  }

  renderVentureCarousel();
  requestAnimationFrame(loop);
})();
