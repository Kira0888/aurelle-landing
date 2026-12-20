document.documentElement.classList.add("js");

(function(){
  /* ====== ATENÇÃO: NÚMERO FICTÍCIO. TROCAR PELO WHATSAPP REAL (código do país + DDD + número, só dígitos) ====== */
  /* GEO: inserir dado real aqui (WhatsApp) */
  var WA_NUMBER = "5500000000000";
  /* Vídeos: hero (id "scene", atributo src) e seção de mídia (id "garden", atributo data-src). */

  document.querySelectorAll("[data-wa]").forEach(function(a){
    a.href = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(a.dataset.wa);
    a.target = "_blank"; a.rel = "noopener noreferrer";
  });


  /* ---------- frasco em SVG ---------- */
  function bottle(p, c1, c2, num, desc, dark){
    var g = function(n){ return p + "-" + n; };
    var glow = dark ? '#e9a94c' : '#171310', go_ = dark ? .35 : .6;
    return '<svg viewBox="0 0 300 520" role="img" aria-label="Frasco AURELLE No. ' + num + ', ' + desc + ', tampa dourada e rótulo creme" xmlns="http://www.w3.org/2000/svg">' +
    '<defs>' +
    '<linearGradient id="'+g("liq")+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="'+c1+'"/><stop offset="1" stop-color="'+c2+'"/></linearGradient>' +
    '<linearGradient id="'+g("sh")+'" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".5"/><stop offset=".15" stop-color="#000" stop-opacity="0"/><stop offset=".78" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".55"/></linearGradient>' +
    '<linearGradient id="'+g("au")+'" x1="0" x2="1"><stop offset="0" stop-color="#7a5b22"/><stop offset=".12" stop-color="#d6b65f"/><stop offset=".26" stop-color="#f0dc9c"/><stop offset=".4" stop-color="#b8943f"/><stop offset=".55" stop-color="#e3c673"/><stop offset=".7" stop-color="#a88337"/><stop offset=".86" stop-color="#d4b25a"/><stop offset="1" stop-color="#6e5120"/></linearGradient>' +
    '<linearGradient id="'+g("sp")+'" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".62"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<radialGradient id="'+g("sd")+'"><stop offset="0" stop-color="'+glow+'" stop-opacity="'+go_+'"/><stop offset="1" stop-color="'+glow+'" stop-opacity="0"/></radialGradient>' +
    '<pattern id="'+g("br")+'" width="2.6" height="6" patternUnits="userSpaceOnUse"><rect width="1" height="6" fill="#000" opacity=".1"/></pattern>' +
    '<linearGradient id="'+g("fd")+'" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient>' +
    '<mask id="'+g("m")+'" maskUnits="userSpaceOnUse" x="0" y="420" width="300" height="100"><rect x="0" y="420" width="300" height="100" fill="url(#'+g("fd")+')"/></mask>' +
    '<clipPath id="'+g("cb")+'"><rect x="58" y="170" width="184" height="250" rx="20"/></clipPath>' +
    '<clipPath id="'+g("cc")+'"><rect x="96" y="40" width="108" height="86" rx="10"/></clipPath>' +
    '</defs>' +
    '<ellipse cx="150" cy="424" rx="112" ry="13" fill="url(#'+g("sd")+')"/>' +
    '<ellipse cx="225" cy="430" rx="120" ry="8" fill="url(#'+g("sd")+')" opacity=".3"/>' +
    '<g mask="url(#'+g("m")+')" opacity="'+(dark?.2:.28)+'"><g transform="translate(0,840) scale(1,-1)"><rect x="58" y="170" width="184" height="250" rx="20" fill="url(#'+g("liq")+')"/><rect x="58" y="170" width="184" height="250" rx="20" fill="url(#'+g("sh")+')"/></g></g>' +
    '<g class="bob">' +
      '<rect x="58" y="170" width="184" height="250" rx="20" fill="url(#'+g("liq")+')"/>' +
      '<rect x="58" y="170" width="184" height="250" rx="20" fill="#fff" opacity=".13"/>' +
      '<rect x="67" y="188" width="166" height="222" rx="12" fill="url(#'+g("liq")+')"/>' +
      '<ellipse cx="150" cy="188" rx="83" ry="4" fill="#fff" opacity=".3"/>' +
      '<rect x="58" y="398" width="184" height="22" rx="10" fill="#fff" opacity=".16"/>' +
      '<rect x="58" y="170" width="184" height="250" rx="20" fill="url(#'+g("sh")+')"/>' +
      '<rect x="72" y="190" width="5" height="196" rx="2.5" fill="#fff" opacity=".35"/>' +
      '<rect x="224" y="196" width="2" height="180" rx="1" fill="#fff" opacity=".2"/>' +
      '<path d="M64 198 Q64 176 86 174" stroke="#fff" stroke-opacity=".45" stroke-width="2" fill="none"/>' +
      '<rect x="116" y="132" width="68" height="44" fill="url(#'+g("liq")+')"/>' +
      '<rect x="116" y="132" width="68" height="44" fill="url(#'+g("sh")+')"/>' +
      '<rect x="124" y="136" width="4" height="34" rx="2" fill="#fff" opacity=".3"/>' +
      '<rect x="106" y="122" width="88" height="14" rx="3" fill="url(#'+g("au")+')"/>' +
      '<rect x="106" y="122" width="88" height="14" rx="3" fill="url(#'+g("br")+')"/>' +
      '<rect x="106" y="135" width="88" height="2" fill="#000" opacity=".25"/>' +
      '<rect x="96" y="40" width="108" height="86" rx="10" fill="url(#'+g("au")+')"/>' +
      '<rect x="96" y="40" width="108" height="86" rx="10" fill="url(#'+g("br")+')"/>' +
      '<rect x="102" y="43" width="96" height="3" rx="1.5" fill="#fff" opacity=".5"/>' +
      '<rect x="96" y="104" width="108" height="22" rx="8" fill="#000" opacity=".12"/>' +
      '<g clip-path="url(#'+g("cc")+')"><g data-spec="110"><rect x="120" y="40" width="26" height="86" fill="url(#'+g("sp")+')" transform="skewX(-6)"/></g></g>' +
      '<g clip-path="url(#'+g("cb")+')"><g data-spec="150"><rect x="112" y="170" width="38" height="250" fill="url(#'+g("sp")+')" transform="skewX(-5)"/></g></g>' +
      '<rect x="88" y="252" width="124" height="104" fill="#f1e8d6"/>' +
      '<rect x="88" y="252" width="124" height="104" fill="url(#'+g("sh")+')" opacity=".35"/>' +
      '<rect x="93.5" y="257.5" width="113" height="93" fill="none" stroke="#b08d4a" stroke-width=".7"/>' +
      '<text x="150" y="288" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="400" font-size="15" letter-spacing="3.4" fill="#171310">AURELLE</text>' +
      '<line x1="132" y1="299" x2="168" y2="299" stroke="#b08d4a" stroke-width=".8"/>' +
      '<text x="150" y="326" text-anchor="middle" font-family="Fraunces,Georgia,serif" font-weight="360" font-size="22" fill="#171310">No. ' + num + '</text>' +
      '<text x="150" y="342" text-anchor="middle" font-family="Inter,sans-serif" font-size="6" letter-spacing="1.2" fill="#5a4f44">EAU DE PARFUM · 50 ML</text>' +
    '</g></svg>';
  }
  document.querySelectorAll("[data-bottle]").forEach(function(el){
    el.innerHTML = bottle(el.dataset.bottle, el.dataset.c1, el.dataset.c2, el.dataset.n, el.dataset.desc, el.dataset.dark);
  });

  var ING = {
    vanilla:'<path d="M18 132C32 92 27 52 52 8"/><path d="M23 132C38 92 33 52 56 10"/><path d="M36 134C54 94 50 54 74 16"/><path d="M41 134C59 94 55 54 77 18"/><path d="M62 124C80 104 90 82 88 56C70 70 62 98 62 124Z"/><path d="M62 124C74 100 82 80 88 56"/>',
    rose:'<path d="M28 60C28 28 72 28 72 60C72 88 28 88 28 60Z"/><path d="M28 60C34 74 52 80 72 60"/><path d="M36 56C38 38 62 38 64 56"/><path d="M43 52C45 43 57 43 57 52"/><path d="M50 84C48 102 52 118 50 136"/><path d="M50 106C66 98 76 100 80 92C70 86 56 92 50 106Z"/>',
    bergamot:'<circle cx="50" cy="82" r="34"/><circle cx="50" cy="82" r="26"/><path d="M50 56V108M24 82H76M32 64L68 100M68 64L32 100"/><path d="M50 48C50 40 52 34 56 30"/><path d="M56 32C70 22 84 26 88 34C76 40 64 38 56 32Z"/>'
  };
  document.querySelectorAll("[data-ing]").forEach(function(el){
    el.innerHTML = '<svg viewBox="0 0 100 140" aria-hidden="true">' + ING[el.dataset.ing] + '</svg>';
  });

  /* header */
  var hdr = document.getElementById("hdr");
  function hs(){ hdr.classList.toggle("solid", scrollY > 8); }
  addEventListener("scroll", hs, {passive:true}); hs();

  var burger = document.getElementById("burger"), mm = document.getElementById("mmenu");
  function setMenu(open){
    mm.classList.toggle("open", open);
    burger.setAttribute("aria-expanded", open);
    burger.setAttribute("aria-label", open ? "Fechar menu" : "Abrir menu");
    mm.setAttribute("aria-hidden", !open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  burger.addEventListener("click", function(){ setMenu(!mm.classList.contains("open")); });
  mm.querySelectorAll("a").forEach(function(a){ a.addEventListener("click", function(){ setMenu(false); }); });
  document.addEventListener("keydown", function(e){ if (e.key === "Escape" && mm.classList.contains("open")){ setMenu(false); burger.focus(); } });

  /* fade-up discreto */
  var fades = document.querySelectorAll(".fade");
  if ("IntersectionObserver" in window){
    var io = new IntersectionObserver(function(es){ es.forEach(function(e){ if (e.isIntersecting){ e.target.classList.add("in"); io.unobserve(e.target); } }); }, {rootMargin:"0px 0px -8% 0px"});
    fades.forEach(function(f){ io.observe(f); });
  } else fades.forEach(function(f){ f.classList.add("in"); });

  var reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var fine = matchMedia("(hover: hover) and (pointer: fine)").matches && matchMedia("(min-width: 901px)").matches;

  /* vídeos: hero em loop com fade nas pontas (fundo preto esconde a emenda); seção de mídia carrega sob demanda */
  var scene = document.getElementById("scene"), garden = document.getElementById("garden");
  scene.muted = true; garden.muted = true;
  if (reduce){ scene.removeAttribute("autoplay"); scene.pause(); }
  function loopFade(v){
    (function f(){
      if (v.duration){ var t = v.currentTime, d = v.duration, o = Math.min(1, t/.5, (d-t)/.5); v.style.opacity = Math.max(0, o).toFixed(3); }
      requestAnimationFrame(f);
    })();
  }
  if (!reduce) loopFade(scene);
  if ("IntersectionObserver" in window){
    new IntersectionObserver(function(es){
      es.forEach(function(e){
        if (e.isIntersecting){
          if (!garden.src && garden.dataset.src){ garden.src = garden.dataset.src; }
          if (!reduce) garden.play().catch(function(){});
        } else garden.pause();
      });
    }, {rootMargin:"200px"}).observe(garden.parentElement);
    new IntersectionObserver(function(es){
      es.forEach(function(e){ if (!reduce){ if (e.isIntersecting) scene.play().catch(function(){}); else scene.pause(); } });
    }).observe(scene.parentElement);
  }

  /* a cena reage ao scroll (só transform e opacidade); luz no vidro e inclinação (máx. 8°) seguem o mouse */
  var specs = Array.prototype.slice.call(document.querySelectorAll("[data-spec]"));
  var hero = document.getElementById("hero"), tilt = document.getElementById("tilt"), bstage = document.getElementById("bstage");
  var L = .5, tL = .5, rx = 0, ry = 0, tx = 0, ty = 0, inHero = false, raf = 0, P = 0;
  function scrollLight(){ return .5 + .45 * Math.sin(scrollY / 380); }
  function paint(){
    specs.forEach(function(s){ s.style.transform = "translateX(" + ((L - .5) * s.dataset.spec).toFixed(1) + "px)"; });
    tilt.style.transform = "rotateY(" + ry.toFixed(2) + "deg) rotateX(" + rx.toFixed(2) + "deg)";
  }
  function scrollScene(){
    if (reduce) return;
    P = Math.min(1, scrollY / innerHeight);
    scene.style.transform = "scale(" + (1 + P * .18).toFixed(3) + ")";
    bstage.style.translate = "0 " + (-P * 70).toFixed(1) + "px";
  }
  function tick(){
    raf = 0;
    var k = reduce ? 1 : .09;
    L += (tL - L) * k; rx += (tx - rx) * k; ry += (ty - ry) * k;
    paint();
    if (Math.abs(tL - L) > .002 || Math.abs(tx - rx) > .02 || Math.abs(ty - ry) > .02) raf = requestAnimationFrame(tick);
  }
  function kick(){ if (!raf) raf = requestAnimationFrame(tick); }
  addEventListener("scroll", function(){ scrollScene(); if (!inHero){ tL = scrollLight(); kick(); } }, {passive:true});
  tL = scrollLight(); L = tL; paint(); scrollScene();
  if (fine && !reduce){
    hero.addEventListener("mousemove", function(e){
      var r = hero.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
      inHero = true; tL = Math.min(1, Math.max(0, px));
      ty = (px - .5) * 16; tx = -(py - .5) * 16;
      kick();
    });
    hero.addEventListener("mouseleave", function(){ inHero = false; tx = ty = 0; tL = scrollLight(); kick(); });
  }
})();
