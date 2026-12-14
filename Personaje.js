class Scott {
  constructor(x, y, quieto, camina) {
    this.x = x;
    this.y = y;
    this.quieto = quieto;
    this.camina = camina;
    this.moviendo = false;
  }

  mover() {
    let dx = 0;
    let dy = 0;
    if (keyIsDown(LEFT_ARROW) || keyIsDown(65)) dx--;
    if (keyIsDown(RIGHT_ARROW) || keyIsDown(68)) dx++;
    if (keyIsDown(UP_ARROW) || keyIsDown(87)) dy--;
    if (keyIsDown(DOWN_ARROW) || keyIsDown(83)) dy++;

    this.moviendo = dx !== 0 || dy !== 0;
    let paso = dx !== 0 && dy !== 0 ? 3.2 : 4.5;

    this.x = constrain(this.x + dx * paso, 48, 752);
    this.y = constrain(this.y + dy * paso, 106, 354);
  }

  dibujar() {
    let cuadros = this.moviendo ? this.camina : this.quieto;
    dibujar_personaje(cuadros, this.x, this.y - 8, 48, 4);
  }
}
