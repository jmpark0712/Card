(function () {
  'use strict';

  // --- URL parameter: ?name=Minji ---
  var params = new URLSearchParams(window.location.search);
  var name = params.get('name');
  var questionEl = document.getElementById('question');

  if (name) {
    questionEl.textContent = name + ', will you be my Valentine?';
  }

  // --- YES button ---
  var btnYes = document.getElementById('btn-yes');
  var btnNo = document.getElementById('btn-no');
  var buttonRow = document.getElementById('button-row');
  var result = document.getElementById('result');
  var floatingHearts = document.getElementById('floating-hearts');

  btnYes.addEventListener('click', function () {
    buttonRow.classList.add('hidden');
    result.classList.remove('hidden');
    spawnHearts();
  });

  // --- NO button: escape on hover / touch ---
  function moveNoButton() {
    var pad = 20;
    var btnW = btnNo.offsetWidth;
    var btnH = btnNo.offsetHeight;
    var maxX = window.innerWidth - btnW - pad;
    var maxY = window.innerHeight - btnH - pad;
    var x = Math.random() * Math.max(maxX, pad) + pad / 2;
    var y = Math.random() * Math.max(maxY, pad) + pad / 2;

    if (!btnNo.classList.contains('escaping')) {
      btnNo.classList.add('escaping');
    }
    btnNo.style.left = x + 'px';
    btnNo.style.top = y + 'px';
  }

  btnNo.addEventListener('mouseenter', moveNoButton);
  btnNo.addEventListener('touchstart', function (e) {
    e.preventDefault();
    moveNoButton();
  }, { passive: false });

  // --- Floating hearts ---
  function spawnHearts() {
    var hearts = ['❤️', '💕', '💖', '💗', '💘', '💝'];
    var count = 30;
    for (var i = 0; i < count; i++) {
      (function (index) {
        setTimeout(function () {
          var span = document.createElement('span');
          span.classList.add('heart');
          span.textContent = hearts[Math.floor(Math.random() * hearts.length)];
          span.style.left = Math.random() * 100 + 'vw';
          span.style.animationDuration = (2 + Math.random() * 2) + 's';
          span.style.animationDelay = '0s';
          span.style.fontSize = (16 + Math.random() * 20) + 'px';
          floatingHearts.appendChild(span);

          setTimeout(function () {
            span.remove();
          }, 5000);
        }, index * 100);
      })(i);
    }
  }

  // --- Register Service Worker ---
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('service-worker.js')
      .catch(function () {});
  }
})();
