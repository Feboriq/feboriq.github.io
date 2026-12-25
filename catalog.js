'use strict';

function selectApps(apps, kind) {
  if (kind === 'featured') {
    return ['slotdefense', 'autorun']
      .map(id => apps.find(app => app.id === id))
      .filter(Boolean);
  }
  const priority = {new: 0, updated: 1, '': 2};
  return apps.filter(app => kind === 'all' || app.kind === kind)
    .sort((a,b) => priority[a.badge] - priority[b.badge] || a.title.localeCompare(b.title,'ko'));
}

function card(app, featured) {
  if (!/^[a-z][a-z0-9]{1,39}$/.test(app.id)) throw Error('Invalid app ID');
  const base = '/document/' + app.id + '/';
  function add(parent, type, text, className) {
    const el = document.createElement(type);
    if (className) el.className = className;
    if (text) el.textContent = text;
    parent.append(el);
    return el;
  }
  const article = document.createElement('article');
  const intro = add(article, 'a', '', 'app');
  intro.href = base + 'intro/';
  const icon = add(intro, 'img');
  icon.src = base + 'icon.png';
  icon.width = icon.height = 84;
  icon.alt = '';
  const label = add(intro, 'small', app.label);
  if (app.badge) add(label, 'span', app.badge === 'new' ? '신규' : '업데이트', 'badge');
  add(intro, featured ? 'h3' : 'h2', app.title, 'title');
  add(intro, 'p', app.summary);
  const links = add(article, 'div', '', 'legal');
  add(links, 'a', '개인정보처리방침').href = base + 'policy/';
  add(links, 'a', '이용약관').href = base + 'policy/terms/';
  if (app.play === 'com.feboriq.' + app.id) {
    add(links, 'a', 'Google Play ↗', 'play').href =
      'https://play.google.com/store/apps/details?id=' + app.play;
  }
  return article;
}

async function start() {
  const notice = document.querySelector('#notice');
  try {
    const response = await fetch('/document/apps.json', {cache: 'no-cache'});
    if (!response.ok) throw Error('Catalog unavailable');
    const apps = await response.json();
    if (!Array.isArray(apps) || !apps.length) throw Error('Empty catalog');
    const featured = document.querySelector('#featured');
    if (featured) {
      featured.replaceChildren(...selectApps(apps,'featured').map(app => card(app,true)));
    } else {
      const entries = new Map(apps.map(app => [app, card(app,false)]));
      const buttons = document.querySelectorAll('[data-kind]');
      function render() {
        const key = location.hash.slice(1);
        const kind = ['game','utility'].includes(key) ? key : 'all';
        const results = selectApps(apps,kind);
        for (const button of buttons) {
          button.setAttribute('aria-pressed', String(button.dataset.kind === kind));
        }
        document.querySelector('#catalog').replaceChildren(...results.map(app => entries.get(app)));
        document.querySelector('#count').textContent = results.length + '개';
      }
      for (const button of buttons) button.onclick = () => { location.hash = button.dataset.kind; };
      window.addEventListener('hashchange',render);
      render();
      document.querySelector('.filters').hidden = false;
    }
    notice.hidden = true;
  } catch {
    notice.firstChild.textContent = '앱 목록을 불러오지 못했습니다. ';
  }
}

if (typeof document !== 'undefined') start();
