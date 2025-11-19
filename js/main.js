
 /*async function loadJSON(path){
  const res = await fetch(path);
  return await res.json();
}
function money(v){ return `${parseFloat(v).toString()}$`; }


function renderMenu(menu){
  const root = document.querySelector('#menu-root');
  root.innerHTML = '';
  Object.entries(menu).forEach(([category, items]) => {
    const sec = document.createElement('div');
    sec.className = 'category';
    sec.innerHTML = `<h3>${category}</h3>`;
    const list = document.createElement('div');
    list.className = 'menu-items';
    items.forEach(it => {
      const name = document.createElement('div');
      name.className = 'item-name';
      name.innerHTML = `<span class='item-code'>${it.code || ''}</span> ${it.name} ${it.note ? `<span class='small'>— ${it.note}</span>`:''}`;
      const price = document.createElement('div');
      price.className = 'item-price';
      price.textContent = money(it.price);
      list.appendChild(name);
      list.appendChild(price);
    });
    sec.appendChild(list);
    root.appendChild(sec);
  });
}


function renderImages(imgs){
  const hero = document.querySelector('.hero');
  if (imgs.hero){
    hero.style.backgroundImage = `linear-gradient(rgba(13,27,42,.35), rgba(13,27,42,.35)), url('${imgs.hero}')`;
  }
  const sigRoot = document.querySelector('#signature-root');
  sigRoot.innerHTML='';
  (imgs.signature || []).slice(0,3).forEach((src, i) => {
    const card = document.createElement('div');
    card.className = 'card';
    card.innerHTML = `<img src='${src}' alt='Signature ${i+1}'><h4 style="margin:12px 0 6px">Signature ${i+1}</h4><p class='small'>House favorite from our coastal kitchen.</p>`;
    sigRoot.appendChild(card);
  });
  const g = document.querySelector('#gallery-root');
  g.innerHTML='';
  (imgs.gallery||[]).forEach((src)=>{
    const im = document.createElement('img');
    im.src = src; im.alt = 'al Mare';
    g.appendChild(im);
  });
}

function smoothNav(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      const target = document.querySelector(a.getAttribute('href'));
      if (!target) return;
      target.scrollIntoView({behavior:'smooth'});

      if (a.hasAttribute('data-drawer-link')) closeDrawer();
    });
  });
}

function startHeroSlideshow(slides){
  const el = document.querySelector(".hero-slideshow");
  if (!el || !slides || !slides.length) return;

  let i = 0;
  const set = (src)=>{ el.style.backgroundImage = `url(${src})`; };

  set(slides[0]);
  setInterval(()=>{
    el.classList.add("fade");
    setTimeout(()=>{
      i = (i + 1) % slides.length;
      set(slides[i]);
      el.classList.remove("fade");
    }, 450);
  }, 6000);
}

function contactFormHandler(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const status = document.getElementById('contact-status');

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const inbox = JSON.parse(localStorage.getItem('almare_inbox') || '[]');
      inbox.push({ ...data, ts: new Date().toISOString() });
      localStorage.setItem('almare_inbox', JSON.stringify(inbox));

      status.textContent = 'Grazie! Your message has been successfully sent!';
      form.reset();
    } catch (err) {
      status.textContent = 'Sorry, something went wrong. Please try WhatsApp or call.';
    }
  });
}

// ADDED: Drawer logic
const drawer = {
  el: null, scrim: null, btn: null,
  init(){
    this.el = document.getElementById('drawer');
    this.scrim = document.getElementById('scrim');
    this.btn = document.getElementById('menu-toggle');
    if(!this.el || !this.btn || !this.scrim) return;

    this.btn.addEventListener('click', ()=> {
      const open = this.btn.getAttribute('aria-expanded') === 'true';
      if (open) closeDrawer(); else openDrawer();
    });
    this.scrim.addEventListener('click', closeDrawer);
    window.addEventListener('keydown', (e)=>{
      if (e.key === 'Escape') closeDrawer();
    });
  }
};

function openDrawer(){
  const el = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const btn = document.getElementById('menu-toggle');
  if(!el || !scrim || !btn) return;

  el.classList.add('open');
  el.setAttribute('aria-hidden','false');
  scrim.hidden = false;
  document.body.classList.add('no-scroll');
  btn.setAttribute('aria-expanded','true');
}
function closeDrawer(){
  const el = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const btn = document.getElementById('menu-toggle');
  if(!el || !scrim || !btn) return;

  el.classList.remove('open');
  el.setAttribute('aria-hidden','true');
  scrim.hidden = true;
  document.body.classList.remove('no-scroll');
  btn.setAttribute('aria-expanded','false');
}

// INIT
document.addEventListener('DOMContentLoaded', async ()=>{
  try{
    const [menu, imgs] = await Promise.all([
      loadJSON('data/menu.json'),
      loadJSON('data/images.json')
    ]);
    renderMenu(menu);
    renderImages(imgs);

    startHeroSlideshow(
      (imgs && imgs.heroSlides) || [
        "assets/images/hero/hero-1.jpg",
        "assets/images/hero/hero-2.jpg"
      ]
    );
  }catch(e){ console.warn('Using defaults', e); }

  drawer.init();     
  smoothNav();
  contactFormHandler();
});


(function initDrawer(){
  const drawer = document.getElementById('drawer');
  const btn = document.getElementById('hamburger');
  const closeBtn = document.getElementById('drawerClose');
  const scrim = document.getElementById('drawerScrim');

  if(!drawer || !btn) return;

  const open = () => {
    drawer.classList.add('is-open');
    drawer.setAttribute('aria-hidden', 'false');
    btn.setAttribute('aria-expanded', 'true');
    document.documentElement.style.overflow = 'hidden'; // prevent body scroll
  };

  const close = () => {
    drawer.classList.remove('is-open');
    drawer.setAttribute('aria-hidden', 'true');
    btn.setAttribute('aria-expanded', 'false');
    document.documentElement.style.overflow = ''; // restore scroll
  };

  btn.addEventListener('click', open);
  closeBtn?.addEventListener('click', close);
  scrim?.addEventListener('click', close);

  document.addEventListener('keydown', (e)=>{
    if(e.key === 'Escape' && drawer.classList.contains('is-open')) close();
  });

  drawer.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', ()=>{
      close();
      const target = document.querySelector(a.getAttribute('href'));
      if(target) target.scrollIntoView({behavior:'smooth'});
    });
  });
})();
*/

