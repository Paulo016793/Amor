const canvas = document.getElementById('matrix');
const ctx = canvas.getContext('2d');

// Define o tamanho inicial
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

// Texto que vai cair
const word = 'TE AMO';
const fontSize = 24;
const columns = Math.floor(canvas.width / (ctx.measureText(word).width + 20));
const drops = [];

// Inicializa as gotas (cada uma é uma palavra TE AMO)
for (let i = 0; i < columns; i++) {
  drops[i] = Math.random() * canvas.height; // posição inicial aleatória
}

// Função principal de desenho
function drawMatrix() {
  // Fundo preto semi-transparente para o efeito de rastro
  ctx.fillStyle = 'rgba(0, 0, 0, 0.08)';
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Estilo do texto
  ctx.fillStyle = '#ff66cc';
  ctx.font = fontSize + 'px monospace';

  // Desenha cada palavra
  for (let i = 0; i < drops.length; i++) {
    ctx.fillText(word, i * (fontSize * 2.5), drops[i] * fontSize);

    // Move a palavra para baixo
    drops[i] += 0.8;

    // Reinicia quando chega ao fim da tela
    if (drops[i] * fontSize > canvas.height && Math.random() > 0.975) {
      drops[i] = 0;
    }
  }
}

// Loop de animação
setInterval(drawMatrix, 35);

// Redimensiona dinamicamente
window.addEventListener('resize', () => {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
});
