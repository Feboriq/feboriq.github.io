from pathlib import Path
import re

fairy = 'https://fairy.hada.io/@feboriq#support'

for path in ('index.html','apps/index.html'):
    html = Path(path).read_text()
    assert '페보리큐' in html and 'href="/"' in html and 'href="/apps/"' in html
    assert 'src="/catalog.js"' in html and 'href="/document/"' in html
    for url in re.findall(r'(?:href|src)="([^"]+)"', html):
        if path == 'index.html' and url == fairy:
            continue
        if url.startswith('mailto:') or url.startswith('/document/'):
            continue
        dest, _, anchor = url.partition('#')
        file = Path(dest.lstrip('/') or '.') if dest else Path(path)
        if file.is_dir():
            file /= 'index.html'
        assert file.is_file(), url
        if anchor:
            assert f'id="{anchor}"' in file.read_text()
assert 'id="featured"' in Path('index.html').read_text()
assert 'id="catalog"' in Path('apps/index.html').read_text()

home = Path('index.html').read_text()
assert 'href="#support"' in home and 'href="/#support"' in Path('apps/index.html').read_text()
assert home.count('id="support"') == 1
support = home.split('id="support"', 1)[1].split('</section>', 1)[0]
assert home.count(fairy) == 1
assert f'href="{fairy}"' in support and 'Fairy에서 페보리큐 응원하기' in support
for phrase in ('광고 없이, 오래도록.', '페보리큐의 모든 앱은 무료로 이용할 수 있습니다.',
               '보내주신 후원은 새로운 앱을 만들고 기존 앱을 개선하는 데 소중히 사용됩니다.',
               '♡ 개발자 응원하기', 'Fairy 열기', '선택 사항', 'Fairy 웹페이지'):
    assert phrase in support, phrase
assert 'Google Play' not in support
assert '안드로이드' in home and '윈도우' in home