// ---------- Utilities ----------
async function loadJSON(path){ const res = await fetch(path); return await res.json(); }
function money(v){ return `${parseFloat(v).toString()}$`; }

// ---------- Menu Renderer (used only where #menu-root exists) ----------
function renderMenu(menu){
  const root = document.querySelector('#menu-root');
  if (!root) return;
  root.innerHTML = '';
  Object.entries(menu).forEach(([category, items]) => {
    const sec = document.createElement('div');
    sec.className = 'category';
    sec.innerHTML = `<h3>${category}</h3>`;
    const list = document.createElement('div');
    list.className = 'menu-items';
    items.forEach(it => {
      const name = document.createElement('div');
      name.className = 'item-name';
      name.innerHTML = `<span class='item-code'>${it.code || ''}</span> ${it.name} ${it.note ? `<span class='small'>— ${it.note}</span>`:''}`;
      const price = document.createElement('div');
      price.className = 'item-price';
      price.textContent = money(it.price);
      list.appendChild(name);
      list.appendChild(price);
    });
    sec.appendChild(list);
    root.appendChild(sec);
  });
}

// ---------- Images / Hero ----------
function startHeroSlideshow(slides){
  const el = document.querySelector(".hero-slideshow");
  if (!el || !slides || !slides.length) return;
  let i = 0;
  const set = (src)=>{ el.style.backgroundImage = `url(${src})`; };
  set(slides[0]);
  setInterval(()=>{
    el.classList.add("fade");
    setTimeout(()=>{
      i = (i + 1) % slides.length;
      set(slides[i]);
      el.classList.remove("fade");
    }, 450);
  }, 6000);
}

// ---------- Nav Smooth Scroll ----------
function smoothNav(){
  document.querySelectorAll('a[href^="#"]').forEach(a=>{
    a.addEventListener('click', (e)=>{
      const href = a.getAttribute('href');
      const samePageAnchor = href && href.startsWith('#');
      if (!samePageAnchor) return; // let normal navigation happen
      e.preventDefault();
      const target = document.querySelector(href);
      if (!target) return;
      target.scrollIntoView({behavior:'smooth'});
      if (a.hasAttribute('data-drawer-link')) closeDrawer();
    });
  });
}

// ---------- Drawer ----------
const drawer = {
  el: null, scrim: null, btn: null,
  init(){
    this.el = document.getElementById('drawer');
    this.scrim = document.getElementById('scrim');
    this.btn = document.getElementById('menu-toggle');
    if(!this.el || !this.btn || !this.scrim) return;
    this.btn.addEventListener('click', ()=> {
      const open = this.btn.getAttribute('aria-expanded') === 'true';
      if (open) closeDrawer(); else openDrawer();
    });
    this.scrim.addEventListener('click', closeDrawer);
    window.addEventListener('keydown', (e)=>{ if (e.key === 'Escape') closeDrawer(); });
  }
};

function openDrawer(){
  const el = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const btn = document.getElementById('menu-toggle');
  if(!el || !scrim || !btn) return;
  el.classList.add('open');
  el.setAttribute('aria-hidden','false');
  scrim.hidden = false;
  document.body.classList.add('no-scroll');
  btn.setAttribute('aria-expanded','true');
}

function closeDrawer(){
  const el = document.getElementById('drawer');
  const scrim = document.getElementById('scrim');
  const btn = document.getElementById('menu-toggle');
  if(!el || !scrim || !btn) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden','true');
  scrim.hidden = true;
  document.body.classList.remove('no-scroll');
  btn.setAttribute('aria-expanded','false');
}

// ---------- INIT ----------
document.addEventListener('DOMContentLoaded', async ()=>{
  // header bits
  drawer.init();
  smoothNav();

  // Only home page has slideshow
  if (document.querySelector('.hero-slideshow')) {
    try {
      const imgs = await (await fetch('data/images.json')).json();
      startHeroSlideshow(imgs.heroSlides || [
        "assets/images/hero/hero-1.jpg",
        "assets/images/hero/hero-3-2.jpg"
      ]);
    } catch(e){ /* ignore, no slideshow fallback */ }
  }
});
