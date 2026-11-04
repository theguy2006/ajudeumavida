function iniciaModal(modalid) {
  const modal = document.getElementById(modalid);

  // fechamento sempre configurado
  modal.addEventListener('click', (evento) => {
    if (evento.target.id === modalid || evento.target.closest('.clo')) {
      modal.classList.remove('mostrar');
      localStorage.setItem('modalFechado', modalid); // salva ao fechar
    }
  });

  // abre sozinho só se o usuário ainda não fechou antes
  if (localStorage.getItem('modalFechado') !== modalid) {
    modal.classList.add('mostrar');
  }
}

function abrirModal(modalid) {
  document.getElementById(modalid).classList.add('mostrar');
}

iniciaModal('modallixo');

// o logo sempre consegue abrir, mesmo que já tenha sido fechado antes
const logo = document.querySelector('.logo');
logo.addEventListener('click', () => abrirModal('modallixo'));