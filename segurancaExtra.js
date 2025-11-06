// Impede abertura do DevTools com F12, Ctrl+Shift+I, Ctrl+U, Ctrl+S
document.addEventListener('keydown', function (e) {
  if (
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && (e.key === 'I' || e.key === 'J' || e.key === 'C')) ||
    (e.ctrlKey && (e.key === 'U' || e.key === 'S'))
  ) {
    e.preventDefault();
    alert('Ação bloqueada por segurança.');
  }
});

// Impede clique com botão direito
document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
});

// Impede arrastar imagens e vídeos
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