class Nave {
  #xNave;
  #yNave;
  #imgNave;
  #vidaNave;

  constructor(coord_x, coord_y, img) {
    this.#xNave = coord_x;
    this.#yNave = coord_y;
    this.#imgNave = img;
    this.#vidaNave = 30;
  }

  // Getters
  get xNave() {
    return this.#xNave;
  }

  get yNave() {
    return this.#yNave;
  }

  get imgNave() {
    return this.#imgNave;
  }

  get vidaNave(){
    return this.#vidaNave;
  }

  // Setters
  set xNave(valor) {
    this.#xNave = valor;
  }

  set yNave(valor) {
    this.#yNave = valor;
  }

  set imgNave(valor) {
    this.#imgNave = valor;
  }

  // Exibe a nave
  exibir() {
    image(this.#imgNave, this.#xNave, this.#yNave);
  }

}
