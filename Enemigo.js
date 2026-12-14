class Alarma {
  constructor(x, y, izquierda, derecha, velocidad) {
    this.x = x;
    this.y = y;
    this.izquierda = izquierda;
    this.derecha = derecha;
    this.velocidad = velocidad;
  }

  mover() {
    this.x += this.velocidad;
    if (this.x <= this.izquierda || this.x >= this.derecha) {
      this.x = constrain(this.x, this.izquierda, this.derecha);
      this.velocidad = -this.velocidad;
    }
  }

  toca(scott) {
    return dist(this.x, this.y, scott.x, scott.y) < 27;
  }

  dibujar() {
    noStroke();
    fill(250, 64, 114, 75);
    ellipse(this.x, this.y, 49, 49);
    fill(249, 80, 126);
    ellipse(this.x, this.y, 30, 30);
    fill(37, 15, 32);
    textAlign(CENTER, CENTER);
    textSize(19);
    text("!", this.x, this.y + 1);
  }
}
