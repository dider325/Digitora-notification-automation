/* DIGITORA PAGE TRANSITIONS
   Direct visits load normally. Internal page links set a one-use session flag;
   the destination page displays the overlay for 3 seconds before revealing. */
(() => {
  "use strict";
  const loader = document.querySelector(".digitora-loader");
  const introRequested = document.documentElement.hasAttribute("data-digitora-intro");

  if (loader && introRequested) {
    loader.classList.add("is-visible");
    window.setTimeout(() => {
      loader.classList.add("is-leaving");
      document.documentElement.removeAttribute("data-digitora-intro");
      window.setTimeout(() => loader.remove(), 380);
    }, 3000);
  } else if (loader) {
    loader.remove();
  }

  document.addEventListener("click", event => {
    const target = event.target;
    const link = target && target.closest ? target.closest("a[href]") : null;
    if (!link || event.defaultPrevented || event.button !== 0 ||
        event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (link.target === "_blank" || link.hasAttribute("download")) return;

    const href = link.getAttribute("href") || "";
    if (!href || href.startsWith("#") || href.startsWith("mailto:") ||
        href.startsWith("tel:") || href.startsWith("javascript:")) return;

    let destination;
    try { destination = new URL(href, window.location.href); } catch (_) { return; }
    if (destination.origin !== window.location.origin ||
        destination.pathname === window.location.pathname) return;

    /* Do not delay navigation: the next page paints its loader before content. */
    try { sessionStorage.setItem("digitora-page-transition", "1"); } catch (_) {}
  }, true);
})();

(() => {
  "use strict";
  const CONFIG = { email: "contact@digitoraag.com" };
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  // One coordinated scroll clock on every page, including Services.
  // Lenis drives ScrollTrigger from the same GSAP ticker so pinned sequences
  // stay synchronized on desktop and touch devices.
  const desktopPointer = window.matchMedia("(min-width: 1100px) and (hover: hover) and (pointer: fine)").matches;
  if (window.Lenis && !reduceMotion && desktopPointer) {
    const lenis = new Lenis({
      autoRaf: false,
      duration: 1.05,
      lerp: 0.085,
      smoothWheel: true,
      smoothTouch: true,
      syncTouch: true,
      syncTouchLerp: 0.075,
      touchMultiplier: 1,
      wheelMultiplier: 0.9,
      overscroll: true
    });
    window.digitoraLenis = lenis;

    if (window.gsap) {
      if (window.ScrollTrigger) lenis.on("scroll", window.ScrollTrigger.update);
      // GSAP's ticker is the single scroll clock; do not start a second RAF loop.
      const lenisTicker = time => lenis.raf(time * 1000);
      gsap.ticker.add(lenisTicker);
      gsap.ticker.lagSmoothing(0);
      window.addEventListener("pagehide", () => {
        gsap.ticker.remove(lenisTicker);
        lenis.destroy();
      }, { once: true });
    } else {
      // Graceful fallback only when GSAP is genuinely unavailable.
      let rafId = 0;
      const raf = time => { lenis.raf(time); rafId = requestAnimationFrame(raf); };
      rafId = requestAnimationFrame(raf);
      window.addEventListener("pagehide", () => { cancelAnimationFrame(rafId); lenis.destroy(); }, { once: true });
    }
  }

  // Coalesce all image/font/resize-driven ScrollTrigger refreshes into one frame.
  let refreshFrame = 0;
  window.digitoraRefreshScrollTriggers = () => {
    if (!window.ScrollTrigger || refreshFrame) return;
    refreshFrame = requestAnimationFrame(() => {
      refreshFrame = 0;
      window.ScrollTrigger.refresh();
    });
  };
  const scheduleScrollRefresh = () => window.digitoraRefreshScrollTriggers();
  window.addEventListener("load", scheduleScrollRefresh, { once: true, passive: true });
  let resizeRefreshTimer = 0;
  window.addEventListener("resize", () => {
    window.clearTimeout(resizeRefreshTimer);
    resizeRefreshTimer = window.setTimeout(scheduleScrollRefresh, 120);
  }, { passive: true });
  if (document.fonts?.ready) document.fonts.ready.then(scheduleScrollRefresh);

  const menu = document.querySelector(".menu");
  const nav = document.querySelector("nav");
  menu?.addEventListener("click", () => {
    const open = menu.getAttribute("aria-expanded") === "true";
    nav?.classList.toggle("is-open", !open);
    menu.setAttribute("aria-expanded", String(!open));
    menu.setAttribute("aria-label", open ? "Open navigation" : "Close navigation");
    menu.textContent = open ? "☰" : "×";
  });
  nav?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    if (innerWidth < 1101) {
      nav.classList.remove("is-open");
      menu?.setAttribute("aria-expanded", "false");
      menu?.setAttribute("aria-label", "Open navigation");
      if (menu) menu.textContent = "☰";
    }
  }));
  window.addEventListener("resize", () => {
    if (innerWidth >= 621) {
      nav?.classList.remove("is-open");
      menu?.setAttribute("aria-expanded", "false");
      menu?.setAttribute("aria-label", "Open navigation");
      if (menu) menu.textContent = "☰";
    }
  }, { passive: true });

  // One lazy-loader for every live preview. A single observer avoids competing
  // observers assigning the same iframe src more than once.
  const projectFrames = [...document.querySelectorAll("iframe[data-src]")];
  const loadProjectFrame = frame => {
    if (!frame || frame.dataset.loaded === "true") return;
    const source = frame.dataset.src;
    if (!source) return;
    const preview = frame.closest(".browser, .project-browser");
    preview?.classList.add("is-loading");
    frame.dataset.loaded = "true";
    frame.addEventListener("load", () => preview?.classList.remove("is-loading"), { once: true });
    frame.addEventListener("error", () => preview?.classList.remove("is-loading"), { once: true });
    frame.src = source;
    frame.removeAttribute("data-src");
  };
  if ("IntersectionObserver" in window) {
    const frameObserver = new IntersectionObserver(entries => entries.forEach(entry => {
      if (entry.isIntersecting) {
        loadProjectFrame(entry.target);
        frameObserver.unobserve(entry.target);
      }
    }), { rootMargin: "650px 0px" });
    projectFrames.forEach(frame => frameObserver.observe(frame));
  } else {
    projectFrames.forEach(loadProjectFrame);
  }

  // Three.js: particles fly in from every edge and assemble into DIGITORA AG.
  function initParticleField(THREE) {
    const canvas = document.getElementById("particles");
    if (!canvas) return;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(42, 1, .1, 100);
    camera.position.z = 17;
    const renderer = new THREE.WebGLRenderer({
      canvas, alpha: true, antialias: innerWidth > 700, powerPreference: "high-performance"
    });
    renderer.setClearColor(0x030303, 0);

    const mobile = innerWidth < 650;
    const cores = navigator.hardwareConcurrency || 4;
    const memory = navigator.deviceMemory || 4;
    const lowPower = cores <= 4 || memory <= 4;
    renderer.setPixelRatio(Math.min(devicePixelRatio || 1, innerWidth < 650 ? 1 : (lowPower ? 1.15 : 1.35)));
    const COUNT = mobile ? (lowPower ? 1100 : 2200) : (lowPower ? 5200 : 10000);
    const positions = new Float32Array(COUNT * 3);
    const target = new Float32Array(COUNT * 3);
    const origins = new Float32Array(COUNT * 3);
    const sizes = new Float32Array(COUNT);
    const colors = new Float32Array(COUNT * 3);
    let seed = 804221;
    const rand = () => { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; };

    // Build equally sized particle maps for each message in the hero sequence.
    const phrases = ["DIGITORA AG", "GET NOTICED.", "EARN TRUST.", "GROW BIGGER."];
    const mask = document.createElement("canvas");
    mask.width = 1800; mask.height = 520;
    const ctx = mask.getContext("2d", { willReadFrequently: true });
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.font = '900 285px Impact, "Arial Black", Arial, sans-serif';
    ctx.fillStyle = "#fff";
    const phraseSamples = phrases.map(phrase => {
      ctx.clearRect(0, 0, mask.width, mask.height);
      ctx.fillText(phrase, 900, 260, 1720);
      const pixels = ctx.getImageData(0, 0, mask.width, mask.height).data;
      const points = [];
      for (let y = 0; y < mask.height; y += 2) {
        for (let x = 0; x < mask.width; x += 2) {
          if (pixels[(y * mask.width + x) * 4 + 3] > 100) points.push([x, y]);
        }
      }
      return points;
    });
    const phraseTargets = phrases.map(() => new Float32Array(COUNT * 3));
    let scale = 0.0092;
    const xOffset = 0;

    for (let i = 0; i < COUNT; i++) {
      const k = i * 3;
      for (let phraseIndex = 0; phraseIndex < phrases.length; phraseIndex++) {
        const points = phraseSamples[phraseIndex];
        const sample = points[Math.floor(rand() * points.length)];
        phraseTargets[phraseIndex][k] = (sample[0] - 900) * scale + xOffset;
        phraseTargets[phraseIndex][k + 1] = (260 - sample[1]) * scale;
        phraseTargets[phraseIndex][k + 2] = (rand() - .5) * .16;
      }

      // Origins are distributed around all four edges of the viewport.
      const side = Math.floor(rand() * 4), spread = 8 + rand() * 5;
      if (side === 0) { origins[k] = (rand() - .5) * 19; origins[k + 1] = spread; }
      else if (side === 1) { origins[k] = (rand() - .5) * 19; origins[k + 1] = -spread; }
      else if (side === 2) { origins[k] = -spread; origins[k + 1] = (rand() - .5) * 12; }
      else { origins[k] = spread; origins[k + 1] = (rand() - .5) * 12; }
      origins[k + 2] = (rand() - .5) * 7;
      positions[k] = origins[k]; positions[k + 1] = origins[k + 1]; positions[k + 2] = origins[k + 2];

      const bright = rand();
      sizes[i] = bright > .94 ? .78 + rand() * .35 : .48 + rand() * .30;
      const lum = bright > .94 ? 1 : .82 + rand() * .18;
      colors[k] = lum * .82; colors[k + 1] = lum * .91; colors[k + 2] = lum;
    }
    target.set(phraseTargets[0]);

    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3).setUsage(THREE.DynamicDrawUsage));
    geometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    geometry.setAttribute("aColor", new THREE.BufferAttribute(colors, 3));
    const material = new THREE.ShaderMaterial({
      vertexShader: `attribute float aSize;attribute vec3 aColor;varying vec3 vColor;
        void main(){vColor=aColor;vec4 mv=modelViewMatrix*vec4(position,1.0);
        gl_PointSize=aSize*(58.0/max(1.0,-mv.z));gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying vec3 vColor;void main(){vec2 p=gl_PointCoord-.5;float d=length(p);
        if(d>.5)discard;float core=1.0-smoothstep(.05,.48,d);
        gl_FragColor=vec4(vColor,core*.92);}`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    const particles = new THREE.Points(geometry, material);
    scene.add(particles);

    // Extra drifting particles keep the hero alive beyond the word itself.
    const DUST = mobile ? 150 : 260;
    const dustPos = new Float32Array(DUST * 3), dustSize = new Float32Array(DUST);
    for (let i = 0; i < DUST; i++) {
      const k = i * 3;
      dustPos[k] = (rand() - .5) * 15; dustPos[k + 1] = (rand() - .5) * 9;
      dustPos[k + 2] = (rand() - .5) * 2.5; dustSize[i] = .1 + rand() * .2;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dustPos, 3));
    dustGeo.setAttribute("aSize", new THREE.BufferAttribute(dustSize, 1));
    const dustMat = new THREE.ShaderMaterial({
      vertexShader: `attribute float aSize;void main(){vec4 mv=modelViewMatrix*vec4(position,1.0);
        gl_PointSize=aSize*(50.0/max(1.0,-mv.z));gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `void main(){vec2 p=gl_PointCoord-.5;float d=length(p);if(d>.5)discard;
        gl_FragColor=vec4(.78,.87,1.0,(1.0-smoothstep(.05,.5,d))*.45);}`,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending
    });
    scene.add(new THREE.Points(dustGeo, dustMat));

    const pointer = { x: 0, y: 0, active: false };
    let viewWidth = 0, viewHeight = 0;
    const onMove = e => {
      const r = canvas.getBoundingClientRect();
      pointer.x = ((e.clientX - r.left) / r.width - .5) * viewWidth;
      pointer.y = -((e.clientY - r.top) / r.height - .5) * viewHeight;
      pointer.active = true;
    };
    const onLeave = () => { pointer.active = false; };
    canvas.addEventListener("pointermove", onMove, { passive: true });
    canvas.addEventListener("pointerdown", onMove, { passive: true });
    canvas.addEventListener("pointerleave", onLeave, { passive: true });
    canvas.addEventListener("pointerup", onLeave, { passive: true });
    canvas.addEventListener("pointercancel", onLeave, { passive: true });

    function resize() {
      const w = canvas.clientWidth || innerWidth, h = canvas.clientHeight || innerHeight;
      renderer.setSize(w, h, false); camera.aspect = w / h;
      camera.position.z = mobile ? 18.5 : 17;
      camera.updateProjectionMatrix();
      // Fit the complete wordmark inside the visible horizontal frustum on every device.
      viewHeight = 2 * camera.position.z * Math.tan(THREE.MathUtils.degToRad(camera.fov / 2));
      viewWidth = viewHeight * camera.aspect;
      const fittedScale = (viewWidth * (mobile ? 0.84 : 0.76)) / 1800;
      scale = Math.min(mobile ? 0.00325 : 0.0092, fittedScale);
      for (let phraseIndex = 0; phraseIndex < phrases.length; phraseIndex++) {
        const points = phraseSamples[phraseIndex];
        const map = phraseTargets[phraseIndex];
        for (let i = 0; i < COUNT; i++) {
          const k = i * 3;
          const sample = points[Math.floor((i / COUNT) * points.length)];
          map[k] = (sample[0] - 900) * scale + xOffset;
          map[k + 1] = (260 - sample[1]) * scale;
        }
      }
      target.set(phraseTargets[0]);
    }
    resize(); window.addEventListener("resize", resize, { passive: true });

    const start = performance.now(), FORM_TIME = 2600;
    const HOLD_TIME = 2300, MORPH_TIME = 1050;
    const CYCLE_TIME = HOLD_TIME + MORPH_TIME;
    let rafId = 0, isVisible = true, lastFrame = 0;
    const frameInterval = lowPower ? 1000 / 30 : 1000 / 60;
    function animate(now = performance.now()) {
      if (!isVisible || document.hidden) return;
      rafId = requestAnimationFrame(animate);
      if (now - lastFrame < frameInterval) return;
      lastFrame = now;
      const elapsed = now - start;
      const progress = Math.min(1, elapsed / FORM_TIME);
      const sequenceTime = Math.max(0, elapsed - FORM_TIME);
      const cyclePosition = sequenceTime % CYCLE_TIME;
      const phraseIndex = Math.floor(sequenceTime / CYCLE_TIME) % phrases.length;
      const nextPhrase = (phraseIndex + 1) % phrases.length;
      const morph = cyclePosition > HOLD_TIME
        ? 1 - Math.pow(1 - Math.min(1, (cyclePosition - HOLD_TIME) / MORPH_TIME), 3)
        : 0;
      for (let i = 0; i < COUNT; i++) {
        const k = i * 3;
        const delay = (i % 173) / 173 * .32;
        const t = Math.max(0, Math.min(1, (progress - delay) / (1 - delay)));
        const eased = 1 - Math.pow(1 - t, 3);
        const first = phraseTargets[phraseIndex], second = phraseTargets[nextPhrase];
        const phraseX = first[k] + (second[k] - first[k]) * morph;
        const phraseY = first[k + 1] + (second[k + 1] - first[k + 1]) * morph;
        const phraseZ = first[k + 2] + (second[k + 2] - first[k + 2]) * morph;
        let tx = origins[k] + (phraseX - origins[k]) * eased;
        let ty = origins[k + 1] + (phraseY - origins[k + 1]) * eased;
        let tz = origins[k + 2] + (phraseZ - origins[k + 2]) * eased;

        // Cursor repulsion: particles scatter away, then spring back to their letter positions.
        if (pointer.active && progress > .25) {
          const dx = tx - pointer.x, dy = ty - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const radius = mobile ? 1.35 : 1.8;
          if (dist < radius) {
            const force = Math.pow(1 - dist / radius, 2) * (mobile ? 1.35 : 2.0);
            const inv = 1 / Math.max(.001, dist);
            tx += dx * inv * force;
            ty += dy * inv * force;
            tz += force * .75;
          }
        }
        positions[k] += (tx - positions[k]) * .095;
        positions[k + 1] += (ty - positions[k + 1]) * .095;
        positions[k + 2] += (tz - positions[k + 2]) * .095;
      }
      geometry.attributes.position.needsUpdate = true;
      dustGeo.attributes.position.needsUpdate = false;
      particles.rotation.y = Math.sin(now * .00022) * .018;
      particles.rotation.x = Math.sin(now * .00018) * .009;
      renderer.render(scene, camera);
    }
    const visibilityObserver = new IntersectionObserver(entries => {
      isVisible = entries[0]?.isIntersecting ?? true;
      if (isVisible && !document.hidden && !reduceMotion && !rafId) rafId = requestAnimationFrame(animate);
      if (!isVisible && rafId) { cancelAnimationFrame(rafId); rafId = 0; }
    }, { threshold: 0.01 });
    visibilityObserver.observe(canvas);
    const onDocumentVisibility = () => {
      if (document.hidden) { if (rafId) cancelAnimationFrame(rafId); rafId = 0; }
      else if (isVisible && !reduceMotion && !rafId) rafId = requestAnimationFrame(animate);
    };
    document.addEventListener("visibilitychange", onDocumentVisibility);
    if (reduceMotion) {
      positions.set(target); geometry.attributes.position.needsUpdate = true; renderer.render(scene, camera);
    } else if (isVisible) rafId = requestAnimationFrame(animate);

    window.addEventListener("pagehide", () => {
      visibilityObserver.disconnect();
      document.removeEventListener("visibilitychange", onDocumentVisibility);
      cancelAnimationFrame(rafId);
      canvas.removeEventListener("pointermove", onMove);
      canvas.removeEventListener("pointerdown", onMove);
      canvas.removeEventListener("pointerleave", onLeave);
      canvas.removeEventListener("pointerup", onLeave);
      canvas.removeEventListener("pointercancel", onLeave);
      window.removeEventListener("resize", resize);
      geometry.dispose(); material.dispose(); dustGeo.dispose(); dustMat.dispose(); renderer.dispose();
    }, { once: true });
  }

  // The primary CDN is loaded in index.html. If it is blocked, retry with the official package CDN.
  if (window.THREE) {
    initParticleField(window.THREE);
  } else {
    const fallback = document.createElement("script");
    fallback.src = "https://unpkg.com/three@0.152.2/build/three.min.js";
    fallback.onload = () => initParticleField(window.THREE);
    fallback.onerror = () => {
      const lastTry = document.createElement("script");
      lastTry.src = "https://cdn.jsdelivr.net/npm/three@0.152.2/build/three.min.js";
      lastTry.onload = () => initParticleField(window.THREE);
      lastTry.onerror = () => console.error("Digitora particle field: Three.js failed to load. Check internet/CDN access.");
      document.head.appendChild(lastTry);
    };
    document.head.appendChild(fallback);
  }

  // Services: four chapters become one pinned, scroll-controlled sequence on large screens.
  function initServicesExperience() {
    const root = document.querySelector(".services-experience");
    if (!root || !window.gsap || !window.ScrollTrigger) return;
    gsap.registerPlugin(ScrollTrigger);

    const introTitle = root.querySelector(".services-intro h2");
    const introCopy = root.querySelector(".services-intro-grid > p");
    if (!reduceMotion) {
      gsap.fromTo(introTitle, { y: 42, clipPath: "inset(0 0 100% 0)" }, {
        y: 0, clipPath: "inset(0 0 0% 0)", duration: 1.05, ease: "power3.out",
        scrollTrigger: { trigger: introTitle, start: "top 82%", once: true }
      });
      gsap.fromTo(introCopy, { y: 24, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: .8, ease: "power2.out",
        scrollTrigger: { trigger: introCopy, start: "top 86%", once: true }
      });
    }

    const pin = root.querySelector(".services-pin");
    const chapters = gsap.utils.toArray(root.querySelectorAll(".svc-chapter"));
    const progressBar = root.querySelector(".progress-track i");
    const dots = gsap.utils.toArray(root.querySelectorAll(".chapter-dot"));
    if (reduceMotion) {
      chapters.forEach((chapter, i) => {
        chapter.style.position = "relative";
        chapter.style.opacity = "1";
        chapter.style.visibility = "visible";
        chapter.style.clipPath = "none";
      });
      pin.classList.add("is-static");
      return;
    }

    if (window.matchMedia("(min-width: 1100px)").matches) {
      pin.classList.add("is-pinned");
      gsap.set(chapters.slice(1), { autoAlpha: 0, xPercent: 5, clipPath: "inset(0 0 0 12%)" });
      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: pin, start: "top top", end: () => "+=" + Math.round(window.innerHeight * 3.25),
          scrub: .8, pin: true, anticipatePin: 1, invalidateOnRefresh: true,
          onUpdate: self => {
            const index = Math.min(3, Math.floor(self.progress * 4));
            if (progressBar) progressBar.style.transform = `scaleX(${self.progress})`;
            dots.forEach((dot, i) => dot.classList.toggle("active", i === index));
          }
        }
      });
      chapters.forEach((chapter, i) => {
        if (i === 0) {
          timeline.fromTo(chapter.querySelector(".svc-visual"),
            { clipPath: "inset(0 0 100% 0)", y: 24 },
            { clipPath: "inset(0 0 0% 0)", y: 0, duration: .85, ease: "power2.out" }, 0);
          timeline.fromTo(chapter.querySelector(".web-frame"), { y: 30, rotate: -5 }, {
            y: 0, rotate: -2, duration: .9, ease: "power2.out"
          }, .12);
          return;
        }
        const previous = chapters[i - 1];
        timeline.to(previous, { autoAlpha: 0, xPercent: -4, duration: .42 }, i - .12);
        timeline.to(chapter, { autoAlpha: 1, xPercent: 0, clipPath: "inset(0 0 0 0%)", duration: .58 }, i);
        timeline.fromTo(chapter.querySelector(".svc-visual"),
          { scale: .94, y: 26, clipPath: "inset(0 0 0 18%)" },
          { scale: 1, y: 0, clipPath: "inset(0 0 0 0%)", duration: .7, ease: "power2.out" }, i + .08);
        if (i === 1) {
          timeline.fromTo(chapter.querySelector(".brand-poster"), { y: 35, rotate: 8 }, {
            y: 0, rotate: 3, duration: .8, ease: "power2.out"
          }, i + .14);
        }
        if (i === 2) {
          timeline.fromTo(chapter.querySelector(".sculpture-scene"), { rotateY: -16, scale: .88 }, {
            rotateY: 0, scale: 1, duration: .9, ease: "power2.out"
          }, i + .12);
        }
        if (i === 3) {
          timeline.fromTo(chapter.querySelector(".workflow-lines"), { strokeDashoffset: 650 }, {
            strokeDashoffset: 0, duration: .95, ease: "power1.out"
          }, i + .12);
          timeline.fromTo(chapter.querySelectorAll(".workflow-nodes rect"), { autoAlpha: .25, scale: .85, transformOrigin: "center" }, {
            autoAlpha: 1, scale: 1, stagger: .08, duration: .42, ease: "back.out(1.2)"
          }, i + .25);
        }
        timeline.fromTo(chapter.querySelectorAll(".svc-number, .svc-copy h3, .svc-description, .svc-details, .svc-deliverables, .svc-cta"),
          { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, stagger: .045, duration: .36, ease: "power2.out" }, i + .12);
      });
      window.digitoraRefreshScrollTriggers?.();
    } else {
      // Tablet and mobile: native document flow; no pinning or scroll hijacking.
      pin.classList.add("is-stacked");
      if (window.matchMedia("(hover: none), (pointer: coarse)").matches) {
        chapters.forEach(chapter => {
          chapter.style.position = "relative";
          chapter.style.opacity = "1";
          chapter.style.visibility = "visible";
          chapter.style.transform = "none";
          chapter.style.clipPath = "none";
        });
        return;
      }
      chapters.forEach((chapter, i) => {
        gsap.set(chapter, { clearProps: "all" });
        gsap.fromTo(chapter.querySelector(".svc-visual"), { y: 32, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: .8, ease: "power2.out",
          scrollTrigger: { trigger: chapter, start: "top 78%", once: true }
        });
        gsap.fromTo(chapter.querySelector(".svc-copy"), { y: 22, autoAlpha: 0 }, {
          y: 0, autoAlpha: 1, duration: .7, ease: "power2.out",
          scrollTrigger: { trigger: chapter, start: "top 82%", once: true }
        });
      });
    }

    const endTitle = root.querySelector(".services-end h2");
    gsap.fromTo(endTitle, { y: 50, clipPath: "inset(0 0 100% 0)" }, {
      y: 0, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.out",
      scrollTrigger: { trigger: endTitle, start: "top 82%", once: true }
    });
  }
  initServicesExperience();

  // Editorial section reveals: varied masks and restrained parallax, with native mobile scrolling.
  if (window.gsap && window.ScrollTrigger && !reduceMotion) {
    gsap.registerPlugin(ScrollTrigger);
    gsap.utils.toArray(".pad > label, .clients > label").forEach((el, i) => {
      gsap.fromTo(el, { autoAlpha: 0, y: 18 }, {
        autoAlpha: 1, y: 0, duration: .65, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 90%", once: true }
      });
    });
    gsap.utils.toArray(".introgrid h2, .heading h2, .manifesto h2, .contact h2").forEach(el => {
      gsap.fromTo(el, { y: 46, clipPath: "inset(0 0 100% 0)" }, {
        y: 0, clipPath: "inset(0 0 0% 0)", duration: 1, ease: "power3.out",
        scrollTrigger: { trigger: el, start: "top 84%", once: true }
      });
    });
    gsap.utils.toArray(".site, .gallery figure, .steps article, .prices article, .about-statement, .about-copy").forEach((el, i) => {
      gsap.fromTo(el, { y: 34, autoAlpha: 0 }, {
        y: 0, autoAlpha: 1, duration: .8, delay: (i % 3) * .06, ease: "power2.out",
        scrollTrigger: { trigger: el, start: "top 88%", once: true }
      });
    });
    gsap.fromTo(".metrics > div", { y: 18, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, stagger: .1, duration: .65, ease: "power2.out",
      scrollTrigger: { trigger: ".metrics", start: "top 88%", once: true }
    });
  }

  document.getElementById("form")?.addEventListener("submit", event => {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const subject = encodeURIComponent("Project enquiry — " + (data.get("business") || data.get("name")));
    const body = encodeURIComponent(`Name: ${data.get("name")}\nEmail: ${data.get("email")}\nBusiness: ${data.get("business")}\nService: ${data.get("service")}\n\nDetails:\n${data.get("details")}`);
    location.href = `mailto:${CONFIG.email}?subject=${subject}&body=${body}`;
    document.getElementById("formnote").textContent = "Your email app should open with the enquiry prepared. If not, contact us directly.";
  });

  // About-only liquid horizon. Canvas keeps the effect lightweight and touch-safe.
  function initAboutWave() {
    const canvas = document.querySelector(".ab-wave-canvas");
    const band = canvas?.closest(".ab-wave-band");
    if (!canvas || !band) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mobile = window.matchMedia("(max-width: 760px)").matches || !window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let width = 1, height = 1, raf = 0, last = 0, phase = 0, visible = false;
    let pointer = { x: -1000, y: -1000, strength: 0 }, target = { x: -1000, y: -1000, strength: 0 };
    const fps = reduced ? 1 : (mobile ? 20 : 30);
    const layers = mobile ? 4 : 8;
    const dprLimit = mobile ? .8 : 1.25;

    const resize = () => {
      const rect = band.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, dprLimit);
      width = Math.max(1, rect.width); height = Math.max(1, rect.height);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    };
    const waveY = (x, layer, t) => {
      const depth = layer / Math.max(1, layers - 1);
      const base = height * (.20 + depth * .115);
      const swell = Math.sin(x * .0023 + t * .62 + layer * .57) * height * (.105 + depth * .018);
      const fold = Math.sin(x * .0054 - t * .43 + layer * .8) * height * .045;
      const long = Math.sin(x * .00115 - t * .34 + layer * .25) * height * .07;
      const dx = (x - pointer.x) / Math.max(100, width * .18);
      const dy = Math.exp(-(dx * dx));
      const ripple = mobile ? 0 : Math.sin(dx * 9 - t * 1.8) * height * .065 * dy * pointer.strength;
      return base + swell + fold + long + ripple;
    };
    const draw = () => {
      ctx.fillStyle = "#080808"; ctx.fillRect(0, 0, width, height);
      const glow = ctx.createRadialGradient(width * .5, height * .62, 0, width * .5, height * .62, width * .7);
      glow.addColorStop(0, "rgba(190,190,190,.13)"); glow.addColorStop(.55, "rgba(100,100,100,.055)"); glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow; ctx.fillRect(0, 0, width, height);
      const step = mobile ? 9 : 5;
      for (let layer = layers - 1; layer >= 0; layer--) {
        const depth = layer / Math.max(1, layers - 1);
        const thickness = height * (mobile ? .12 : .17) + depth * height * .035;
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = waveY(x, layer, phase);
          if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        for (let x = width + step; x >= -step; x -= step) ctx.lineTo(x, waveY(x, layer, phase) + thickness);
        ctx.closePath();
        const tone = Math.round(36 + depth * 112);
        const grad = ctx.createLinearGradient(0, height * (.16 + depth * .08), 0, height);
        grad.addColorStop(0, `rgba(${tone + 80},${tone + 80},${tone + 80},${.23 + depth * .15})`);
        grad.addColorStop(.28, `rgba(${tone + 28},${tone + 28},${tone + 28},${.42 + depth * .13})`);
        grad.addColorStop(.72, `rgba(${tone},${tone},${tone},${.48 + depth * .1})`);
        grad.addColorStop(1, "rgba(5,5,5,.96)");
        ctx.fillStyle = grad; ctx.fill();
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const y = waveY(x, layer, phase);
          if (x === -step) ctx.moveTo(x, y); else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(235,235,235,${.18 + depth * .19})`;
        ctx.lineWidth = mobile ? 1.1 : 1.7; ctx.stroke();
        // A diffused highlight gives the broad crest a soft metallic sheen.
        if (!mobile && layer % 2 === 0) {
          ctx.save(); ctx.globalAlpha = .16; ctx.shadowColor = "rgba(240,240,240,.6)"; ctx.shadowBlur = 13;
          ctx.strokeStyle = "rgba(230,230,230,.35)"; ctx.lineWidth = 3; ctx.stroke(); ctx.restore();
        }
      }
    };
    const tick = time => {
      raf = 0;
      if (!visible || document.hidden) return;
      if (time - last < 1000 / fps) { raf = requestAnimationFrame(tick); return; }
      last = time;
      pointer.x += (target.x - pointer.x) * .075;
      pointer.y += (target.y - pointer.y) * .075;
      pointer.strength += (target.strength - pointer.strength) * .055;
      phase += mobile ? .008 : .011;
      draw(); raf = requestAnimationFrame(tick);
    };
    const start = () => { if (reduced) { draw(); return; } if (visible && !document.hidden && !raf) raf = requestAnimationFrame(tick); };
    const stop = () => { if (raf) cancelAnimationFrame(raf); raf = 0; };
    if (!mobile) {
      const onMove = e => {
        const rect = band.getBoundingClientRect();
        target.x = e.clientX - rect.left; target.y = e.clientY - rect.top; target.strength = 1;
      };
      const onLeave = () => { target.strength = 0; target.x = -1000; target.y = -1000; };
      band.addEventListener("pointermove", onMove, { passive: true });
      band.addEventListener("pointerleave", onLeave, { passive: true });
    }
    if ("IntersectionObserver" in window) {
      const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; visible ? start() : stop(); }, { rootMargin: "80px" });
      observer.observe(band);
    } else { visible = true; start(); }
    document.addEventListener("visibilitychange", () => document.hidden ? stop() : start());
    window.addEventListener("resize", resize, { passive: true });
    resize();
  }
  initAboutWave();

  // Dedicated About-page motion. This branch is inert on the homepage.
  function initAboutExperience() {
    const page = document.querySelector(".about-page");
    if (!page || !window.gsap || !window.ScrollTrigger || reduceMotion) return;
    gsap.registerPlugin(ScrollTrigger);

    const hero = page.querySelector(".ab-hero");
    const heroLines = gsap.utils.toArray(".ab-hero h1 span");
    gsap.fromTo(heroLines, { yPercent: 115, autoAlpha: 0 }, {
      yPercent: 0, autoAlpha: 1, duration: 1.15, stagger: .16,
      ease: "power4.out", delay: .12
    });
    gsap.fromTo(".ab-kicker, .ab-hero-top, .ab-hero-bottom", { y: 18, autoAlpha: 0 }, {
      y: 0, autoAlpha: 1, duration: .8, stagger: .12, ease: "power2.out", delay: .45
    });
    

    const reveal = (selector, options = {}) => {
      gsap.utils.toArray(selector).forEach((el, i) => {
        gsap.fromTo(el, { y: options.y || 34, autoAlpha: 0, ...(options.clip ? { clipPath: "inset(0 0 100% 0)" } : {}) }, {
          y: 0, autoAlpha: 1, ...(options.clip ? { clipPath: "inset(0 0 0% 0)" } : {}),
          duration: options.duration || .85, delay: options.stagger ? (i % options.stagger) * .08 : 0,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: options.start || "top 86%", once: true }
        });
      });
    };
    reveal(".ab-label, .ab-eyebrow", { y: 18 });
    reveal(".ab-origin-copy h2, .ab-section-head h2, .ab-collab-copy h2, .ab-belief h2, .ab-future h2", { y: 48, clip: true });
    reveal(".ab-origin-copy > p:not(.ab-eyebrow), .ab-section-head > p, .ab-collab-copy > p, .ab-inline-link", { y: 22, stagger: 3 });
    reveal(".ab-origin-index, .ab-cap-list article", { y: 28, stagger: 2 });
    reveal(".ab-principle", { y: 28, stagger: 2 });
    reveal(".ab-process-stages article", { y: 28, stagger: 4 });
    reveal(".ab-future-bottom", { y: 25 });

    const process = page.querySelector(".ab-process");
    const progress = page.querySelector(".ab-process-line i");
    const stages = gsap.utils.toArray(".ab-process-stages article");
    const mobile = window.matchMedia("(max-width: 760px)").matches;
    if (process && progress) {
      gsap.to(progress, {
        [mobile ? "height" : "width"]: "100%", ease: "none",
        scrollTrigger: {
          trigger: process, start: "top 68%", end: "bottom 70%", scrub: .45,
          onUpdate: self => {
            const active = Math.min(3, Math.floor(self.progress * 4));
            stages.forEach((stage, i) => stage.classList.toggle("is-active", i <= active));
          }
        }
      });
    }
    gsap.to(".ab-ring-one, .ab-ring-two, .ab-ring-three", {
      scale: 1.08, rotation: 12, ease: "none", stagger: .05,
      scrollTrigger: { trigger: ".ab-future", start: "top bottom", end: "bottom top", scrub: .8 }
    });
  }
  initAboutExperience();

})();


