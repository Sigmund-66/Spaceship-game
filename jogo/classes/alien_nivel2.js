class AlienAprimorado extends Alien {
  constructor(coord_x, coord_y, img){
    super(coord_x, coord_y, img);
    this.explodindo = false;
    this.tempoExplosao = 0;
    this.imagemExplosao = loadImage('../imgs/explosao.png');
  }

  exibir() {
    if (this.explodindo) {
      image(this.imagemExplosao, this.xAlien, this.yAlien, 70, 70);
      if (millis() - this.tempoExplosao > 300) this.explodindo = false;
    } else {
      image(this.imgAlien, this.xAlien, this.yAlien, 60, 60);
    }
  }

  explodir() {
      this.explodindo = true;
      this.tempoExplosao = millis();
    }
}
