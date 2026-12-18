from pathlib import Path
import re

for path in ('index.html','apps/index.html'):
    html = Path(path).read_text()
    assert '페보리큐' in html and 'href="/"' in html and 'href="/apps/"' in html
    assert 'src="/catalog.js"' in html and 'href="/document/"' in html
    for url in re.findall(r'(?:href|src)="([^"]+)"', html):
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