/* Collaboration logo rail: compositor-driven seamless marquee on mobile. */
(() => {
  const rail = document.querySelector(".clients .logos");
  if (!rail || rail.dataset.loopReady) return;
  rail.dataset.loopReady = "1";

  const originals = Array.from(rail.children);
  if (!originals.length) return;

  const track = document.createElement("div");
  track.className = "logos-track";
  originals.forEach(node => track.appendChild(node));

  originals.forEach(node => {
    const clone = node.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    clone.querySelectorAll("img").forEach(img => {
      img.alt = "";
      img.setAttribute("draggable", "false");
    });
    track.appendChild(clone);
  });
  rail.appendChild(track);

  let resumeTimer = 0;
  const pause = () => {
    rail.classList.add("is-user-interacting");
    window.clearTimeout(resumeTimer);
  };
  const resume = () => {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(() => {
      rail.classList.remove("is-user-interacting");
    }, 1100);
  };

  rail.addEventListener("pointerdown", pause, { passive: true });
  rail.addEventListener("pointerup", resume, { passive: true });
  rail.addEventListener("pointercancel", resume, { passive: true });
  rail.addEventListener("touchstart", pause, { passive: true });
  rail.addEventListener("touchend", resume, { passive: true });
  document.addEventListener("visibilitychange", () => {
    rail.classList.toggle("is-document-hidden", document.hidden);
  });
  window.addEventListener("pagehide", () => {
    window.clearTimeout(resumeTimer);
  }, { once: true });
})();
