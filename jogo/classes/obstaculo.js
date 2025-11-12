class Obstaculo {
  #xObstaculo;
  #yObstaculo;
  #imgObstaculo;

  constructor(x, y, img) {
    this.#xObstaculo = x;
    this.#yObstaculo = y;
    this.#imgObstaculo = img;
  }

  // Getters
  get xObstaculo() {
    return this.#xObstaculo;
  }
  get yObstaculo() {
    return this.#yObstaculo;
  }
  get imgObstaculo() {
    return this.#imgObstaculo;
  }

  // Setters
  set xObstaculo(valor) {
    this.#xObstaculo = valor;
  }
  set yObstaculo(valor) {
    this.#yObstaculo = valor;
  }
  set imgObstaculo(valor) {
    this.#imgObstaculo = valor;
  }

  exibir() {
    image(this.#imgObstaculo, this.#xObstaculo, this.#yObstaculo);
  }

  mover() {
    this.#yObstaculo += 5;
  }

  colideCom(nave) {
    return (this.#xObstaculo > nave.xNave &&
      this.#xObstaculo < nave.xNave + 60 &&
      this.#yObstaculo > nave.yNave &&
      this.#yObstaculo < nave.yNave + 60);
  }
}