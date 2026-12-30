// Troque aqui o número (com 55 + DDD) e a mensagem inicial do WhatsApp.
const WHATSAPP = '5571988348865';
const MENSAGEM = 'Oi, Thaise! Vi o seu site e quero saber mais sobre o acompanhamento.';

const link = (texto) => `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(texto)}`;

document.querySelectorAll('a.zap').forEach((a) => {
  a.href = link(MENSAGEM);
  a.target = '_blank';
  a.rel = 'noopener';
});

const form = document.getElementById('contato');
form.addEventListener('submit', (e) => {
  e.preventDefault();
  const nome = form.nome.value.trim();
  if (!nome) { form.nome.value = ''; form.reportValidity(); return; }
  const texto = `Oi, Thaise! Meu nome é ${nome} e meu objetivo é ${form.objetivo.value}. Quero saber mais sobre o acompanhamento.`;
  window.open(link(texto), '_blank', 'noopener');
});

const burger = document.querySelector('.burger');
const abrir = (v) => {
  document.body.classList.toggle('menu-aberto', v);
  burger.setAttribute('aria-expanded', v);
  burger.setAttribute('aria-label', v ? 'Fechar menu' : 'Abrir menu');
};
burger.addEventListener('click', () => abrir(!document.body.classList.contains('menu-aberto')));
document.querySelectorAll('#menu a').forEach((a) => a.addEventListener('click', () => abrir(false)));
document.addEventListener('keydown', (e) => { if (e.key === 'Escape') abrir(false); });

const io = new IntersectionObserver((itens) => itens.forEach((i) => {
  if (i.isIntersecting) { i.target.classList.add('ok'); io.unobserve(i.target); }
}), { rootMargin: '0px 0px -8% 0px' });
document.querySelectorAll('.sobe').forEach((el) => io.observe(el));

// O botão flutuante só aparece depois do topo.
new IntersectionObserver(([i]) => document.body.classList.toggle('rolou', !i.isIntersecting))
  .observe(document.querySelector('.hero-txt'));
