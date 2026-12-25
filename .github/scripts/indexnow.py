"""Tell Bing, Yandex and other IndexNow engines which pages changed.

On a push to main: the site pages changed in that push.
On a manual run: every page in sitemap.xml.
"""
import json, os, re, subprocess, sys, urllib.request

BASE = 'https://www.mirelprosolutions.com'
KEY = '75614e9b71c5a6dca407c18a19e27435'

sitemap = set(re.findall(r'<loc>([^<]+)</loc>', open('sitemap.xml', encoding='utf-8').read()))

if os.environ.get('EVENT') == 'workflow_dispatch':
    urls = sorted(sitemap)
else:
    before = os.environ.get('BEFORE', '')
    rng = [before, 'HEAD'] if before and set(before) != {'0'} else ['HEAD~1', 'HEAD']
    files = subprocess.run(['git', 'diff', '--name-only', *rng], capture_output=True, text=True, check=True).stdout.split()
    urls = set()
    for f in files:
        if f == 'sitemap.xml':
            continue
        if f.endswith('index.html'):
            u = BASE + '/' + f[:-len('index.html')]
            if u in sitemap:
                urls.add(u)
    urls = sorted(urls)

if not urls:
    print('No site pages changed; nothing to submit.')
    sys.exit(0)

body = json.dumps({'host': 'www.mirelprosolutions.com', 'key': KEY,
                   'keyLocation': f'{BASE}/{KEY}.txt', 'urlList': urls}).encode()
req = urllib.request.Request('https://api.indexnow.org/indexnow', data=body,
                             headers={'Content-Type': 'application/json; charset=utf-8'})
try:
    with urllib.request.urlopen(req, timeout=30) as r:
        print('IndexNow answered', r.status, 'for', len(urls), 'URLs:')
except urllib.error.HTTPError as e:
    print('IndexNow answered', e.code, e.read().decode(errors='replace')[:300])
    sys.exit(1)
print('\n'.join(urls))
