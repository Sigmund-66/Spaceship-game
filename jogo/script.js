// Imagens e sons
let imagemNave, imagemAlien, fundoTela, imagemLaserPlayer, imagemLaserAlien, imagemObstaculo, imagemPowerUpVida;
let somLaserPlayer, somDanoNave, somGameOver, somGameStart, somTrilhaSonora, somExplosaoAlien, somPowerUpVida;

let botaoComecar, botaoRanking, botaoControles;
let telaAtual = "menu"; // menu, ranking, controles, jogo
let rankingPontuacoes = [];

let nomeJogador = "";
let digitandoNome = false;
let pontuacaoEnviada = false;
let rakingCarregado = false;


// Objetos e arrays globais
let player;
let municaoPlayer = [];
let municaoAlien = [];
let arrayAliens = [];
let arrayObstaculos = [];
let arrayPowerUpVida = [];
let fundos = ['imgs/fundo.png', 'imgs/fundo2.png', 'imgs/fundo3.png', 'imgs/fundo4.png'];

function preload() {
  imagemNave = loadImage('imgs/nave.png');
  imagemAlien = loadImage('imgs/alien.png');
  fundoTela = loadImage('imgs/fundo4.png');
  fundoMenu = loadImage('imgs/fundo_menu.png');
  imagemLaserPlayer = loadImage('imgs/laser_player.png');
  imagemLaserAlien = loadImage('imgs/laser_alien.png');
  imagemObstaculo = loadImage('imgs/bomba.png');
  imagemPowerUpVida = loadImage('imgs/vida.png');
  somLaserPlayer = loadSound('sons/efeito_laser.mp3');
  somDanoNave = loadSound('sons/efeito_dano.wav');
  somGameOver = loadSound('sons/efeito_gameover.wav');
  somGameStart = loadSound('sons/game_start.mp3');
  somTrilhaSonora = loadSound('sons/trilha.mp3');
  somExplosaoAlien = loadSound('sons/explosao_alien.mp3');
  somPowerUpVida = loadSound('sons/som_powerup_vida.wav');

}

function setup() {
  createCanvas(900, 600);
  carregarRanking();
}

function draw() {
  switch (telaAtual) {
    case "menu":
      Jogo.exibirMenu();
      break;
    case "nome":
      Jogo.exibirTelaNome();
      break;
    case "ranking":
      Jogo.exibirRanking();
      break;
    case "controles":
      Jogo.exibirControles();
      break;
    case "jogo":
      Jogo.atualizar();
      break;
  }
}


function keyPressed() {
  if (telaAtual === "nome") {

    // Enter confirma
    if (keyCode === ENTER && nomeJogador.length > 0) {
      Jogo.iniciar();     // inicia o jogo
      return;
    }

    // Backspace apaga
    if (keyCode === BACKSPACE) {
      nomeJogador = nomeJogador.slice(0, -1);
      return;
    }

    return;
  }

  if (keyCode === 32 && telaAtual === "jogo") {
    let laser = new Laser(player.xNave + 20, player.yNave - 30, imagemLaserPlayer);
    municaoPlayer.push(laser);
    somLaserPlayer.play();
  }
}


function mousePressed() {

  if (telaAtual === "menu") {

    // COMEÇAR
    if (mouseX >= width / 2 - 150 && mouseX <= width / 2 + 150 &&
      mouseY >= height / 2 - 40 && mouseY <= height / 2 + 30) {

      nomeJogador = "";
      digitandoNome = true;
      telaAtual = "nome";  // Vai para a tela onde o usuário digita seu nome
    }

    // RANKING
    if (mouseX >= width / 2 - 150 && mouseX <= width / 2 + 150 &&
      mouseY >= height / 2 + 50 && mouseY <= height / 2 + 120) {
      carregarRanking();
      telaAtual = "ranking";
    }

    // CONTROLES
    if (mouseX >= width / 2 - 150 && mouseX <= width / 2 + 150 &&
      mouseY >= height / 2 + 140 && mouseY <= height / 2 + 210) {
      telaAtual = "controles";
    }

    // TELA DE INPUT DE NOME
  } else if (telaAtual === "nome") {
    if (mouseX >= width / 2 - 120 && mouseX <= width / 2 + 120 &&
      mouseY >= height / 2 + 80 && mouseY <= height / 2 + 150) {

      if (nomeJogador.length > 0) {
        Jogo.iniciar();
      }
    }

  } else if (telaAtual === "ranking" || telaAtual === "controles") {
    telaAtual = "menu";
  }

}

function keyTyped() {
  if (telaAtual === "nome") {
    if (key.length === 1 && nomeJogador.length < 20) {
      nomeJogador += key;
    }
  }
}

async function enviarPontuacao(nome, pontos) {
  try {
    const response = await fetch("https://tarsisluis.alwaysdata.net/api/inserir.php", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nome, pontuacao: pontos })
    });

    if (!response.ok) {
      console.error("Erro HTTP:", response.status, response.statusText);
      return;
    }

    const data = await response.json();
    console.log("Resposta da API:", data);

    if (data.status === "ok") {
      console.log("Pontuação salva no servidor!");
    } else {
      console.warn("API respondeu mas retornou erro:", data);
    }

  } catch (error) {
    console.error("Erro ao enviar pontuação:", error);
  }
}


async function carregarRanking() {
  try {
    const resposta = await fetch("https://tarsisluis.alwaysdata.net/api/listar.php");

    if (!resposta.ok) {
      console.error("Erro ao carregar ranking:", resposta.status);
      return;
    }

    rankingPontuacoes = await resposta.json();
    console.log("Ranking carregado:", rankingPontuacoes);

  } catch (erro) {
    console.error("Erro na requisição:", erro);
  }
}




