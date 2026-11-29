// https://glidejs.com/docs/options/
// Hey dak there are some cool options that u can play with

var carousels = [];

if (document.querySelector('.piclide')) {
  carousels.push(new Glide('.piclide', {
    type: 'carousel',
    autoplay: 2700,
    perView: 1,
    hoverpause: true
  }).mount());
}

if (document.querySelector('.plide')) {
  carousels.push(new Glide('.plide', {
    type: 'carousel',
    autoplay: 2700,
    perView: 3,
    gap: 16,
    hoverpause: true,
    breakpoints: {
      900: { perView: 2 },
      600: { perView: 1 }
    }
  }).mount());
}

carousels.forEach(function (glide) {
  var root = typeof glide.selector === 'string' ? document.querySelector(glide.selector) : glide.selector;
  if (!root) return;
  var lastWidth = root.getBoundingClientRect().width;
  var remeasure = function () {
    var w = root.getBoundingClientRect().width;
    if (Math.abs(w - lastWidth) > 0.5) {
      lastWidth = w;
      glide.update();
    }
  };
  if ('ResizeObserver' in window) {
    new ResizeObserver(remeasure).observe(root);
  }
  window.addEventListener('load', function () { lastWidth = -1; remeasure(); });
});
