// Role filter: highlight the pages each reader role should read; remembered across pages.
(function () {
  var KEY = 'wlGuideRole';
  var nav = document.querySelector('.side-nav');
  if (!nav) return;
  var buttons = nav.querySelectorAll('.rfilter button');
  var items = nav.querySelectorAll('li[data-roles]');
  function apply(role) {
    buttons.forEach(function (b) { b.classList.toggle('on', b.dataset.role === role); });
    items.forEach(function (li) {
      var hit = !role || (' ' + li.dataset.roles + ' ').indexOf(' ' + role + ' ') >= 0;
      li.classList.toggle('dim', !!role && !hit);
      li.classList.toggle('hit', !!role && hit);
    });
    document.body.dataset.role = role || '';
    if (role) {
      nav.querySelectorAll('details').forEach(function (d) {
        if (d.querySelector('li.hit')) d.open = true;
      });
    }
  }
  var saved = '';
  try { saved = localStorage.getItem(KEY) || ''; } catch (e) {}
  apply(saved);
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      var r = b.dataset.role;
      try { localStorage.setItem(KEY, r); } catch (e) {}
      apply(r);
    });
  });
  // role chips on a page: remember the role, then go to its reading list
  document.querySelectorAll('.roles a.rc').forEach(function (a) {
    a.addEventListener('click', function () {
      var m = (a.className.match(/r-([a-z]+)/) || [])[1];
      if (m) { try { localStorage.setItem(KEY, m); } catch (e) {} }
    });
  });
  // on the contents page, highlight the chosen role's row
  var row = location.hash.match(/^#role-([a-z]+)/);
  if (row) {
    var el = document.getElementById('role-' + row[1]);
    if (el) { var tr = el.closest('tr'); if (tr) tr.classList.add('rowhit'); }
  }
})();

/* copy button for AI prompt */
document.querySelectorAll('.aiprompt').forEach(function (box) {
  var pre = box.querySelector('pre'); if (!pre) return;
  var b = document.createElement('button'); b.type = 'button'; b.className = 'copybtn'; b.textContent = '複製提示詞';
  b.addEventListener('click', function () {
    navigator.clipboard.writeText(pre.innerText).then(function () { b.textContent = '已複製'; setTimeout(function () { b.textContent = '複製提示詞'; }, 2000); });
  });
  box.insertBefore(b, pre);
});
