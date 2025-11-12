// Imagens e sons
let imagemNave, imagemAlien, fundoTela, imagemLaserPlayer, imagemLaserAlien, imagemObstaculo;
let somLaserPlayer, somDanoNave, somGameOver, somGameStart, somTrilhaSonora, somExplosaoAlien;

// Objetos e arrays globais
let player;
let municaoPlayer = [];
let municaoAlien = [];
let arrayAliens = [];
let arrayObstaculos = [];
let fundos = ['imgs/fundo.png', 'imgs/fundo2.png', 'imgs/fundo3.png', 'imgs/fundo4.png'];

function preload() {
  imagemNave = loadImage('imgs/nave.png');
  imagemAlien = loadImage('imgs/alien.png');
  fundoTela = loadImage('imgs/fundo3.png');
  fundoMenu = loadImage('imgs/fundo_menu.png');
  imagemLaserPlayer = loadImage('imgs/laser_player.png');
  imagemLaserAlien = loadImage('imgs/laser_alien.png');
  imagemObstaculo = loadImage('imgs/bomba.png');
  somLaserPlayer = loadSound('sons/efeito_laser.mp3');
  somDanoNave = loadSound('sons/efeito_dano.wav');
  somGameOver = loadSound('sons/efeito_gameover.wav');
  somGameStart = loadSound('sons/game_start.mp3');
  somTrilhaSonora = loadSound('sons/trilha.mp3');
  somExplosaoAlien = loadSound('sons/explosao_alien.mp3');
  
}

function setup() {
  createCanvas(900, 600);
}

function draw() {
  Jogo.atualizar();
}

function keyPressed() {
  if (keyCode === ENTER && Jogo.menuAtivo) {
    Jogo.menuAtivo = false;
    somGameStart.play();
    Jogo.iniciar();
    return;
  }

  if (keyCode === 32 && Jogo.jogoAtivo) {
    let laser = new Laser(player.xNave + 20, player.yNave - 30, imagemLaserPlayer);
    municaoPlayer.push(laser);
    somLaserPlayer.play();
  }
}