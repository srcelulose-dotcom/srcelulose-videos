/* Sr. Celulose — bolinha de vídeo nas páginas de produto
   Para incluir um vídeo novo: adicione o produto em SR_VIDEOS (o nome vem do endereço da página,
   depois de /produtos/) e suba os arquivos .mp4 na pasta videos/. */
(function () {
  if (window.__srBolinha) return; window.__srBolinha = true;

  var BASE = (document.currentScript && document.currentScript.src.replace(/[^/]*$/, '')) || '';
  var WHATS = '5512991468998';

  var SR_VIDEOS = {
    'painel-decorativo-bananeiras-passaros-tropicais-oasis': [
      { video: 'videos/oasis.mp4', previa: 'videos/oasis-previa.mp4', capa: 'videos/oasis.jpg',
        titulo: 'Oásis na sala', texto: 'Um passeio pela floresta tropical, sem sair de casa' }
    ],
    'painel-decorativo-costa-mediterranea-oasis': [
      { video: 'videos/costa.mp4', previa: 'videos/costa-previa.mp4', capa: 'videos/costa.jpg',
        titulo: 'Fim de tarde no Mediterrâneo', texto: 'A mesa posta, o mar ao fundo, a luz dourada entrando' }
    ],
    'painel-decorativo-jardim-pergola-pavao-oasis': [
      { video: 'videos/pergola.mp4', previa: 'videos/pergola-previa.mp4', capa: 'videos/pergola.jpg',
        titulo: 'Primavera na sala de jantar', texto: 'Um jardim de vila italiana, com pérgola florida e pavão branco' }
    ],
    'painel-decorativo-araucarias-montanhas-oasis': [
      { video: 'videos/araucarias.mp4', previa: 'videos/araucarias-previa.mp4', capa: 'videos/araucarias.jpg',
        titulo: 'Amanhecer na serra', texto: 'Araucárias imponentes e montanhas em névoa, aquecendo a sala' }
    ],
    'papel-de-parede-copas-de-arvores-camargue-marburg': [
      { video: 'videos/camargue.mp4', previa: 'videos/camargue-previa.mp4', capa: 'videos/camargue.jpg',
        titulo: 'Camargue de pertinho', texto: 'A trama, o brilho e as cores das copas de árvores, como se você tocasse o papel' }
    ]
  };

  var m = location.pathname.match(/\/produtos\/([^/]+)/);
  if (!m) return;
  var CLIPS = SR_VIDEOS[decodeURIComponent(m[1])];
  if (!CLIPS || !CLIPS.length) return;

  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  function track(ev, extra) { try { (window.dataLayer = window.dataLayer || []).push(Object.assign({ event: ev, sr_produto: m[1] }, extra || {})); } catch (e) {} }

  var css = '' +
  '.srb{position:fixed;bottom:56px;left:18px;z-index:2147483000;display:flex;align-items:center;gap:10px;background:none;border:0;padding:0;margin:0;cursor:pointer;color:#2b2622;font:500 14px/1.2 inherit;opacity:0;transform:translateY(30px) scale(.6);transition:opacity .5s,transform .7s cubic-bezier(.2,1.4,.4,1);-webkit-tap-highlight-color:transparent}' +
  '.srb.in{opacity:1;transform:none}.srb.hide{opacity:0;transform:scale(.8);pointer-events:none;transition:opacity .25s,transform .25s}' +
  '.srb-rw{position:relative;width:80px;height:80px;flex:none;animation:srbBr 4s ease-in-out infinite}@keyframes srbBr{50%{transform:scale(1.04)}}' +
  '.srb-arc{position:absolute;inset:0;border-radius:50%;background:conic-gradient(#9c7b45 calc(var(--p,0)*1%),rgba(156,123,69,.22) 0);-webkit-mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px));mask:radial-gradient(farthest-side,transparent calc(100% - 2.5px),#000 calc(100% - 2px))}' +
  '.srb-ring{position:absolute;inset:5px;border-radius:50%;overflow:hidden;isolation:isolate;-webkit-mask-image:-webkit-radial-gradient(white,black);background:#e9e3da;box-shadow:0 10px 28px rgba(30,22,14,.25);transition:transform .35s}' +
  '.srb:hover .srb-ring{transform:scale(1.08)}' +
  '.srb-ring video{width:100%;height:100%;object-fit:cover;display:block;border-radius:50%}' +
  '.srb-play{position:absolute;inset:5px;border-radius:50%;display:flex;align-items:center;justify-content:center;background:rgba(20,15,10,.18);pointer-events:none;transition:opacity .4s}.srb:hover .srb-play{opacity:0}' +
  '.srb-rip{position:absolute;inset:0;border-radius:50%;border:1.5px solid #9c7b45;opacity:0;pointer-events:none}.srb-rip.go{animation:srbRip 1.6s ease-out 2}@keyframes srbRip{0%{transform:scale(1);opacity:.8}100%{transform:scale(1.55);opacity:0}}' +
  '.srb-lbl{display:flex;align-items:center;overflow:hidden;background:#fff;border-radius:22px;box-shadow:0 0 0 1px #e8e2da,0 6px 18px rgba(30,22,14,.12);max-width:0;opacity:0;transition:max-width .7s cubic-bezier(.3,.9,.3,1),opacity .4s}' +
  '.srb.in .srb-lbl{max-width:220px;opacity:1;transition-delay:.5s}' +
  '.srb-lbl svg{flex:none;margin-left:12px}.srb-tx{display:grid}.srb-tx span{grid-area:1/1;padding:8px 16px 8px 8px;white-space:nowrap;transition:transform .5s,opacity .5s}' +
  '.srb-tx span.out{transform:translateY(-100%);opacity:0}.srb-tx span.nx{transform:translateY(100%);opacity:0}' +
  '.srm{position:fixed;inset:0;z-index:2147483001;display:none;align-items:center;justify-content:center;background:rgba(18,14,10,0);padding:16px;transition:background .45s}' +
  '.srm.open{display:flex}.srm.show{background:rgba(18,14,10,.7);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px)}' +
  '.srm-p{position:relative;height:min(86vh,760px);aspect-ratio:9/16;max-width:100%;border-radius:12px;overflow:hidden;background:#111;box-shadow:0 30px 80px rgba(0,0,0,.45);clip-path:circle(38px at var(--cx,50%) var(--cy,90%));transition:clip-path .6s cubic-bezier(.6,0,.2,1)}' +
  '.srm.show .srm-p{clip-path:circle(400% at var(--cx,50%) var(--cy,90%))}' +
  '.srm-p video{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;display:block;transition:opacity .45s}.srm-p video.off{opacity:0}' +
  '.srm-bars{position:absolute;top:10px;left:12px;right:12px;display:flex;gap:4px;z-index:2}.srm-bars div{flex:1;height:2px;background:rgba(255,255,255,.3);border-radius:2px;overflow:hidden}.srm-bars i{display:block;height:100%;width:0;background:#fff}' +
  '.srm-tap{position:absolute;top:60px;bottom:170px;left:0;right:0;display:flex;z-index:1}.srm-tap button{flex:1;background:none;border:0;cursor:pointer}' +
  '.srm-b{position:absolute;top:22px;width:44px;height:44px;border-radius:50%;border:0;background:rgba(0,0,0,.35);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;z-index:2;padding:0}.srm-x{right:12px}.srm-s{right:62px}' +
  '.srm-cap{position:absolute;left:0;right:0;bottom:0;padding:70px 20px 20px;background:linear-gradient(transparent,rgba(0,0,0,.72));color:#fff;z-index:2;text-align:left}' +
  '.srm-cap b{display:block;font-size:24px;font-weight:600;line-height:1.15}.srm-cap span{font-size:14px;opacity:.85}' +
  '.srm-row{display:flex;gap:8px;margin-top:14px;flex-wrap:wrap}.srm-row a{flex:1;min-height:44px;display:flex;align-items:center;justify-content:center;border-radius:2px;font-weight:500;font-size:15px;text-decoration:none;white-space:nowrap;padding:0 14px}' +
  '.srm-a1{background:#fff;color:#2b2622!important}.srm-a2{border:1px solid rgba(255,255,255,.7);color:#fff!important}' +
  '@media(max-width:600px){.srb{bottom:56px;left:12px}.srb-rw{width:68px;height:68px}}' +
  '@media(prefers-reduced-motion:reduce){.srb,.srb-ring,.srm,.srm-p,.srb-lbl,.srb-tx span{transition:none!important}.srb-rw{animation:none}.srb-rip{display:none}}';

  var OFF = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 9l5 6M22 9l-5 6"/></svg>';
  var ON = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M17 8a6 6 0 0 1 0 8M19.5 5.5a9.5 9.5 0 0 1 0 13"/></svg>';

  function el(tag, cls, html) { var e = document.createElement(tag); if (cls) e.className = cls; if (html) e.innerHTML = html; return e; }
  function u(p) { return /^https?:/.test(p) ? p : BASE + p; }

  function start() {
    var st = el('style'); st.textContent = css; document.head.appendChild(st);
    var nome = (document.querySelector('h1') || {}).textContent || 'este produto';
    nome = nome.trim();

    /* bolinha */
    var b = el('button', 'srb'); b.type = 'button'; b.setAttribute('aria-label', 'Ver vídeo do produto na parede');
    b.innerHTML = '<span class="srb-rw"><span class="srb-arc"></span><span class="srb-ring"><video muted playsinline autoplay preload="none"></video></span>' +
      '<span class="srb-play"><svg width="22" height="22" viewBox="0 0 24 24" fill="#fff"><path d="M8 5.5v13l11-6.5z"/></svg></span><span class="srb-rip"></span></span>' +
      '<span class="srb-lbl"><svg width="16" height="16" viewBox="0 0 24 24"><circle cx="12" cy="12" r="11" fill="#9c7b45"/><path d="M10 8l6 4-6 4z" fill="#fff"/></svg><span class="srb-tx"><span>Ver na parede</span></span></span>';
    document.body.appendChild(b);
    var bv = b.querySelector('video'), arc = b.querySelector('.srb-arc'), rip = b.querySelector('.srb-rip'), tx = b.querySelector('.srb-tx');
    var bi = 0;
    function bubbleClip(i) { bi = i; var c = CLIPS[i]; bv.src = u(c.previa || c.video); bv.loop = CLIPS.length === 1; var pr = bv.play(); if (pr && pr.catch) pr.catch(function () {}); }
    bv.addEventListener('timeupdate', function () { arc.style.setProperty('--p', (bv.currentTime / (bv.duration || 1) * 100).toFixed(1)); });
    bv.addEventListener('ended', function () { bubbleClip((bi + 1) % CLIPS.length); });

    /* player */
    var mo = el('div', 'srm'); mo.setAttribute('role', 'dialog'); mo.setAttribute('aria-modal', 'true'); mo.setAttribute('aria-label', 'Vídeo do produto');
    mo.innerHTML = '<div class="srm-p"><video playsinline muted preload="none"></video><video class="off" playsinline muted preload="none"></video>' +
      '<div class="srm-bars">' + CLIPS.map(function () { return '<div><i></i></div>'; }).join('') + '</div>' +
      '<div class="srm-tap"><button type="button" aria-label="Vídeo anterior"></button><button type="button" aria-label="Próximo vídeo"></button></div>' +
      '<button class="srm-b srm-s" type="button" aria-label="Ligar som">' + OFF + '</button>' +
      '<button class="srm-b srm-x" type="button" aria-label="Fechar"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 6l12 12M18 6L6 18"/></svg></button>' +
      '<div class="srm-cap"><b></b><span></span><div class="srm-row"><a class="srm-a1" href="#">Comprar</a><a class="srm-a2" target="_blank" rel="noopener">Falar com especialista</a></div></div></div>';
    document.body.appendChild(mo);
    var pl = mo.querySelector('.srm-p'), vids = mo.querySelectorAll('.srm-p > video'), fills = mo.querySelectorAll('.srm-bars i');
    var snd = mo.querySelector('.srm-s'), cap = mo.querySelector('.srm-cap');
    mo.querySelector('.srm-a2').href = 'https://wa.me/' + WHATS + '?text=' + encodeURIComponent('Olá! Vi o vídeo do ' + nome + ' no site e quero saber mais.');
    var cur = 0, front = 0, muted = true, isOpen = false;

    function show(i) {
      if (i < 0) i = 0; if (i >= CLIPS.length) { close(); return; }
      cur = i; var c = CLIPS[i], nv = vids[1 - front], ov = vids[front];
      nv.src = u(c.video); if (c.capa) nv.poster = u(c.capa); nv.muted = muted;
      var pr = nv.play(); if (pr && pr.catch) pr.catch(function () {});
      nv.classList.remove('off'); ov.classList.add('off'); ov.pause(); front = 1 - front;
      for (var k = 0; k < fills.length; k++) fills[k].style.width = k < i ? '100%' : '0';
      cap.querySelector('b').textContent = c.titulo || ''; cap.querySelector('span').textContent = c.texto || '';
    }
    for (var j = 0; j < vids.length; j++) (function (v) {
      v.addEventListener('timeupdate', function () { if (v === vids[front]) fills[cur].style.width = (v.currentTime / (v.duration || 1) * 100) + '%'; });
      v.addEventListener('ended', function () { if (v === vids[front]) show(cur + 1); });
    })(vids[j]);

    function open() {
      var r = b.querySelector('.srb-ring').getBoundingClientRect(); isOpen = true;
      mo.classList.add('open'); var p = pl.getBoundingClientRect();
      pl.style.setProperty('--cx', (r.left + r.width / 2 - p.left) + 'px'); pl.style.setProperty('--cy', (r.top + r.height / 2 - p.top) + 'px');
      b.classList.add('hide'); show(bi);
      requestAnimationFrame(function () { requestAnimationFrame(function () { mo.classList.add('show'); }); });
      mo.querySelector('.srm-x').focus(); track('sr_video_aberto');
    }
    function close() {
      mo.classList.remove('show'); isOpen = false; vids[0].pause(); vids[1].pause();
      setTimeout(function () { mo.classList.remove('open'); b.classList.remove('hide'); }, reduce ? 0 : 450);
    }
    b.addEventListener('click', open);
    mo.querySelector('.srm-x').addEventListener('click', close);
    var taps = mo.querySelectorAll('.srm-tap button');
    taps[0].addEventListener('click', function () { show(cur - 1); });
    taps[1].addEventListener('click', function () { show(cur + 1); });
    mo.addEventListener('click', function (e) { if (e.target === mo) close(); });
    document.addEventListener('keydown', function (e) { if (!isOpen) return; if (e.key === 'Escape') close(); if (e.key === 'ArrowRight') show(cur + 1); if (e.key === 'ArrowLeft') show(cur - 1); });
    snd.addEventListener('click', function () { muted = !muted; vids[0].muted = vids[1].muted = muted; snd.innerHTML = muted ? OFF : ON; snd.setAttribute('aria-label', muted ? 'Ligar som' : 'Desligar som'); });
    var sy = null;
    pl.addEventListener('pointerdown', function (e) { sy = e.clientY; });
    pl.addEventListener('pointerup', function (e) { if (sy !== null && e.clientY - sy > 90) close(); sy = null; });
    mo.querySelector('.srm-a1').addEventListener('click', function (e) {
      e.preventDefault(); close(); track('sr_video_comprar');
      var btn = document.querySelector('.js-addtocart, [data-store="product-buy-button"], form.js-product-form [type="submit"]');
      if (btn) setTimeout(function () { btn.scrollIntoView({ behavior: 'smooth', block: 'center' }); }, 300);
    });
    mo.querySelector('.srm-a2').addEventListener('click', function () { track('sr_video_whatsapp'); });

    /* etiqueta alternando */
    var texts = ['Ver na parede', CLIPS.length > 1 ? CLIPS.length + ' vídeos do ambiente' : 'Assista ao vídeo'], ti = 0;
    setInterval(function () {
      if (isOpen) return; ti = (ti + 1) % texts.length;
      var old = tx.querySelector('span'), n = el('span', 'nx'); n.textContent = texts[ti]; tx.appendChild(n);
      requestAnimationFrame(function () { requestAnimationFrame(function () { old.classList.add('out'); n.classList.remove('nx'); }); });
      setTimeout(function () { if (old.parentNode) old.parentNode.removeChild(old); }, 600);
    }, 5000);
    function ripple() { if (reduce || isOpen) return; rip.classList.remove('go'); void rip.offsetWidth; rip.classList.add('go'); }

    bubbleClip(0);
    setTimeout(function () { b.classList.add('in'); setTimeout(ripple, 800); }, reduce ? 0 : 1200);
    setInterval(ripple, 12000);
  }

  if (document.readyState === 'complete') start();
  else window.addEventListener('load', function () { setTimeout(start, 300); });
})();
