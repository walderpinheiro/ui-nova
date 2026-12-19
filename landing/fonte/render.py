# Diagrama o HTML montado numa largura dada (não é um navegador) e gera PNGs; lista o que passa da borda.
import sys, re, weasyprint, pymupdf, logging
logging.getLogger('weasyprint').setLevel(logging.ERROR)
src, width, out = sys.argv[1], int(sys.argv[2]), sys.argv[3]
html = open(src, encoding='utf8').read()

# A ferramenta de layout não avalia largura em @media. Aqui cada bloco @media é resolvido à mão
# para a largura pedida: o que vale é desembrulhado, o que não vale é descartado.
import tinycss2
def media_ok(prelude):
    text = tinycss2.serialize(prelude).strip().lower()
    def one(q):
        q = q.strip()
        neg = q.startswith('not ')
        if neg: q = q[4:]
        ok = True
        for part in re.split(r'\s+and\s+', q):
            part = part.strip()
            m = re.match(r'\(\s*(max|min)-width\s*:\s*([\d.]+)px\s*\)', part)
            if m:
                v = float(m.group(2)); ok &= (width <= v) if m.group(1) == 'max' else (width >= v)
            elif part in ('screen', 'all', 'only screen'):
                pass
            elif part.startswith('(hover') or part.startswith('(pointer') or part.startswith('(any-hover') or part.startswith('(any-pointer'):
                ok &= (width > 900) == ('hover: hover' in part or 'pointer: fine' in part)
            else:
                ok = False
        return ok != neg
    return any(one(q) for q in text.split(','))
def resolve(css):
    out = []
    for rule in tinycss2.parse_stylesheet(css, skip_comments=True, skip_whitespace=True):
        if rule.type == 'at-rule' and rule.lower_at_keyword == 'media' and rule.content is not None:
            if media_ok(rule.prelude):
                out.append(resolve(tinycss2.serialize(rule.content)))
        elif rule.type == 'at-rule' and rule.lower_at_keyword in ('supports', 'layer') and rule.content is not None:
            out.append('@' + rule.at_keyword + tinycss2.serialize(rule.prelude) + '{' + resolve(tinycss2.serialize(rule.content)) + '}')
        else:
            out.append(rule.serialize())
    return '\n'.join(out)
m = re.search(r'<style>([\s\S]*?)</style>', html)
html = html[:m.start(1)] + resolve(m.group(1)) + html[m.end(1):]
extra = f'@page {{ size: {width}px 30000px; margin: 0 }} html {{ width: {width}px }} .lab {{ display: none !important }} *, *::before, *::after {{ transform: none !important }}'
doc = weasyprint.HTML(string=html, base_url='.').render(stylesheets=[weasyprint.CSS(string=extra)])
page = doc.pages[0]
bad = []
maxb = 0
def walk(box, depth=0):
    global maxb
    try:
        x = box.position_x; w = box.margin_width() if hasattr(box, 'margin_width') else 0
        y = box.position_y; h = box.margin_height() if hasattr(box, 'margin_height') else 0
    except Exception:
        x = w = y = h = 0
    el = getattr(box, 'element', None)
    import math
    if el is not None and w and h and all(map(math.isfinite,(x,y,w,h))):
        maxb = max(maxb, y + h)
        right = x + w
        if right > width + 1 or x < -1:
            cls = el.get('class') or ''
            bad.append((round(right - width), round(x), el.tag, cls[:60]))
    for c in getattr(box, 'children', []) or []:
        walk(c, depth + 1)
walk(page._page_box)
seen = set(); res = []
for b in sorted(bad, reverse=True):
    k = (b[2], b[3])
    if k in seen: continue
    seen.add(k); res.append(b)
print('altura do conteúdo:', round(maxb), '| fora da borda:', len(res))
for b in res[:40]: print('  +%dpx (x=%d) <%s class="%s">' % b)
pdf = doc.write_pdf()
d = pymupdf.open(stream=pdf, filetype='pdf')
pg = d[0]
H = min(int(maxb) + 40, 30000)
step = 1500
i = 0
for top in range(0, H, step):
    clip = pymupdf.Rect(0, top * 0.75, width * 0.75, min(top + step, H) * 0.75)
    scale = 1.3333 * (1 if width > 900 else 1.6)
    pix = pg.get_pixmap(matrix=pymupdf.Matrix(scale, scale), clip=clip)
    pix.save(f'{out}-{i}.png'); i += 1
print('imagens:', i)
