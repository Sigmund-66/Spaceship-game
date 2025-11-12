
class LaserAlien extends Laser {
  constructor(pos_x, pos_y, img) {
    super(pos_x, pos_y, img); // chama o construtor da classe Laser
  }

  mover() {
    this.laserPosY += 3; // desce (em direção ao jogador)
  }

  colideCom(nave) {
    return (
      this.laserPosX > nave.xNave &&
      this.laserPosX < nave.xNave + 60 &&
      this.laserPosY > nave.yNave &&
      this.laserPosY < nave.yNave + 60
    );
  }
}