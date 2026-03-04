// Global brand variable (used in header/footer)
const brandName = 'DentAlex';
// optional logo file inside img/ folder
const logoPath = 'img/logo.png';

// Header template (global shared across pages)
const headerTemplate = `
  <div class="container header-inner">
    <a class="brand" href="index.html" id="brand-link"></a>
    <button id="nav-toggle" class="nav-toggle" aria-label="Abrir menú">☰</button>
    <button id="theme-toggle" class="theme-toggle" aria-label="Cambiar tema">🌙</button>
    <nav id="main-nav" class="main-nav" aria-label="Navegación principal"></nav>
    <a class="btnbasic btn-whatsapp" href="https://wa.me/5210000000000" target="_blank" rel="noopener">Contactame</a>
  </div>
`;

// Navigation template (shared across pages)
const navTemplate = `
  <ul>
    <li><a href="products.html">Servicios</a></li>
    <li><a href="pricing.html">Precios</a></li>
    <li><a href="testimonials.html">Testimonios</a></li>
    <li><a href="blog.html">Blog</a></li>
    <li><a href="about.html">Sobre nosotros</a></li>
  </ul>
`;
function updateBrand(){
  const headerBrand = document.getElementById('brand-link');
  if(headerBrand){
    if(logoPath){
      // show logo image and brand text alongside
      headerBrand.innerHTML = `
        <img src="${logoPath}" alt="${brandName}" />
        <span class="brand-text">${brandName}</span>
      `;
    } else {
      headerBrand.textContent = brandName;
    }
  }
  const footerBrand = document.getElementById('brand-footer');
  if(footerBrand) footerBrand.textContent = brandName;
}

function updateNav(){
  const nav = document.getElementById('main-nav');
  if(nav) nav.innerHTML = navTemplate;
}

function updateHeader(){
  const header = document.getElementById('site-header');
  if(header) header.innerHTML = headerTemplate;
}

// Theme functions (toggle handled after header injection)
function applyTheme(theme){
  document.documentElement.setAttribute('data-theme', theme);
  localStorage.setItem('theme', theme);
  updateThemeButton();
}
function updateThemeButton(){
  const themeToggleEl = document.getElementById('theme-toggle');
  if(!themeToggleEl) return;
  const theme = document.documentElement.getAttribute('data-theme');
  // Mostrar la luna cuando el tema es claro, y el sol cuando está en modo oscuro
  if(theme === 'light'){
    themeToggleEl.textContent = '🌙';
    themeToggleEl.setAttribute('aria-pressed','true');
  } else {
    themeToggleEl.textContent = '☀️';
    themeToggleEl.setAttribute('aria-pressed','false');
  }
}

// Rellenar año en el footer
const yearEl = document.getElementById('year');
if(yearEl) yearEl.textContent = new Date().getFullYear();

// Inyección global de header + nav + brand
updateHeader();
updateNav();
updateBrand();

// ahora que el header está en el DOM podemos inicializar controles
const navToggle = document.getElementById('nav-toggle');
const mainNav = document.getElementById('main-nav');
navToggle && navToggle.addEventListener('click', ()=>{
  mainNav.classList.toggle('open');
});

