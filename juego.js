class DesafioBunker {
  constructor(fondo, quieto, camina) {
    this.fondo = fondo;
    this.quieto = quieto;
    this.camina = camina;
    this.estado = "cerrado";
  }

  abrir_instrucciones() {
    this.estado = "instrucciones";
  }

  reiniciar() {
    this.scott = new Scott(69, 343, this.quieto, this.camina);
    this.fusibles = [
      new Fusible(142, 135),
      new Fusible(382, 240),
      new Fusible(659, 314)
    ];
    this.alarmas = [
      new Alarma(273, 174, 79, 558, 3.1),
      new Alarma(629, 277, 230, 721, -3.8),
      new Alarma(603, 122, 481, 733, 2.7)
    ];
    this.recogidos = 0;
    this.vidas = 3;
    this.segundos = 30;
    this.inicio = millis();
    this.ultimo_golpe = -Infinity;
    this.estado = "jugando";
  }

  actualizar() {
    if (this.estado !== "jugando") return;

    let ahora = millis();
    this.segundos = max(0, ceil(30 - (ahora - this.inicio) / 1000));
    if (this.segundos === 0) {
      this.estado = "perdio";
      return;
    }

    this.scott.mover();

    for (let alarma of this.alarmas) {
      alarma.mover();
      if (ahora - this.ultimo_golpe >= 1000 && alarma.toca(this.scott)) {
        this.vidas--;
        this.ultimo_golpe = ahora;
        if (this.vidas === 0) {
          this.estado = "perdio";
          return;
        }
      }
    }

    for (let fusible of this.fusibles) {
      if (fusible.recoger(this.scott)) this.recogidos++;
    }

    if (this.recogidos === this.fusibles.length && dist(this.scott.x, this.scott.y, 730, 104) < 28) {
      this.estado = "gano";
    }
  }

  dibujar() {
    push();
    imageMode(CORNER);
    rectMode(CORNER);
    image(this.fondo, 0, 0, 800, 400);
    noStroke();
    fill(8, 11, 24, 220);
    rect(0, 0, 800, 400);
    textFont("sans-serif");
    textAlign(LEFT, CENTER);

    if (this.estado === "jugando") {
      this.dibujar_partida();
    } else {
      this.dibujar_panel();
    }
    pop();
  }

  dibujar_partida() {
    fill(20, 24, 44);
    rect(20, 15, 760, 52, 8);

    fill(248);
    textSize(17);
    text("Fusibles " + this.recogidos + "/3", 39, 41);
    text("Vidas " + this.vidas, 182, 41);
    text(this.segundos + " s", 278, 41);
    this.boton("Reiniciar (R)", 620, 23, 143);

    noFill();
    stroke(145, 158, 208, 150);
    rect(27, 78, 746, 290, 12);

    noStroke();
    fill(this.recogidos === 3 ? "#58e3bd" : "#757e9b");
    rect(702, 86, 56, 36, 5);

    fill(16, 20, 36);
    textAlign(CENTER, CENTER);
    textSize(11);
    text("CELDA", 730, 104);

    for (let fusible of this.fusibles) fusible.dibujar();
    for (let alarma of this.alarmas) alarma.dibujar();

    if (millis() - this.ultimo_golpe >= 1000 || frameCount % 6 < 3) {
      this.scott.dibujar();
    }

    fill(241);
    textSize(13);
    text("Flechas o WASD para moverte · Juntá los fusibles y llegá a la celda", 400, 383);
  }

  dibujar_panel() {
    fill(18, 23, 43);
    rect(96, 60, 608, 281, 12);

    fill(109, 227, 224);
    textAlign(CENTER, CENTER);
    textSize(29);

    if (this.estado === "instrucciones") {
      text("La celda del búnker", 400, 111);
      fill(248);
      textSize(17);
      text("Mové a Scott con las flechas o WASD.", 400, 156);
      text("Recogé los 3 fusibles y llegá a la celda en 30 segundos.", 400, 188);
      text("Evitá las alarmas rosas: cada golpe te quita una vida.", 400, 220);
      text("Podés reiniciar con R o con el botón Reiniciar.", 400, 249);
      this.boton("Empezar", 190, 277, 190);
      this.boton("Créditos", 420, 277, 190);
    } else if (this.estado === "creditos") {
      text("Créditos", 400, 111);
      fill(248);
      textSize(17);
      text("Florencia Gómez Orieta · Elena Pucheta", 400, 165);
      text("Programación Interactiva · Comisión 2", 400, 198);
      text("Basado en Scott Pilgrim, de Bryan Lee O’Malley.", 400, 230);
      this.boton("Volver a instrucciones", 295, 277, 210);
    } else if (this.estado === "gano") {
      text("Ganaste · Celda abierta", 400, 121);
      fill(248);
      textSize(17);
      text("Scott abrió la celda. Ahora puede decidir cómo sacar a Ramona.", 400, 188);
      this.boton("Continuar el relato", 298, 277, 204);
    } else {
      text("Perdiste · Celda bloqueada", 400, 121);
      fill(248);
      textSize(17);
      text(this.vidas === 0 ? "Las alarmas bloquearon el acceso." : "Se agotó el tiempo.", 400, 180);
      text("Ramona sigue encerrada en el búnker.", 400, 210);
      this.boton("Reintentar", 190, 277, 190);
      this.boton("Volver al inicio", 420, 277, 190);
    }
  }

  boton(texto, x, y, ancho) {
    fill(this.en_boton(mouseX, mouseY, x, y, ancho) ? "#94f0ea" : "#6de3e0");
    rect(x, y, ancho, 36, 6);
    fill(16, 20, 36);
    textAlign(CENTER, CENTER);
    textSize(15);
    text(texto, x + ancho / 2, y + 18);
  }

  en_boton(mx, my, x, y, ancho) {
    return mx >= x && mx <= x + ancho && my >= y && my <= y + 36;
  }

  clic(x, y) {
    if (this.estado === "instrucciones") {
      if (this.en_boton(x, y, 190, 277, 190)) this.reiniciar();
      if (this.en_boton(x, y, 420, 277, 190)) {
        this.estado = "cerrado";
        return "creditos";
      }
 
    } else if (this.estado === "creditos" && this.en_boton(x, y, 295, 277, 210)) {
      this.abrir_instrucciones();
    } else if (this.estado === "jugando" && this.en_boton(x, y, 620, 23, 143)) {
      this.reiniciar();
    } else if (this.estado === "gano" && this.en_boton(x, y, 298, 277, 204)) {
      this.estado = "cerrado";
      return "continuar";
    } else if (this.estado === "perdio") {
      if (this.en_boton(x, y, 190, 277, 190)) this.reiniciar();
      if (this.en_boton(x, y, 420, 277, 190)) {
        this.estado = "cerrado";
        return "inicio";
      }
    }
  }
}
