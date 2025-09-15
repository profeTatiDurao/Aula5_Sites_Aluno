
const canvas = document.getElementById("gameCanvas");

// Obtém o contexto de desenho 2D para o canvas.
// É através deste contexto (ctx) que desenharemos formas, textos, etc.
const ctx = canvas.getContext("2d");


const box = 20;


let snake = [];

// Define a posição inicial da cabeça da cobra.
// A cabeça é o primeiro elemento do array 'snake'.
// Ela começa no centro da tela (9 * box, 10 * box).
snake[0] = { x: 9 * box, y: 10 * box };


let direction = null;

// Define a posição inicial da comida.
// A comida aparece em uma posição aleatória dentro da área do jogo.
// Math.random() gera um número entre 0 e 1.
// Multiplicamos por 20 para ter 20 posições possíveis na grade.
// Math.floor() arredonda para baixo, garantindo um número inteiro.
// Multiplicamos por 'box' para que a posição da comida se alinhe com a grade.
let food = {
  x: Math.floor(Math.random() * 20) * box,
  y: Math.floor(Math.random() * 20) * box
};

let score = 0;

let gameOver = false;

// Inicializa o jogo
function inicializar() {
  
}

// Gera uma nova posição para a comida, garantindo que não apareça sobre a cobra
function gerarComida() {
   
}

function desenhar() {
    if (gameOver) return;

    // Limpa o canvas
   

    // Desenha a comida
    

    // Desenha a cobrinha
    

    // Calcula a próxima posição da cabeça
    
  

    // Verifica se comeu a comida
   

    // Adiciona a nova cabeça
 
    

 
}

// Função que é chamada quando uma tecla é pressionada.
function mudarDirecao(event) {
  // Obtém o código da tecla que foi pressionada.
  const key = event.keyCode;

  // Verifica se a tecla pressionada é a seta esquerda (keyCode 37)
  // e se a direção atual NÃO é para a direita.
  // Isso impede que a cobra se mova na direção oposta imediatamente
  //Ela nao muda da esqueda para a direita e nem debaixo para cima.
  if (key === 37 && direction !== "RIGHT") {
    direction = "LEFT"; // Muda a direção para a esquerda.
  }


}

// Event Listener para as teclas*/


// Define um intervalo para a execução da função 'desenhar'.
// A função 'desenhar' será chamada a cada 1000/15 milissegundos,
// o que resulta em aproximadamente 15 quadros por segundo (FPS).
// Isso controla a velocidade de atualização do jogo.



// Inicializa o jogo ao carregar a página
