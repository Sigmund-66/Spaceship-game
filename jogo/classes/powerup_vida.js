class PowerUpVida {
  #xPowerUp;
  #yPowerUp;
  #imgPowerUp;
  #vidaExtra;

  constructor(x, y, img) {
    this.#xPowerUp = x;
    this.#yPowerUp = y;
    this.#imgPowerUp = img;
    this.#vidaExtra = int(random(10, 20));
  }
  // Getters
  get xPowerUp() {
    return this.#xPowerUp;
  }
  get yPowerUp() {
    return this.#yPowerUp;
  }
  get imgPowerUp() {
    return this.#imgPowerUp;
  }
  get vidaExtra() {
    return this.#vidaExtra;
  }
  // Setters
  set xPowerUp(valor) {
    this.#xPowerUp = valor;
  }
  set yPowerUp(valor) {
    this.#yPowerUp = valor;
  }
  set imgPowerUp(valor) {
    this.#imgPowerUp = valor;
  }

  exibir() {
    image(this.#imgPowerUp, this.#xPowerUp, this.#yPowerUp);
  }

  mover() {
    this.#yPowerUp += 7;
  }
  colideCom(nave) {
    return (this.#xPowerUp > nave.xNave && this.#xPowerUp < nave.xNave + 60 && this.#yPowerUp > nave.yNave && this.#yPowerUp < nave.yNave + 60)

  }
}