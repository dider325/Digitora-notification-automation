(() => {
  "use strict";
  const root = document.querySelector(".services-page");
  if (!root) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const $ = (s, c=root) => c.querySelector(s);
  const $$ = (s, c=root) => [...c.querySelectorAll(s)];

  // Capability index preview.
  const rows = $$(".sv-cap-row");
  const preview = $(".sv-preview-art");
  const previewData = [
    ["DIGITAL<br>BY DESIGN.","WEBSITES / INTERACTION"],
    ["BUILT TO<br>BE KNOWN.","IDENTITY / DIRECTION"],
    ["FORM<br>IN MOTION.","CGI / VISUAL STORY"],
    ["SYSTEMS<br>THAT THINK.","AI / AUTOMATION"]
  ];
  rows.forEach((row,i) => {
    const activate = () => {
      rows.forEach(r => r.classList.remove("is-selected"));
      row.classList.add("is-selected");
      if (preview) preview.innerHTML = `<b>${previewData[i][0]}</b><small>${previewData[i][1]}</small>`;
    };
    row.addEventListener("mouseenter",activate);
    row.addEventListener("focus",activate);
    row.addEventListener("click",activate);
  });

  const laptops = $$(".sv-laptop");
  const showcase = $(".sv-showcase");
  if (!laptops.length || !showcase) return;

  const title = $(".sv-showcase-text h2");
  const desc = $(".sv-showcase-text>span");
  const eyebrow = $(".sv-showcase-text>p");
  const capabilities = $(".sv-showcase-text small");
  const progress = $(".sv-showcase-progress i");
  const data = [
    ["Digital Experiences","We shape thoughtful digital spaces that make brands clearer, more useful and more memorable.","DISCIPLINE","DESIGN · DEVELOPMENT · INTERACTION"],
    ["Brand & Identity","We build distinctive identities that give brands a clear, consistent and recognizable presence.","DISCIPLINE","IDENTITY · ART DIRECTION · SYSTEMS"],
    ["Creative & CGI","We create high-impact CGI ads and product visuals that make products impossible to ignore.","DISCIPLINE","CGI ADS · 3D · PRODUCT VISUALS"],
    ["AI & Automation","We connect intelligent tools and practical systems to make everyday work more efficient.","DISCIPLINE","WORKFLOWS · AI AGENTS · INTEGRATION"]
  ];

  // Keep the showcase usable without animation libraries or when reduced motion is requested.
  if (!window.gsap || !window.ScrollTrigger || reduced) {
    laptops.forEach((el,i) => {
      el.style.opacity = i===0 ? "1" : "0";
      el.style.visibility = i===0 ? "visible" : "hidden";
      el.style.transform = "translate(-50%,-50%)";
    });
    return;
  }

  gsap.registerPlugin(ScrollTrigger);
  let activeCopy = -1;
  const setCopy = index => {
    if (activeCopy === index) return;
    activeCopy = index;
    const d = data[index];
    gsap.to([title,desc,eyebrow,capabilities], {
      autoAlpha:0, y:7, duration:.13, overwrite:true,
      onComplete:() => {
        title.textContent=d[0]; desc.textContent=d[1];
        eyebrow.textContent=d[2]; capabilities.textContent=d[3];
        gsap.fromTo([title,desc,eyebrow,capabilities],
          {autoAlpha:0,y:7}, {autoAlpha:1,y:0,duration:.28,stagger:.02,overwrite:true});
      }
    });
  };

  const paint = value => {
    const p = gsap.utils.clamp(0,3,value);
    const nearest = Math.round(p);
    const mobile = window.matchMedia("(max-width: 620px)").matches;
    const offset = innerWidth * (mobile ? .61 : .49);
    const sideScale = mobile ? .48 : .68;
    laptops.forEach((el,i) => {
      const relative = i-p;
      const distance = Math.abs(relative);
      const sideMix = gsap.utils.clamp(0,1,distance);
      const scale = 1 - (1-sideScale)*sideMix;
      const opacity = gsap.utils.clamp(0,1,1.04-distance*.52);
      gsap.set(el,{
        xPercent:-50,yPercent:-50,x:relative*offset,y:0,
        scale,autoAlpha:opacity,
        filter:`brightness(${1-distance*.23}) blur(${Math.max(0,distance-.82)*1.3}px)`,
        zIndex:distance<.5?4:(distance<1.5?2:0),
        transformOrigin:"50% 50%"
      });
      el.style.visibility = opacity > .015 ? "visible" : "hidden";
    });
    setCopy(nearest);
    if(progress) gsap.set(progress,{scaleX:p/3});
  };

  // One shared PC-style pinned storytelling track on every device.
  // Four directional snap stops: Digital, Brand, CGI, then AI.
  const timeline = gsap.timeline({
    defaults:{ease:"none"},
    scrollTrigger:{
      trigger:showcase, start:"top top",
      end:()=>`+=${Math.round(window.innerHeight*3)}`,
      pin:true, pinSpacing:true, scrub:.32, anticipatePin:1,
      invalidateOnRefresh:true,
      snap:{
        snapTo:ScrollTrigger.snapDirectional([0,1/3,2/3,1]),
        duration:{min:.38,max:.68}, delay:.035,
        ease:"power3.inOut", inertia:false
      },
      onUpdate:self=>paint(self.progress*3),
      onRefresh:self=>paint(self.progress*3)
    }
  });
  timeline.addLabel("digital",0)
    .to({}, {duration:1}).addLabel("brand-identity",1)
    .to({}, {duration:1}).addLabel("creative-cgi",2)
    .to({}, {duration:1}).addLabel("ai-automation",3);
  paint(0);

  // Subtle reveals outside the pinned showcase.
  $$(".sv-hero h1 span").forEach((line,i)=>gsap.from(line,{
    yPercent:115,opacity:0,duration:1,ease:"power4.out",delay:.12+i*.12
  }));
  $$(".sv-cap-row").forEach(row=>gsap.from(row,{
    x:28,opacity:0,duration:.7,ease:"power3.out",
    scrollTrigger:{trigger:row,start:"top 88%",once:true}
  }));
  $$(".sv-detail").forEach(section=>{
    gsap.from(section.querySelectorAll(".sv-detail-heading,.sv-detail-copy"),{
      y:35,opacity:0,duration:.8,stagger:.12,ease:"power3.out",
      scrollTrigger:{trigger:section,start:"top 72%",once:true}
    });
    gsap.from(section.querySelector(".sv-detail-visual"),{
      clipPath:"inset(10% 0 10% 0)",opacity:.4,duration:1.1,ease:"power3.out",
      scrollTrigger:{trigger:section,start:"top 65%",once:true}
    });
  });
  const stages=$$(".sv-process-list article"), track=$(".sv-process-track i");
  stages.forEach(stage=>ScrollTrigger.create({
    trigger:stage,start:"top 68%",end:"bottom 40%",
    onEnter:()=>stage.classList.add("is-active"),
    onEnterBack:()=>stage.classList.add("is-active"),
    onLeave:()=>stage.classList.remove("is-active"),
    onLeaveBack:()=>stage.classList.remove("is-active")
  }));
  if(track) gsap.to(track,{scaleX:1,ease:"none",scrollTrigger:{
    trigger:".sv-process-list",start:"top 65%",end:"bottom 60%",scrub:true
  }});
  $$(".sv-connect-item").forEach((el,i)=>gsap.from(el,{
    y:25,opacity:0,duration:.6,delay:i*.08,
    scrollTrigger:{trigger:".sv-connection-art",start:"top 75%",once:true}
  }));
  window.digitoraRefreshScrollTriggers?.();
  if(document.fonts?.ready) document.fonts.ready.then(()=>window.digitoraRefreshScrollTriggers?.());
  
})();