/* 手机端三横下拉导航（venilla，无依赖） */
(function () {
  if (window.__mnavInit) return;
  window.__mnavInit = true;
  try {
    var lp = location.pathname;
    if (/^\/(anli|news)\/(index\.html)?$/i.test(lp) || /^\/news\/(cjwt|gsxw|hydt)\/(index\.html)?$/i.test(lp)) document.body.classList.add('m-case-list');
  } catch (e) {}

  var MQ = '(max-width: 760px)';

  function isActive(href) {
    var p;
    try { p = new URL(href, location.href).pathname; } catch (e) { return false; }
    var here = location.pathname;
    if (p === '/') return here === '/' || here === '/index.html';
    if (p === '/anli/') return here.indexOf('/anli') === 0 || here.indexOf('/news') === 0;
    return here.indexOf(p) === 0;
  }

  function build() {
    var nav = document.querySelector('.nav');
    if (!nav || document.querySelector('.m-navbar')) return;
    var links = [].slice.call(nav.querySelectorAll('.wrap a'));
    if (!links.length) return;

    var box = document.createElement('div');
    box.className = 'm-navbar';

    var inner = document.createElement('div');
    inner.className = 'm-nav-inner';

    var cur = document.createElement('span');
    cur.className = 'm-nav-cur';

    var btn = document.createElement('button');
    btn.className = 'm-nav-btn';
    btn.type = 'button';
    btn.setAttribute('aria-label', '打开导航菜单');
    btn.innerHTML = '<i></i><i></i><i></i>';

    var panel = document.createElement('div');
    panel.className = 'm-nav-panel';

    var activeText = '';
    links.forEach(function (a) {
      var span = a.querySelector('span');
      var text = (span ? span.textContent : a.textContent).trim();
      var href = a.getAttribute('href') || '#';
      var item = document.createElement('a');
      item.href = href;
      item.textContent = text;
      if (isActive(href)) { item.className = 'cur'; activeText = text; }
      item.addEventListener('click', function () { box.classList.remove('open'); });
      panel.appendChild(item);
    });

    var extra = document.createElement('a');
    extra.href = '/changjianwenti.html';
    extra.textContent = '常见问题';
    if (/changjianwenti\.html$/i.test(location.pathname)) extra.className = 'cur';
    extra.addEventListener('click', function () { box.classList.remove('open'); });
    panel.appendChild(extra);

    cur.textContent = activeText || '导航';

    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      box.classList.toggle('open');
    });

    inner.appendChild(cur);
    inner.appendChild(btn);
    box.appendChild(inner);
    box.appendChild(panel);
    var host = document.querySelector('.head .wrap') || document.querySelector('.head') || nav.parentNode || nav;
    host.appendChild(box);

    document.addEventListener('click', function (e) {
      if (!box.contains(e.target)) box.classList.remove('open');
    });
  }

  function destroy() {
    var box = document.querySelector('.m-navbar');
    if (box) box.parentNode.removeChild(box);
  }

  function sync() {
    if (window.matchMedia(MQ).matches) build(); else destroy();
  }

  sync();
  if (window.matchMedia) {
    var mq = window.matchMedia(MQ);
    if (mq.addEventListener) mq.addEventListener('change', sync);
    else if (mq.addListener) mq.addListener(sync);
  }
})();
/* 手机端页头：向上滑动显示、向下滑动隐藏 */
(function () {
  if (window.__mScrollInit) return;
  window.__mScrollInit = true;
  var mq = window.matchMedia('(max-width: 760px)');
  var last = window.pageYOffset || 0, acc = 0, hidden = false;
  function setHidden(v) {
    if (v === hidden) return;
    hidden = v;
    document.body.classList.toggle('m-head-hide', v);
    if (v) {
      var box = document.querySelector('.m-navbar');
      if (box) box.classList.remove('open');
    }
  }
  function onScroll() {
    if (!mq.matches) { setHidden(false); return; }
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var d = y - last; last = y;
    if (y <= 60) { acc = 0; setHidden(false); return; }
    acc += d;
    if (acc > 8) { acc = 0; setHidden(true); }
    else if (acc < -8) { acc = 0; setHidden(false); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
})();