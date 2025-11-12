class Jogo {
  static direcaoHorizontalAliens = 1;
  static velocidadeAliens = 2;
  static ondaAtual = 1;
  static jogoAtivo = false; // começa falso
  static menuAtivo = true; // começa no menu
  static tempoGameOver = 0;
  static pontuacao = 0;
  static navePisca = false;
  static tempoPiscar = 0;
  static vidaPlayer = 30;

  // Inicia o jogo
  static iniciar() {
    player = new Nave(500, 500, imagemNave);
    this.vidaPlayer = player.vidaNave;
    municaoPlayer = [];
    municaoAlien = [];
    arrayAliens = [];
    arrayObstaculos = [];
    this.velocidadeAliens = 2;
    this.ondaAtual = 1;
    this.pontuacao = 0;
    this.jogoAtivo = true;
    this.menuAtivo = false; // sai do menu
    this.gerarOndaDeAliens();
    imagemAlien = loadImage('imgs/alien.png');
    somTrilhaSonora.loop();
  }

  // Atualiza o jogo a cada frame
  static atualizar() {
    // --- MENU ---
    if (this.menuAtivo) {
      this.exibirMenu();
      return;
    }

    // --- JOGO ATIVO ---
    background(fundoTela);

    this.efeitoPiscarNave();
    this.movimentarAliens();
    this.controlesDoJogador();
    this.desenharLaserPlayer();
    this.removerLaserPlayer();

    // Disparo dos aliens
    if (frameCount % 30 === 0 && arrayAliens.length > 0) {
      this.dispararLaserAlien();
    }

    this.desenharLaserAlien();
    this.removerLaserAlien();

    // Obstáculos ocasionais
    if (frameCount % 100 === 0) {
      this.gerarObstaculo();
    }

    this.desenharObstaculo();
    this.removerObstaculo();

    // Colisões
    this.verificarColisaoComPlayer();
    this.verificarColisoes();
    this.verificarColisaoComObstaculo();
    this.mostrarHUD();

    // --- GAME OVER ---
    if (this.vidaPlayer <= 0 && this.jogoAtivo) {
      this.jogoAtivo = false;
      this.tempoGameOver = millis();
      somTrilhaSonora.stop();
      somDanoNave.play();
      somGameOver.play();
    }

    if (!this.jogoAtivo && !this.menuAtivo) {
      fill(0, 150);
      rect(0, 0, width, height);
      textAlign(CENTER, CENTER);
      textSize(50);
      fill(255, 0, 0);
      text("GAME OVER", width / 2, height / 2);

      if (millis() - this.tempoGameOver > 3000) {
        this.menuAtivo = true;
        this.jogoAtivo = false;
      }
    }
  }

  // ======= TELA DE MENU =======
  static exibirMenu() {
    background(fundoMenu);

    textAlign(CENTER, CENTER);

    // Piscar o texto "Pressione ENTER"
    if (floor(millis() / 500) % 2 === 0) {
      fill(255, 255, 0);
      textSize(30);
      text("Pressione ENTER para começar", width / 2, height / 2 + 100);
    }

    noFill();
  }

  // ============== FUNÇÕES INTERNAS ==============
  static controlesDoJogador() {
    if (keyIsDown(RIGHT_ARROW) && player.xNave <= 836) player.xNave += 10;
    if (keyIsDown(LEFT_ARROW) && player.xNave > 0) player.xNave -= 10;
    if (keyIsDown(DOWN_ARROW) && player.yNave <= 536) player.yNave += 10;
    if (keyIsDown(UP_ARROW) && player.yNave > 370) player.yNave -= 10;
  }

  static efeitoPiscarNave() {
    if (this.navePisca) {
      if ((millis() - this.tempoPiscar) % 200 < 100) player.exibir();
      if (millis() - this.tempoPiscar > 600) this.navePisca = false;
    } else {
      player.exibir();
    }
  }

  static desenharLaserPlayer() {
    for (let i = 0; i < municaoPlayer.length; i++) {
      municaoPlayer[i].exibir();
      municaoPlayer[i].mover();
    }
  }

  static removerLaserPlayer() {
    for (let i = 0; i < municaoPlayer.length; i++) {
      if (municaoPlayer[i].laserPosY < -5) {
        municaoPlayer.splice(i, 1);
        i--;
      }
    }
  }

  static dispararLaserAlien() {
    if (random(1) > 0.5) {
      let alienAtirador = random(arrayAliens);
      let laser = new LaserAlien(
        alienAtirador.xAlien + 20,
        alienAtirador.yAlien + 40,
        imagemLaserAlien
      );
      municaoAlien.push(laser);
    }
  }

  static desenharLaserAlien() {
    for (let i = 0; i < municaoAlien.length; i++) {
      municaoAlien[i].exibir();
      municaoAlien[i].mover();
    }
  }

  static removerLaserAlien() {
    for (let i = 0; i < municaoAlien.length; i++) {
      if (municaoAlien[i].laserPosY > height) {
        municaoAlien.splice(i, 1);
        i--;
      }
    }
  }

  static gerarObstaculo() {
    if (random(1) > 0.5) {
      let obstaculo = new Obstaculo(random(20, width - 80), 0, imagemObstaculo);
      arrayObstaculos.push(obstaculo);
    }
  }

  static desenharObstaculo() {
    for (let obst of arrayObstaculos) {
      obst.exibir();
      obst.mover();
    }
  }

  static removerObstaculo() {
    for (let i = 0; i < arrayObstaculos.length; i++) {
      if (arrayObstaculos[i].yObstaculo > height) {
        arrayObstaculos.splice(i, 1);
        i--;
      }
    }
  }

  static gerarOndaDeAliens() {
    this.direcaoHorizontalAliens = 1;
    let quantidadeAliens;

    // Aumenta o número de aliens até a 6ª onda
    if (this.ondaAtual < 6) {
      quantidadeAliens = int(random(1 + this.ondaAtual, 3 + this.ondaAtual));
    } else {
      quantidadeAliens = int(random(7, 9));
      imagemAlien = loadImage('imgs/alien2.png');
    }

    for (let i = 0; i < quantidadeAliens; i++) {
      let posX = 100 + i * 100;
      let posY = 0;

      if (this.ondaAtual >= 6) { // Se for a 6ª onda ou mais, usa o alien aprimorado
        arrayAliens.push(new AlienAprimorado(posX, posY, imagemAlien));
      } else {
        arrayAliens.push(new Alien(posX, posY, imagemAlien));
      }

      if (this.ondaAtual >= 3 && this.ondaAtual < 12) {
        this.velocidadeAliens = 2 + this.ondaAtual * 0.3;
      }
    }
  }

  static movimentarAliens() {
    let chegouNaBorda = false;
    let chegouNoFinalY = false;

    for (let alien of arrayAliens) {
      alien.xAlien += this.velocidadeAliens * this.direcaoHorizontalAliens;
      alien.exibir();

      if (alien.xAlien > width - 80 || alien.xAlien < 20) {
        chegouNaBorda = true;
      }

      // verifica se chegou ao fim da tela no eixo Y
      if (alien.yAlien > height - 80) {
        chegouNoFinalY = true;
      }
    }

    // muda direção horizontal e desce uma linha
    if (chegouNaBorda) {
      this.direcaoHorizontalAliens *= -1;
      for (let alien of arrayAliens) {
        alien.yAlien += 30;
      }
    }

    // se algum alien chegou ao fim da tela, todos voltam ao topo
    if (chegouNoFinalY) {
      for (let alien of arrayAliens) {
        alien.yAlien = 50; // posição inicial no topo
      }
    }

    if (arrayAliens.length === 0) {
      this.ondaAtual++;
      this.gerarOndaDeAliens();
    }
  }

  static verificarColisoes() {
    for (let i = 0; i < municaoPlayer.length; i++) {
      for (let j = 0; j < arrayAliens.length; j++) {
        if (municaoPlayer[i].colideCom(arrayAliens[j])) {
          municaoPlayer.splice(i, 1);
          arrayAliens.splice(j, 1);
          this.pontuacao += 20;

          if (arrayAliens[j] instanceof AlienAprimorado && !arrayAliens[j].explodindo) {
            arrayAliens[j].explodir();
            somExplosaoAlien.play();
          }

          i--;
          break;
        }
      }
    }
  }

  static verificarColisaoComPlayer() {
    for (let i = 0; i < municaoAlien.length; i++) {
      if (municaoAlien[i].colideCom(player)) {
        this.vidaPlayer -= 10;
        municaoAlien.splice(i, 1);
        somDanoNave.play();
        this.navePisca = true;
        this.tempoPiscar = millis();
        i--;
      }
    }
  }

  static verificarColisaoComObstaculo() {
    for (let i = 0; i < arrayObstaculos.length; i++) {
      if (arrayObstaculos[i].colideCom(player)) {
        this.vidaPlayer -= 10;
        arrayObstaculos.splice(i, 1);
        somDanoNave.play();
        this.navePisca = true;
        this.tempoPiscar = millis();
        i--;
      }
    }
  }

  static mostrarHUD() {
    fill(255);
    textSize(20);
    textAlign(LEFT);
    text(`Vida: ${this.vidaPlayer}`, 20, 30);
    text(`Onda: ${this.ondaAtual}`, 20, 60);
    text(`Pontos: ${this.pontuacao}`, 20, 90);
  }
}