// inicializar tema (persistencia o preferencia del sistema)
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('theme') || (window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark');
applyTheme(savedTheme);
themeToggle && themeToggle.addEventListener('click', ()=>{
  const current = document.documentElement.getAttribute('data-theme');
  applyTheme(current === 'light' ? 'dark' : 'light');
});

// Smooth scroll para enlaces internos
document.querySelectorAll('a[href^="#"]').forEach(a=>{
  a.addEventListener('click', function(e){
    const target = document.querySelector(this.getAttribute('href'));
    if(target){
      e.preventDefault();
      target.scrollIntoView({behavior:'smooth', block:'start'});
      // cerrar menú móvil si está abierto
      if(mainNav.classList.contains('open')) mainNav.classList.remove('open');
    }
  });
});

// Manejo simple del formulario (simulación)
const form = document.getElementById('contact-form');
const msg = document.getElementById('form-msg');
form && form.addEventListener('submit', (e)=>{
  e.preventDefault();
  const data = new FormData(form);
  const email = data.get('email');
  msg.textContent = `Gracias, recibimos tu email: ${email}`;
  form.reset();
});

// Carrusel simple para productos
const carousel = document.querySelector('.product-carousel');
if(carousel){
  const slidesEl = carousel.querySelector('.slides');
  const slides = Array.from(carousel.querySelectorAll('.slide'));
  const prevBtn = carousel.querySelector('.carousel-control.prev');
  const nextBtn = carousel.querySelector('.carousel-control.next');
  const thumbs = Array.from(carousel.querySelectorAll('.thumb'));
  let idx = 0;

  function update(){
    slidesEl.style.transform = `translateX(-${idx * 100}%)`;
    thumbs.forEach(t=>t.classList.remove('active'));
    if(thumbs[idx]) thumbs[idx].classList.add('active');
  }

  prevBtn && prevBtn.addEventListener('click', ()=>{ idx = (idx-1+slides.length) % slides.length; update(); });
  nextBtn && nextBtn.addEventListener('click', ()=>{ idx = (idx+1) % slides.length; update(); });

  thumbs.forEach(t=> t.addEventListener('click', ()=>{ idx = Number(t.dataset.index || 0); update(); }));

  // Swipe support
  let startX = 0;
  let isTouch = false;
  slidesEl.addEventListener('touchstart', e=>{ isTouch=true; startX = e.touches[0].clientX; });
  slidesEl.addEventListener('touchend', e=>{ if(!isTouch) return; const dx = (e.changedTouches[0].clientX - startX); if(dx>40) idx = (idx-1+slides.length)%slides.length; else if(dx<-40) idx = (idx+1)%slides.length; update(); isTouch=false; });

  // Initialize
  update();
}

// Modal/lightbox para ver producto en detalle
const modal = document.getElementById('product-modal');
const modalImage = document.getElementById('modal-image');
const modalTitle = document.getElementById('modal-title');
const modalDesc = document.getElementById('modal-desc');
const modalClose = document.getElementById('modal-close');
const modalBackdrop = document.getElementById('modal-backdrop');
const modalPrevBtn = document.getElementById('modal-prev');
const modalNextBtn = document.getElementById('modal-next');

let modalSlides = [];
let modalIdx = 0;

function showModalAt(index){
  if(!modal) return;
  if(!modalSlides || modalSlides.length === 0) return;
  modalIdx = (index + modalSlides.length) % modalSlides.length;
  const item = modalSlides[modalIdx];
  if(!item || !item.src) return;
  modalImage.alt = item.alt || item.title || '';
  // title/desc are kept from the original product metadata (modalTitle/modalDesc set at open)

  const showModal = ()=>{
    modal.classList.add('open');
    modal.setAttribute('aria-hidden','false');
    document.documentElement.style.overflow = 'hidden';
    modalImage.onload = null;
  };
  modalImage.onload = ()=>{ showModal(); };
  modalImage.onerror = ()=>{ modalImage.alt = 'Imagen no disponible'; showModal(); };
  modalImage.src = item.src;
  // update prev/next button enabled state
  if(modalPrevBtn) modalPrevBtn.disabled = (modalSlides.length <= 1);
  if(modalNextBtn) modalNextBtn.disabled = (modalSlides.length <= 1);
}

function openModalFromSlide(slide){
  if(!modal) return;
  // Prefer per-product image set via data-images attribute on the slide
  // data-images can be a comma-separated list of image URLs
  const imagesAttr = slide.dataset.images;
  const title = slide.querySelector('.slide-info h3')?.textContent || '';
  const desc = slide.querySelector('.slide-info p')?.textContent || '';
  modalTitle.textContent = title;
  modalDesc.textContent = desc;

  if(imagesAttr){
    const urls = imagesAttr.split(',').map(s=>s.trim()).filter(Boolean);
    modalSlides = urls.map(u=>({src:u, alt:title, title, desc}));
    modalIdx = 0;
  } else {
    // fallback: single image from the slide
    const img = slide.querySelector('img');
    modalSlides = img ? [{src:img.src, alt:img.alt || title, title, desc}] : [];
    modalIdx = 0;
  }
  showModalAt(modalIdx);
}

function closeModal(){
  if(!modal) return;
  modal.classList.remove('open');
  modal.setAttribute('aria-hidden','true');
  document.documentElement.style.overflow = '';
}

// Abrir modal al pulsar 'Ver producto' dentro de una slide
document.querySelectorAll('.slide .btn-primary').forEach(btn=>{
  btn.addEventListener('click', function(e){
    // si el enlace lleva a contact, interceptamos y abrimos modal
    e.preventDefault();
    const slide = this.closest('.slide');
    if(slide) openModalFromSlide(slide);
  });
});

modalClose && modalClose.addEventListener('click', closeModal);
modalBackdrop && modalBackdrop.addEventListener('click', closeModal);
document.addEventListener('keydown', (e)=>{
  if(e.key === 'Escape') return closeModal();
  if(!modal || !modal.classList.contains('open')) return;
  if(e.key === 'ArrowLeft') showModalAt(modalIdx-1);
  if(e.key === 'ArrowRight') showModalAt(modalIdx+1);
});

modalPrevBtn && modalPrevBtn.addEventListener('click', ()=> showModalAt(modalIdx-1));
modalNextBtn && modalNextBtn.addEventListener('click', ()=> showModalAt(modalIdx+1));

// Swipe support inside modal to change images
if(modal){
  let mStartX = 0; let mIsTouch = false;
  modal.addEventListener('touchstart', e=>{ mIsTouch = true; mStartX = e.touches[0].clientX; });
  modal.addEventListener('touchend', e=>{ if(!mIsTouch) return; const dx = (e.changedTouches[0].clientX - mStartX); if(dx>40) showModalAt(modalIdx-1); else if(dx<-40) showModalAt(modalIdx+1); mIsTouch=false; });
}
