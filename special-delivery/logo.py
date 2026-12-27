# The sign on the side of the mail ship.
import os; from PIL import Image, ImageDraw, ImageFont
F = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'; im = Image.new('RGB', (1024, 320), '#e9dfc8'); d = ImageDraw.Draw(im); d.rectangle((0, 226, 1024, 262), fill='#b3261f'); d.rectangle((0, 276, 1024, 288), fill='#23406b'); d.text((250, 45), 'STAR MAIL', fill='#23406b', font=ImageFont.truetype(F, 118)); d.rectangle((40, 52, 220, 172), fill='#ffffff', outline='#b3261f', width=9); d.line((44, 56, 130, 120, 216, 56), fill='#b3261f', width=9); im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex/ui/starmail.png'))
def label(n, size, bg, rows):
    im = Image.new('RGB', size, bg); d = ImageDraw.Draw(im)
    for y, px, col, t in rows: d.text((size[0] / 2, y), t, fill=col, font=ImageFont.truetype(F, px), anchor='mm')
    im.save(os.path.join(os.path.dirname(os.path.abspath(__file__)), 'tex/ui/%s.png' % n))
label('manual', (480, 640), '#a3221c', [(150, 78, '#f6e6c0', 'SHIP'), (240, 78, '#f6e6c0', 'MANUAL'), (400, 34, '#f6e6c0', 'Please read'), (450, 44, '#ffd23c', 'BEFORE'), (500, 34, '#f6e6c0', 'falling')])
label('emerg', (640, 200), '#c4201a', [(70, 72, '#ffffff', 'EMERGENCY'), (150, 46, '#ffe08a', 'PULL ONLY IF DOOMED')])
label('coffee', (480, 110), '#f3e8cf', [(56, 62, '#4a2a18', 'COFFEE')])
