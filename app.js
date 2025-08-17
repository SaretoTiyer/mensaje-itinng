const btnAbrir = document.querySelector('#abrir');
const btnCerrar = document.querySelector('#cerrar');
const elementoSuperior = document.querySelector('.superior');
const elementoMensaje = document.querySelector('.mensaje');
const musica = document.querySelector('#musica'); // elemento de audio

btnAbrir.addEventListener('click', () => {
  elementoSuperior.classList.add('abrir-superior');
  elementoMensaje.classList.add('abrir-mensaje');

  document.querySelector('h1').style.transform = 'translateY(-120px)';
  document.querySelector('.psorpresa').style.transform = 'translateY(-120px)';
  document.querySelector('.bx').classList.add('bx-rotada');

  musica.currentTime = 0;
  musica.play();
});

btnCerrar.addEventListener('click', () => {
  elementoSuperior.classList.remove('abrir-superior');
  elementoMensaje.classList.remove('abrir-mensaje');

  document.querySelector('h1').style.transform = 'translateY(0)';
  document.querySelector('.psorpresa').style.transform = 'translateY(0)';

  musica.pause();
});
