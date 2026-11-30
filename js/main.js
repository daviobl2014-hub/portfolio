const botao = document.querySelector('.hamburguer');
const menu = document.querySelector('#menu');

botao.addEventListener('click', () => {
  const estaAberto = botao.getAttribute('aria-expanded') === 'true';
  const novoEstado = !estaAberto;

  botao.setAttribute('aria-expanded', novoEstado);
  botao.setAttribute('aria-label', novoEstado ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('nav--aberto', novoEstado);
});
