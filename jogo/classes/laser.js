class Laser {
  #laserPosX;
  #laserPosY;
  #imgLaser;

  constructor(pos_x, pos_y, img) {
    this.#laserPosX = pos_x;
    this.#laserPosY = pos_y;
    this.#imgLaser = img;
  }

  // Getters
  get laserPosX() {
    return this.#laserPosX;
  }

  get laserPosY() {
    return this.#laserPosY;
  }

  get imgLaser() {
    return this.#imgLaser;
  }

  // Setters
  set laserPosX(valor) {
    this.#laserPosX = valor;
  }

  set laserPosY(valor) {
    this.#laserPosY = valor;
  }

  set imgLaser(valor) {
    this.#imgLaser = valor;
  }

  // Movimento do laser
  exibir() {
    image(this.#imgLaser, this.#laserPosX, this.#laserPosY);
    
  }
  mover(){
    this.#laserPosY -= 10;
  }

  colideCom(alien) {
    return (
      this.#laserPosX > alien.xAlien &&
      this.#laserPosX < alien.xAlien + 60 &&
      this.#laserPosY < alien.yAlien + 60 &&
      this.#laserPosY > alien.yAlien
    );
  }
}
