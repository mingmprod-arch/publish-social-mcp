from html.parser import HTMLParser
from pathlib import Path
from urllib.parse import urljoin,urldefrag
import xml.etree.ElementTree as ET
root='https://mingmprod-arch.github.io/publish-social-mcp/'
pages={n.text for n in ET.parse('sitemap.xml').findall('./{*}url/{*}loc')}
class Links(HTMLParser):
    def handle_starttag(self,tag,attrs):
        if tag=='a' and dict(attrs).get('href'):
            links.add(urldefrag(urljoin(page,dict(attrs)['href']))[0])
seen=set()
queue=[root]
while queue:
    page=queue.pop()
    if page in seen:continue
    seen.add(page)
    links=set()
    Links().feed(Path(page[len(root):]+('index.html' if page.endswith('/') else '')).read_text())
    queue.extend((links & pages)-seen)
print('Linked pages',len(seen),'of',len(pages),'unreachable:',sorted(pages-seen))
assert pages==seen
