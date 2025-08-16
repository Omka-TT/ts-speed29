/* =========================
   Тема (Dark Mode Toggle)
   ========================= */
// Сохраняем выбор в localStorage
const root = document.documentElement;
const savedTheme = localStorage.getItem('theme');
if (savedTheme === 'dark') root.classList.add('dark');

document.querySelector('.toggle').addEventListener('click', () => {
  root.classList.toggle('dark');
  localStorage.setItem('theme', root.classList.contains('dark') ? 'dark' : 'light');
});

/* =========================
   Бургер-меню
   ========================= */
const burger = document.getElementById('burger');
const nav = document.getElementById('nav');
burger.addEventListener('click', () => {
  nav.classList.toggle('open');                   // открытие/закрытие
  burger.setAttribute('aria-expanded', nav.classList.contains('open'));
});
/* закрываем меню по клику на ссылку */
nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  nav.classList.remove('open');
  burger.setAttribute('aria-expanded', 'false');
}));

/* =========================
   IntersectionObserver анимации
   ========================= */
const elements = document.querySelectorAll('.animate');
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('show');
      observer.unobserve(entry.target);
    }
  });
}, { rootMargin: '0px 0px -10% 0px', threshold: 0.15 });
elements.forEach(el => observer.observe(el));

/* =========================
   Кнопка "Наверх"
   ========================= */
const toTop = document.getElementById('toTop');
const revealTopBtn = () => {
  if (window.scrollY > window.innerHeight * 0.6) {
    toTop.classList.add('show');
  } else {
    toTop.classList.remove('show');
  }
};
window.addEventListener('scroll', revealTopBtn);
toTop.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));

/* =========================
   Лайтбокс (без библиотек)
   ========================= */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightboxImg');
const lightboxClose = document.getElementById('lightboxClose');

document.querySelectorAll('.gallery__item').forEach(item => {
  item.addEventListener('click', e => {
    e.preventDefault();
    const href = item.getAttribute('href');
    lightboxImg.src = href;
    lightbox.classList.add('open');
    lightbox.setAttribute('aria-hidden', 'false');
  });
});
const closeLightbox = () => {
  lightbox.classList.remove('open');
  lightbox.setAttribute('aria-hidden', 'true');
  lightboxImg.removeAttribute('src');
};
lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeLightbox();
});
lightboxClose.addEventListener('click', closeLightbox);
window.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeLightbox();
});

/* =========================
   Год в футере
   ========================= */
document.getElementById('year').textContent = new Date().getFullYear();

/* =========================
   ПОДСКАЗКА: где править ссылки
   =========================
   - В секции #links у каждого .link-card есть href — вставьте свои.
   - В секции #contact у кнопок также href — замените на свои профили.
   - В футере иконки-ссылки — замените href.
   - Для изображений используйте заранее сжатые .webp.
*/
