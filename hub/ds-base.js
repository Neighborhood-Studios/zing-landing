// Loads the Zing stylesheet that sits beside this page.
(() => {
  const l = document.createElement('link');
  l.rel = 'stylesheet'; l.href = './styles.css';
  document.head.appendChild(l);
})();
