// Impede o menu do botão direito em toda a página
document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
});

// Impede o arrastar de imagens e vídeos
document.addEventListener('DOMContentLoaded', function () {
  const midias = document.querySelectorAll('img, video');
  midias.forEach(function (midia) {
    midia.setAttribute('draggable', 'false');
    midia.addEventListener('dragstart', function (e) {
      e.preventDefault();
    });
    midia.addEventListener('contextmenu', function (e) {
      e.preventDefault();
    });
  });
});