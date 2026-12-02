/* التوجيه بالـ hash */
App.route = () => {
  const [r, arg] = (location.hash.slice(1) || 'home').split('/');
  const fn = App.views[r] || App.views.home;
  $('#view').innerHTML = fn(arg);
  const key = r === 'island' ? 'maps' : r;
  document.querySelectorAll('#nav a').forEach(a => {
    if (a.dataset.r === key) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current');
  });
  window.scrollTo({ top: 0 }); $('#view').focus({ preventScroll: true });
};
window.addEventListener('hashchange', App.route);
