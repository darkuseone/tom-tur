# Картинка через xAI (Grok Imagine) по референсу: python3 tools/xai_img.py <референс.png> <префикс_вывода> <n> <prompt.txt>. Ключ — XAI_API_KEY из окружения (не печатать).
import base64, json, os, sys, urllib.request
ref, out, n = sys.argv[1], sys.argv[2], int(sys.argv[3])
P = open(sys.argv[4]).read()
b64 = base64.b64encode(open(ref, 'rb').read()).decode()
body = {'model': 'grok-imagine-image-2.0', 'prompt': P, 'n': n, 'image': {'url': 'data:image/png;base64,' + b64, 'type': 'image_url'},
        'aspect_ratio': '16:9', 'resolution': '2k', 'quality': 'medium', 'response_format': 'b64_json'}
rq = urllib.request.Request('https://api.x.ai/v1/images/edits', data=json.dumps(body).encode(), headers={'Authorization': 'Bearer ' + os.environ['XAI_API_KEY'], 'Content-Type': 'application/json'})
try: r = json.load(urllib.request.urlopen(rq, timeout=300))
except urllib.error.HTTPError as e: sys.exit('HTTP %s %s' % (e.code, e.read()[:600].decode()))
for i, d in enumerate(r['data']): open(f'{out}{i}.png', 'wb').write(base64.b64decode(d['b64_json']))
print({k: v for k, v in r.items() if k != 'data'}, len(r['data']))
