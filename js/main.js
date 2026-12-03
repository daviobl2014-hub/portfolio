// 1. Encontra os elementos na página
const botao = document.querySelector('.hamburguer');
const menu = document.querySelector('#menu');
const links = document.querySelectorAll('.nav__link');

// 2. A função que abre ou fecha o menu
function alternarMenu(abrir) {
  botao.setAttribute('aria-expanded', abrir);
  botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
  menu.classList.toggle('cabecalho__menu--aberto', abrir);
  document.documentElement.classList.toggle('sem-rolagem', abrir);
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

//6. Cabeçalho compacto ao rolar
const cabecalho = document.querySelector('.cabecalho');
function atualizarCabecalho() {
  cabecalho.classList.toggle('cabecalho--compacto', window.scrollY > 50);
}

window.addEventListener('scroll', atualizarCabecalho);
atualizarCabecalho();

//7. Link ativo conforme a seção na tela
const secoes = document.querySelectorAll('main section[id]');

const observador = new IntersectionObserver(
  (entradas) => {
    entradas.forEach((entrada) => {
      if (entrada.isIntersecting) {
        const id = entrada.target.id;

        links.forEach((link) => {
          const ativo = link.getAttribute('href') === `#${id}`;
          link.classList.toggle('nav__link--ativo', ativo);
          ativo
            ? link.setAttribute('aria-current', 'true')
            : link.removeAttribute('aria-current');
        });
      }
    });
  },
  { rootMargin: '-50% 0px -50% 0px' },
);

secoes.forEach((secao) => observador.observe(secao));

//8. Carrossel de ferramentas: duplica os cards

const listaFerramentas = document.querySelector('.ferramentas__cards');

[...listaFerramentas.children].forEach((card) => {
  const copia = card.cloneNode(true);
  copia.classList.add('ferramentas__card--copia');
  copia.setAttribute('aria-hidden', 'true');
  listaFerramentas.appendChild(copia);
});

//9. Copiar e-mail
const botaoCopiar = document.querySelector('[data-copiar]');
const textoOriginal = botaoCopiar.textContent;

botaoCopiar.addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(botaoCopiar.dataset.copiar);
    botaoCopiar.textContent = 'E-mail copiado!';
    botaoCopiar.classList.add('botao--copiado');
  } catch {
    botaoCopiar.textContent = 'Não foi possível copiar';
  }

  setTimeout(() => {
    botaoCopiar.textContent = textoOriginal;
    botaoCopiar.classList.remove('botao--copiado');
  }, 2000);
});
