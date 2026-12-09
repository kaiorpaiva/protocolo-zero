
const menuInicial = document.getElementById('menu-inicial');
const quadroJogo = document.getElementById('quadro');

const dialogo = document.getElementById('dialogo-menu');
const titulo = document.getElementById('menu-dialogo-titulo');
const texto = document.getElementById('menu-dialogo-texto');

function voltarAoMenu() {
  quadroJogo.hidden = true;
  menuInicial.style.display = 'flex';
}

// Botão JOGAR
document.getElementById('btn-jogar').addEventListener('click', () => {
  menuInicial.style.display = 'none';
  quadroJogo.hidden = false;
  iniciarJogo();
});

// Botão COMO JOGAR
document.getElementById('btn-como-jogar').addEventListener('click', () => {
  titulo.textContent = 'COMO JOGAR';
  texto.textContent =
    'Use WASD ou as setas para andar. Pressione E para interagir com objetos e terminais. Pressione M para abrir o Manual de Campo. Pressione Esc para fechar diálogos.';

  menuInicial.hidden = true;
  dialogo.showModal();
});

// Botão CRÉDITOS
document.getElementById('btn-creditos').addEventListener('click', () => {
  titulo.textContent = 'CRÉDITOS';
  texto.textContent =
    'PROTOCOLO ZERO — Um jogo de investigação e infiltração digital.';

  menuInicial.hidden = true;
  dialogo.showModal();
});

// Botão VOLTAR das janelas
document.getElementById('menu-dialogo-fechar').addEventListener('click', () => {
  dialogo.close();
  voltarAoMenu();
});

// Botão MENU PRINCIPAL dentro do jogo
document.getElementById('btn-voltar-menu').addEventListener('click', () => {
  voltarAoMenu();
});