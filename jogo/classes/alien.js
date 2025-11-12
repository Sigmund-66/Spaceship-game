class Alien {
  #xAlien;
  #yAlien;
  #imgAlien;
  #velocidade;

  constructor(coord_x, coord_y, img) {
    this.#xAlien = coord_x;
    this.#yAlien = coord_y;
    this.#imgAlien = img;
    this.#velocidade = 2;
  }

  // Getters
  get xAlien() {
    return this.#xAlien;
  }

  get yAlien() {
    return this.#yAlien;
  }

  get imgAlien() {
    return this.#imgAlien;
  }

  get velocidade() {
    return this.#velocidade;
  }

  // Setters
  set xAlien(valor) {
    this.#xAlien = valor;
  }

  set yAlien(valor) {
    this.#yAlien = valor;
  }

  set imgAlien(valor) {
    this.#imgAlien = valor;
  }

  set velocidade(valor) {
    this.#velocidade = valor;
  }

  // Exibe a nave passando posição x e y
  exibir() {
    image(this.#imgAlien, this.#xAlien, this.#yAlien);
  }

  mover() {
    this.#xAlien += this.#velocidade;

    if (this.#xAlien >= 836) {
      this.#velocidade = -this.#velocidade;
    }
    if (this.#xAlien <= 0) {
      this.#velocidade = 2;
    }
  }
}