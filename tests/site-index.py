"""Check only the public, static GitHub Pages sitemap and its documents."""
import concurrent.futures, html, pathlib, re, sys, urllib.request, xml.etree.ElementTree as ET
base = 'https://mingmprod-arch.github.io/publish-social-mcp/'
live = '--live' in sys.argv
def read(path):
    if live:
        with urllib.request.urlopen(base + path, timeout=12) as response:
            assert response.geturl() == base + path, path
            return response.read().decode()
    return pathlib.Path(path or '.').joinpath('index.html').read_text() if not path or path.endswith('/') else pathlib.Path(path).read_text()
urls = [node.text for node in ET.fromstring(read('sitemap.xml')).findall('./{*}url/{*}loc')]
assert base in urls and len(set(urls)) == len(urls)
def verify(url):
    assert url.startswith(base) and '..' not in url
    content = read(url[len(base):])
    assert not re.search('noindex', content, re.I), url
    tags = re.findall(r'<link\b[^>]+>', content, re.I)
    canonical = [tag for tag in tags if 'canonical' in tag.lower()]
    assert len(canonical)==1 and url in html.unescape(canonical[0]), (url, canonical)
    title = re.search('<title>(.+?)</title>',content,re.S|re.I)
    assert title and title[1].strip(),url
    return title[1]
with concurrent.futures.ThreadPoolExecutor(5) as pool:
    titles = list(pool.map(verify,urls))
print(len(urls),'pages checked;',len(set(titles)),'distinct titles')
