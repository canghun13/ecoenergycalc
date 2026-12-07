// Google Analytics
(function() {
  var script = document.createElement('script');
  script.async = true;
  script.src = 'https://www.googletagmanager.com/gtag/js?id=G-VJ2TBL22CE';
  document.head.appendChild(script);
})();
window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
gtag('js', new Date());
gtag('config', 'G-VJ2TBL22CE');

document.addEventListener('DOMContentLoaded', function () {
  const nav = `
  <header class="site-header">
    <div class="container">
      <a href="/" class="logo">Eco<span>Energy</span>Calc</a>
      <nav class="site-nav">
        <button class="nav-toggle" aria-label="Toggle menu">&#9776;</button>
        <ul class="nav-links">
          <li id="nav-tools"><a href="/tools/">Tools</a></li>
          <li id="nav-compare"><a href="/compare/">Compare</a></li>
          <li id="nav-blog"><a href="/blog/">Blog</a></li>
          <li id="nav-glossary"><a href="/glossary/">Glossary</a></li>
          <li><a href="/about.html">About</a></li>
          <li><a href="/contact.html">Contact</a></li>
        </ul>
      </nav>
    </div>
  </header>`;

  const footer = `
  <footer class="site-footer">
    <div class="container">
      <div class="sf-row">
        <a href="/" class="logo">Eco<span>Energy</span>Calc</a>
        <nav class="sf-links" aria-label="Footer">
          <a href="/tools/">Tools</a>
          <a href="/compare/">Compare</a>
          <a href="/blog/">Blog</a>
          <a href="/glossary/">Glossary</a>
          <a href="/about.html">About</a>
          <a href="/contact.html">Contact</a>
          <a href="/privacy.html">Privacy</a>
          <a href="/terms.html">Terms</a>
          <a href="/disclosure.html">Advertising disclosure</a>
        </nav>
      </div>
      <p class="sf-note">&copy; ${new Date().getFullYear()} EcoEnergyCalc.com. Estimates are for information only; check major decisions with a qualified energy or financial professional.</p>
    </div>
  </footer>`;

  document.body.insertAdjacentHTML('afterbegin', nav);
  document.body.insertAdjacentHTML('beforeend', footer);

  const currentPath = window.location.pathname;

  if (currentPath.startsWith('/tools/') || currentPath === '/tools') {
    const toolsLink = document.querySelector('#nav-tools > a');
    if (toolsLink) toolsLink.classList.add('nav-active');
  }

  if (currentPath.startsWith('/compare/') || currentPath === '/compare') {
    const compareLink = document.querySelector('#nav-compare > a');
    if (compareLink) compareLink.classList.add('nav-active');
  }

  if (currentPath.startsWith('/blog/') || currentPath === '/blog') {
    const blogLink = document.querySelector('#nav-blog > a');
    if (blogLink) blogLink.classList.add('nav-active');
  }

  if (currentPath.startsWith('/glossary/') || currentPath === '/glossary') {
    const glossaryLink = document.querySelector('#nav-glossary > a');
    if (glossaryLink) glossaryLink.classList.add('nav-active');
  }

  const navToggle = document.querySelector('.nav-toggle');
  const navLinks = document.querySelector('.nav-links');
  if (navToggle && navLinks) {
    navToggle.addEventListener('click', () => navLinks.classList.toggle('open'));
  }
});


// Calculator input validation: blocks a calculation when a field is blank,
// not a number, or outside its min/max range, instead of silently using a default.
(function () {
  function fmt(n) { return Number(n).toLocaleString('en-US'); }
  function clearError(input) {
    var msg = input.parentNode && input.parentNode.querySelector('.field-error[data-for="' + input.id + '"]');
    if (msg) msg.parentNode.removeChild(msg);
    input.removeAttribute('aria-invalid');
    input.style.borderColor = '';
  }
  function showError(input, text) {
    clearError(input);
    var p = document.createElement('p');
    p.className = 'field-error';
    p.setAttribute('data-for', input.id);
    p.setAttribute('role', 'alert');
    p.style.cssText = 'color:#f87171;font-size:0.85rem;margin:4px 0 0;';
    p.textContent = text;
    input.setAttribute('aria-invalid', 'true');
    input.style.borderColor = '#f87171';
    var after = input.nextElementSibling && input.nextElementSibling.tagName === 'SMALL' ? input.nextElementSibling : input;
    after.parentNode.insertBefore(p, after.nextSibling);
  }
  function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }
  function check(input) {
    var raw = String(input.value).trim();
    var needed = input.required || input.defaultValue !== '';
    if (raw === '') {
      if (input.validity && input.validity.badInput) return 'Enter a number.';
      return needed ? 'Enter a value.' : null;
    }
    var n = Number(raw);
    if (!isFinite(n)) return 'Enter a number.';
    var min = input.min === '' ? null : Number(input.min);
    var max = input.max === '' ? null : Number(input.max);
    if (min === null && n < 0) return 'Enter a value of 0 or more.';
    if (min !== null && max !== null && (n < min || n > max)) return 'Enter a value from ' + fmt(min) + ' to ' + fmt(max) + '.';
    if (min !== null && n < min) return 'Enter a value of ' + fmt(min) + ' or more.';
    if (max !== null && n > max) return 'Enter a value of ' + fmt(max) + ' or less.';
    return null;
  }
  document.addEventListener('click', function (e) {
    var btn = e.target.closest && e.target.closest('.calc-box .btn-primary');
    if (!btn) return;
    var box = btn.closest('.calc-box');
    var first = null;
    box.querySelectorAll('input[type="number"]').forEach(function (input) {
      if (!visible(input)) { clearError(input); return; }
      var err = check(input);
      if (err) { showError(input, err); if (!first) first = input; } else clearError(input);
    });
    if (first) {
      e.preventDefault();
      e.stopImmediatePropagation();
      box.querySelectorAll('.result-box-tool.visible').forEach(function (r) { r.classList.remove('visible'); });
      first.focus();
    }
  }, true);
  document.addEventListener('input', function (e) {
    if (e.target.matches && e.target.matches('.calc-box input[type="number"]')) clearError(e.target);
  });
})();
