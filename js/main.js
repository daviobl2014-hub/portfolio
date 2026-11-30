// 1. Encontra os elementos na página
const botao = document.querySelector('.hamburguer');
const menu = document.querySelector('#menu');
const links = document.querySelectorAll('.nav__link');

// 2. A função que abre ou fecha o menu
function alternarMenu(abrir) {
  botao.setAttribute('aria-expanded', abrir);
  botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('cabecalho__menu--aberto', abrir);
  document.body.classList.toggle('sem-rolagem', abrir);
}

// 3. Clique no botão ☰ / ✕: inverte o estado atual
botao.addEventListener('click', () => {
  const estaAberto = botao.getAttribute('aria-expanded') === 'true';
  alternarMenu(!estaAberto);
});

// 4. Clique em qualquer link do menu: fecha o menu
links.forEach((link) => {
  link.addEventListener('click', () => {
    alternarMenu(false);
  });
});

// 5. Tecla Esc: fecha o menu
document.addEventListener('keydown', (evento) => {
  if (evento.key === 'Escape') {
    alternarMenu(false);
  }
});
