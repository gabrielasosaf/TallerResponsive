const frases = [
      "Vestibulum mollis, tortor ac congue commodo",
      "Quisque mi lorem, laoreet eu urna sit amet",
      "Nullam laoreet, elit quis hendrerit maximus"
    ];

    const textEl = document.getElementById('textCarousel');

    // Guarda el índice de la frase actual para evitar que se repita inmediatamente
    let ultimaIndice = -1;

    function elegirIndiceAleatorio() {
      if (frases.length === 1) return 0;
      let idx;
      do {
        idx = Math.floor(Math.random() * frases.length);
      } while (idx === ultimaIndice);
      ultimaIndice = idx;
      return idx;
    }

    function cambiarTexto() {
      // Añade fade para desaparecer
      textEl.classList.add('fade');

      // Espera la transición
      setTimeout(() => {
        const idx = elegirIndiceAleatorio();
        textEl.textContent = frases[idx];
        // Quita fade para que aparezca (fade in)
        textEl.classList.remove('fade');
      }, 450);
    }

    // Cambia cada 2 segundos
    setInterval(cambiarTexto, 2000);


    //despliega las opciones en vista movil
   document.addEventListener('DOMContentLoaded', () => {
  const btn = document.getElementById('btnOpciones');
  const opciones = document.getElementById('contenedorOpciones');

  if (btn && opciones) {
    btn.addEventListener('click', () => {
      opciones.classList.toggle('d-none');
    });
  }
});