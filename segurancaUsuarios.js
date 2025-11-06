// Bloqueia o menu do botão direito
document.addEventListener('contextmenu', function (e) {
  e.preventDefault();
});

// Bloqueia teclas comuns usadas para abrir DevTools
document.addEventListener('keydown', function (e) {
  if (
    e.key === 'F12' ||
    (e.ctrlKey && e.shiftKey && ['I', 'J', 'C'].includes(e.key)) ||
    (e.ctrlKey && ['U', 'S'].includes(e.key))
  ) {
    e.preventDefault();
    alert('Função bloqueada por segurança.');
  }
});

// Bloqueia arrastar imagens e vídeos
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

// Detecta automações simples (bots) e alerta
if (navigator.webdriver) {
  alert('Acesso automatizado detectado. Sessão encerrada por segurança.');
  window.location.href = 'https://www.google.com';