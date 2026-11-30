const frases = [
  "Pequenos gestos transformam vidas",
  "Solidariedade muda realidades",
  "Juntos, a gente vai mais longe",
  "Quem ajuda também é ajudado",
  "Um gesto de amor pode mudar um destino",
  "Ajudar é a melhor forma de crescer",
];

const alvo = document.getElementById("digitando");
const velocidadeDigitar = 80;
const velocidadeApagar = 40;
const pausa = 1800;

let fraseAtual = 0;
let letraAtual = 0;
let apagando = false;

function digitar() {
  const frase = frases[fraseAtual];

  if (!apagando) {
    letraAtual++;
    alvo.textContent = frase.slice(0, letraAtual);

    if (letraAtual === frase.length) {
      apagando = true;
      return setTimeout(digitar, pausa);
    }
    return setTimeout(digitar, velocidadeDigitar);
  }

  letraAtual--;
  alvo.textContent = frase.slice(0, letraAtual);

  if (letraAtual === 0) {
    apagando = false;
    fraseAtual = (fraseAtual + 1) % frases.length;
    return setTimeout(digitar, 400);
  }
  setTimeout(digitar, velocidadeApagar);
}

digitar();
