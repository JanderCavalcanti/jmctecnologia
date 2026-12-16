// Menu móvel
const toggle = document.querySelector('.nav-toggle');
const menu = document.getElementById('menu');

toggle.addEventListener('click', () => {
  const open = menu.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});

menu.querySelectorAll('a').forEach((link) =>
  link.addEventListener('click', () => {
    menu.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Ano atual no rodapé
document.getElementById('ano').textContent = new Date().getFullYear();

// Transições dos blocos: cada bloco aparece suavemente ao entrar na tela
(() => {
  const reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (reduzir || !('IntersectionObserver' in window)) return;

  const grupos = [
    '.hero-grid > div > *',
    '.section .container > .eyebrow',
    '.section .container > h2',
    '.cards > .card',
    '.about > div',
    '.values > li',
    '.steps > li',
    '.timeline > li',
    '.contact-grid > *',
  ];

  const blocos = [];
  grupos.forEach((seletor) => {
    let pai = null;
    let ordem = 0;
    document.querySelectorAll(seletor).forEach((el) => {
      // Itens irmãos entram em sequência, um logo depois do outro
      ordem = el.parentElement === pai ? ordem + 1 : 0;
      pai = el.parentElement;
      el.classList.add('reveal');
      el.style.setProperty('--reveal-delay', `${Math.min(ordem, 5) * 90}ms`);
      blocos.push(el);
    });
  });

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      const el = entrada.target;
      el.classList.add('is-visible');
      // Terminada a entrada, tira o atraso para o efeito de passar o mouse ficar imediato
      el.addEventListener('transitionend', () => {
        el.style.setProperty('--reveal-delay', '0ms');
        el.classList.add('pronto');
      }, { once: true });
      observador.unobserve(el);
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

  document.documentElement.classList.add('anima');
  blocos.forEach((el) => observador.observe(el));
})();
