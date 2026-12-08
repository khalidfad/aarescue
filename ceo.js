(function () {
  var dialog = document.querySelector('.ceo-dialog');
  if (!dialog || typeof dialog.showModal !== 'function') return;
  var enlarged = dialog.querySelector('img');
  document.querySelectorAll('.ceo-photo-open').forEach(function (button) {
    var photo = button.querySelector('img');
    button.setAttribute('aria-label', 'Enlarge: ' + photo.alt);
    button.addEventListener('click', function () {
      enlarged.src = photo.currentSrc || photo.src;
      enlarged.alt = photo.alt;
      dialog.showModal();
    });
  });
  dialog.querySelector('.ceo-dialog-close').addEventListener('click', function () { dialog.close(); });
  dialog.addEventListener('click', function (event) { if (event.target === dialog) dialog.close(); });
})();
