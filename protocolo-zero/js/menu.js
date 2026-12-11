
const menuInicial = document.getElementById('menu-inicial');
const quadroJogo = document.getElementById('quadro');

const dialogo = document.getElementById('dialogo-menu');
const titulo = document.getElementById('menu-dialogo-titulo');
const texto = document.getElementById('menu-dialogo-texto');
const trilhaMenu = document.getElementById('trilha-menu');
const trilhaJogo = document.getElementById('trilha-jogo');
const botaoMusica = document.getElementById('btn-musica');
let emGameplay = false;
let musicaLigada = true;
const AudioContexto = window.AudioContext || window.webkitAudioContext;
const contextoAudio = AudioContexto ? new AudioContexto() : null;
const buffers = {};
const fontes = {};
const carregamentos = {};

for (const trilha of [trilhaMenu, trilhaJogo]) {
  trilha.volume = 0.35;
  trilha.loop = false;
}

function carregarBuffer(nome, trilha) {
  if (!contextoAudio) return Promise.resolve();
  carregamentos[nome] ||= fetch(trilha.src)
    .then((resposta) => resposta.arrayBuffer())
    .then((dados) => contextoAudio.decodeAudioData(dados))
    .then((buffer) => { buffers[nome] = buffer; });
  return carregamentos[nome];
}

carregarBuffer('menu', trilhaMenu);
carregarBuffer('jogo', trilhaJogo);

function pararSom(nome) {
  if (!fontes[nome]) return;
  fontes[nome].stop();
  fontes[nome].disconnect();
  fontes[nome] = null;
}

function tocarSom(nome) {
  const trilha = nome === 'menu' ? trilhaMenu : trilhaJogo;
  if (!contextoAudio) {
    trilha.currentTime = 0;
    trilha.play().catch(() => {});
    return;
  }
  carregarBuffer(nome, trilha).then(() => {
    if (!musicaLigada || (nome === 'jogo') !== emGameplay) return;
    pararSom(nome === 'menu' ? 'jogo' : 'menu');
    const fonte = contextoAudio.createBufferSource();
    fonte.buffer = buffers[nome];
    fonte.loop = true;
    fonte.connect(contextoAudio.destination);
    fontes[nome] = fonte;
    fonte.start();
    contextoAudio.resume();
  }).catch(() => {});
}

function atualizarBotaoMusica() {
  botaoMusica.textContent = musicaLigada ? '♫ MÚSICA: ON' : '♫ MÚSICA: OFF';
  botaoMusica.setAttribute('aria-pressed', String(musicaLigada));
}

botaoMusica.addEventListener('click', () => {
  musicaLigada = !musicaLigada;
  if (contextoAudio) {
    if (musicaLigada) tocarSom(emGameplay ? 'jogo' : 'menu');
    else { pararSom('menu'); pararSom('jogo'); contextoAudio.suspend(); }
  } else {
    const trilha = emGameplay ? trilhaJogo : trilhaMenu;
    if (musicaLigada) trilha.play().catch(() => {});
    else trilha.pause();
  }
  atualizarBotaoMusica();
});

tocarSom('menu');

function voltarAoMenu() {
  emGameplay = false;
  pararSom('jogo');
  trilhaJogo.pause();
  tocarSom('menu');
  atualizarBotaoMusica();
  quadroJogo.hidden = true;
  menuInicial.style.display = 'flex';
}

// Botão JOGAR
document.getElementById('btn-jogar').addEventListener('click', () => {
  menuInicial.style.display = 'none';
  quadroJogo.hidden = false;
  emGameplay = true;
  pararSom('menu');
  trilhaMenu.pause();
  tocarSom('jogo');
  atualizarBotaoMusica();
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
