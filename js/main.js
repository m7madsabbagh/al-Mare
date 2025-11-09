
async function loadJSON(path){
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
      document.querySelector(a.getAttribute('href')).scrollIntoView({behavior:'smooth'});
    });
  });
}

document.addEventListener('DOMContentLoaded', async ()=>{
  try{
    const [menu, imgs] = await Promise.all([
      loadJSON('data/menu.json'),
      loadJSON('data/images.json')
    ]);
    renderMenu(menu);
    renderImages(imgs);

    // ✅ start slideshow (falls back if JSON key missing)
    startHeroSlideshow(
      (imgs && imgs.heroSlides) || [
        "assets/images/hero/hero-1.jpg",
        "assets/images/hero/hero-2.jpg"
      ]
    );
  }catch(e){ console.warn('Using defaults', e); }

  smoothNav();
});


function startHeroSlideshow(slides){
  const el = document.querySelector(".hero-slideshow");
  if (!el || !slides || !slides.length) return;

  let i = 0;
  const set = (src)=>{ el.style.backgroundImage = `url(${src})`; };

  // first image
  set(slides[0]);

  // cycle
  setInterval(()=>{
    el.classList.add("fade");
    setTimeout(()=>{
      i = (i + 1) % slides.length;
      set(slides[i]);
      el.classList.remove("fade");
    }, 450);
  }, 6000);
}



// Contact form — local demo (no backend). Replace with a real endpoint later.
function contactFormHandler(){
  const form = document.getElementById('contact-form');
  if(!form) return;
  const status = document.getElementById('contact-status');

  form.addEventListener('submit', async (e)=>{
    e.preventDefault();
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      // Local demo inbox so you can see it working immediately
      const inbox = JSON.parse(localStorage.getItem('almare_inbox') || '[]');
      inbox.push({ ...data, ts: new Date().toISOString() });
      localStorage.setItem('almare_inbox', JSON.stringify(inbox));

      status.textContent = 'Grazie! Your message has been successfully sent!';
      form.reset();

      // Want WhatsApp fallback? Uncomment the next line:
      // window.open(`https://wa.me/96171143914?text=${encodeURIComponent(data.name + ' — ' + data.message)}`);
    } catch (err) {
      status.textContent = 'Sorry, something went wrong. Please try WhatsApp or call.';
    }
  });
}

// ensure it runs
document.addEventListener('DOMContentLoaded', contactFormHandler);

