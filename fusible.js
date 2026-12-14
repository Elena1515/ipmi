class Fusible {
  constructor(x, y) {
    this.x = x;
    this.y = y;
    this.recogido = false;
  }

  recoger(scott) {
    if (!this.recogido && dist(this.x, this.y, scott.x, scott.y) < 25) {
      this.recogido = true;
      return true;
    }
    return false;
  }

  dibujar() {
    if (this.recogido) return;
    noStroke();
    fill(255, 219, 104, 70);
    ellipse(this.x, this.y, 44, 44);
    fill(255, 222, 108);
    rect(this.x - 5, this.y - 13, 10, 26, 3);
    fill(255);
    rect(this.x - 6, this.y - 12, 12, 5, 2);
    rect(this.x - 6, this.y + 7, 12, 5, 2);
  }
}
