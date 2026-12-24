import io, re

p = 'src/content/posts.ts'
s = io.open(p, encoding='utf-8').read()

cands = {
    "electric-oven-not-heating": [
        "الفرن الكهربائي مش بيسخن أو بيسخن من ناحية واحدة؟ أسباب ضعف التسخين: السخان والثرموستات والمفتاح والباب، وإيه اللي تفحصه بنفسك قبل زيارة الفني في الزقازيق.",
        "الفرن الكهربائي مش بيسخن أو بيسخن من ناحية واحدة؟ أسباب ضعف التسخين: السخانات والثرموستات والمفتاح والباب، وإيه اللي تفحصه بنفسك قبل الفني في الزقازيق والشرقية.",
        "الفرن الكهربائي مش بيسخن أو بيسخن من ناحية واحدة؟ أسباب ضعف التسخين: السخان والثرموستات والمفتاح والباب، وإيه اللي تفحصه بنفسك قبل الفني في الزقازيق والشرقية.",
    ],
    "oven-door-heat-loss": [
        "الفرن بيسخن من بره أو باب الفرن سخن؟ أسباب تسريب الحرارة: الجلدة والمفصلات والتهوية، وإيه اللي تفحصه بنفسك قبل زيارة الفني في الزقازيق والشرقية.",
        "الفرن بيسخن من بره أو باب الفرن سخن؟ أسباب تسريب الحرارة: الجلدة والمفصلات وضعف التهوية، وإيه اللي تفحصه بنفسك قبل الفني في الزقازيق والشرقية.",
        "الفرن بيسخن من بره أو باب الفرن سخن؟ أسباب تسريب الحرارة: الجلدة والمفصلات والتهوية، وإيه اللي تفحصه بنفسك قبل ما تكلّم الفني في الزقازيق.",
    ],
    "dryer-stops-mid-cycle": [
        "المجفف بيقف قبل ما الهدوم تنشف؟ أسباب التوقف المفاجئ: الحماية الحرارية وفلتر الوبر والحساسات والباب، وإيه اللي تفحصه بنفسك قبل زيارة الفني.",
        "المجفف بيقف قبل ما الهدوم تنشف؟ أسباب التوقف المفاجئ: الحماية الحرارية وفلتر الوبر والحساسات والباب، وإيه اللي تفحصه بنفسك قبل الفني في الزقازيق.",
        "المجفف بيقف قبل ما الهدوم تنشف؟ أسباب التوقف المفاجئ: الحماية الحرارية وفلتر الوبر والحساسات والباب، وإيه اللي تفحصه بنفسك في الزقازيق والشرقية.",
    ],
}

extraB = '''      {
        type: "p",
        text: "وقبل أي فحص، اتأكد إن الفرن نفسه متساوي في مكانه ومش مايل، لأن الميل بيمنع الباب يقفل بانتظام على المحيط كله، وده بيبان كتسريب من جهة واحدة بس.",
      },
'''
extraC = '''      {
        type: "p",
        text: "وكمان فيبر الوبر الموجود في بعض الموديلات بيتملى مع الوقت ويحتاج تنضيف أو تغيير، وده بيظهر كتوقف بعد فترة تشغيل مش من أول دقيقة.",
      },
'''

for slug, add in [("oven-door-heat-loss", extraB), ("dryer-stops-mid-cycle", extraC)]:
    i = s.find('slug: "%s"' % slug)
    j = s.find('slug: "', i + 10)
    b = s[i:j]
    m = re.search(r'      \{ type: "h2", text: "[^"]*الزقازيق[^"]*" \},\n', b)
    assert m, slug
    b = b[:m.start()] + add + b[m.start():]
    s = s[:i] + b + s[j:]

for slug, options in cands.items():
    choice = next((c for c in options if 150 <= len(c) <= 155), None)
    assert choice, (slug, [len(c) for c in options])
    i = s.find('slug: "%s"' % slug)
    j = s.find('slug: "', i + 10)
    b = s[i:j]
    b = re.sub(r'(description:\s*\n\s*)"[^"]+"', lambda mm: mm.group(1) + '"' + choice + '"', b, count=1)
    s = s[:i] + b + s[j:]
    print(slug, 'desc', len(choice))

io.open(p, 'w', encoding='utf-8').write(s)

s = io.open(p, encoding='utf-8').read()
for slug in cands:
    i = s.find('slug: "%s"' % slug)
    j = s.find('slug: "', i + 10)
    b = s[i:j]
    texts = re.findall(r'text:\s*"((?:[^"\\]|\\.)*)"', b)
    items = re.findall(r'items:\s*\[(.*?)\]', b, re.S)
    iw = sum(len(" ".join(re.findall(r'"([^"]+)"', x)).split()) for x in items)
    rows = re.findall(r'rows:\s*\[(.*?)\n        \],', b, re.S)
    rw = sum(len(" ".join(re.findall(r'"([^"]+)"', x)).split()) for x in rows)
    heads = re.findall(r'head:\s*\[(.*?)\]', b)
    hw = sum(len(" ".join(re.findall(r'"([^"]+)"', x)).split()) for x in heads)
    title = re.search(r'title: "([^"]+)"', b).group(1)
    print(slug, 'words', sum(len(t.split()) for t in texts) + iw + rw + hw, 'title', len(title) + 18)
