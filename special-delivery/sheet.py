# Joins the studio pictures into one labelled character sheet: python3 sheet.py full.png bolt.png pip.png out.png
import sys, os; from PIL import Image, ImageDraw, ImageFont
a, b, c = (Image.open(p).convert('RGB') for p in sys.argv[1:4]); W = a.width; h = W // 2; b, c = (i.resize((h, round(i.height * h / i.width)), Image.LANCZOS) for i in (b, c)); o = Image.new('RGB', (W, a.height + b.height)); o.paste(a, (0, 0)); o.paste(b, (0, a.height)); o.paste(c, (h, a.height)); d = ImageDraw.Draw(o)
F = next((p for p in ('/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf', '/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf') if os.path.exists(p)), None); f = lambda s: ImageFont.truetype(F, s) if F else ImageFont.load_default(s)
d.text((W - 30, 24), 'SPECIAL DELIVERY', 'white', f(34), anchor='ra'); d.text((W - 30, 66), 'Bolt and Pip', '#ffc766', f(26), anchor='ra'); d.line([(0, a.height), (W, a.height)], '#16202e', 6); d.line([(h, a.height), (h, o.height)], '#16202e', 6)
for x in (0, h):
    for i, t in enumerate(('HAPPY', 'SCARED', 'ANGRY', 'SHOCKED')): d.text((x + 18 + (i % 2) * h // 2, a.height + b.height // 2 * (i // 2) + 16), t, '#ffc766', f(22))
o.save(sys.argv[4])
