class Jogo {
  static direcaoHorizontalAliens = 1;
  static velocidadeAliens = 2;
  static ondaAtual = 1;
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
    arrayPowerUpVida = [];

    this.velocidadeAliens = 2;
    this.ondaAtual = 1;
    this.pontuacao = 0;
    pontuacaoEnviada = false;

    this.gerarOndaDeAliens();
    imagemAlien = loadImage('imgs/alien.png');

    somGameStart.play();
    somTrilhaSonora.loop();

    telaAtual = "jogo";
  }


  // Atualiza o jogo a cada frame
  static atualizar() {
    // --- MENU ---
    if (telaAtual === "menu") {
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

    // Gerar PowerUp de vida ocasionalmente
    if (frameCount % 200 === 0) {
      this.gerarPowerUpVida();
    }
    this.desenharPowerUpVida();
    this.removerPowerUpVida();

    // Colisões
    this.verificarColisaoComPlayer();
    this.verificarColisoes();
    this.verificarColisaoComObstaculo();
    this.verificarColisaoComPowerUpVida();
    this.mostrarHUD();

    // --- GAME OVER ---
    if (this.vidaPlayer <= 0) {
      somTrilhaSonora.stop();
      somDanoNave.play();
      somGameOver.play();

      if (!pontuacaoEnviada) {
        pontuacaoEnviada = true;
        enviarPontuacao(nomeJogador, this.pontuacao);
      }


      fill(0, 150);
      rect(0, 0, width, height);
      textAlign(CENTER, CENTER);
      textSize(50);
      fill(255, 0, 0);
      text("GAME OVER", width / 2, height / 2);


      // Após 3 segundos, volta ao menu
      if (!this.tempoGameOver) this.tempoGameOver = millis();

      if (millis() - this.tempoGameOver > 3000) {
        this.tempoGameOver = null;
        telaAtual = "menu";
      }

      return;
    }

  }

  // ============== FUNÇÕES DE TELA ==============

  // ======= TELA DE MENU =======
  static exibirMenu() {
    background(fundoMenu);
    textAlign(CENTER, CENTER);

    // === BOTÃO COMEÇAR ===
    this.desenharBotao(width / 2 - 150, height / 2 - 40, 300, 70, "COMEÇAR");

    // === BOTÃO RANKING ===
    this.desenharBotao(width / 2 - 150, height / 2 + 50, 300, 70, "RANKING");

    // === BOTÃO CONTROLES ===
    this.desenharBotao(width / 2 - 150, height / 2 + 140, 300, 70, "CONTROLES");
  }

  static exibirTelaNome() {
    background(20);

    textAlign(CENTER, CENTER);
    fill(255);
    textSize(40);
    text("Digite seu nome", width / 2, height / 2 - 150);

    // Caixa de texto
    fill(0, 0, 0, 150);
    stroke(255);
    rect(width / 2 - 200, height / 2 - 30, 400, 60, 10);

    // Nome atual
    noStroke();
    fill(255);
    textSize(32);
    text(nomeJogador || "...", width / 2, height / 2);

    // Botão OK
    this.desenharBotao(width / 2 - 120, height / 2 + 80, 240, 70, "OK");
  }

  static exibirRanking() {
    background(20);

    fill(255);
    textAlign(CENTER, TOP);
    textSize(50);
    text("TOP 10 RANKING", width / 2, 30);

    textSize(22);
    textAlign(LEFT, TOP);

    for (let i = 0; i < Math.min(10, rankingPontuacoes.length); i++) {
      const item = rankingPontuacoes[i];
      const posicao = i + 1;

      text(
        `${posicao}. ${item.nome} - ${item.pontuacao} pontos - ${item.data_registro}`,
        width / 2 - 200,
        120 + i * 30
      );
    }

    // Texto para voltar
    textAlign(CENTER, TOP);
    text("Clique para voltar", width / 2, height - 80);
  }


  static exibirControles() {
    background(20);
    fill(255);
    textAlign(CENTER, TOP);
    textSize(50);
    text("CONTROLES", width / 2, 50);

    textSize(28);
    text("← →  : mover nave", width / 2, 200);
    text("↑ ↓  : mover nave", width / 2, 250);
    text("ESPAÇO : disparar", width / 2, 300);

    textSize(22);
    text("Clique para voltar", width / 2, height - 80);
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

  static gerarPowerUpVida() {
    if (random(1) > 0.5) {
      let powerUpVida = new PowerUpVida(random(20, width - 80), 0, imagemPowerUpVida);
      arrayPowerUpVida.push(powerUpVida);
    }
  }

  static desenharPowerUpVida() {
    for (let powerUp of arrayPowerUpVida) {
      powerUp.exibir();
      powerUp.mover();
    }
  }

  static removerPowerUpVida() {
    for (let i = 0; i < arrayPowerUpVida.length; i++) {
      if (arrayPowerUpVida[i].yPowerUp > height) {
        arrayPowerUpVida.splice(i, 1);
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
        this.vidaPlayer -= 20;
        arrayObstaculos.splice(i, 1);
        somDanoNave.play();
        this.navePisca = true;
        this.tempoPiscar = millis();
        i--;
      }
    }
  }

  static verificarColisaoComPowerUpVida() {
    for (let i = 0; i < arrayPowerUpVida.length; i++) {
      if (arrayPowerUpVida[i].colideCom(player) && this.vidaPlayer <= 40) {
        this.vidaPlayer += arrayPowerUpVida[i].vidaExtra;
        arrayPowerUpVida.splice(i, 1);
        somPowerUpVida.play();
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

  static desenharBotao(x, y, w, h, texto) {
    // Efeito hover do mouse
    if (
      mouseX >= x && mouseX <= x + w &&
      mouseY >= y && mouseY <= y + h
    ) {
      fill(255, 255, 0, 180);
    } else {
      fill(0, 0, 0, 160);
    }

    rect(x, y, w, h, 20);

    fill(255);
    textSize(28);
    text(texto, x + w / 2, y + h / 2);
  }

}
