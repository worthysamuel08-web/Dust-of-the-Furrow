import sys; sys.path.insert(0, __import__('os').path.join(__import__('os').path.dirname(__file__), '..'))
from engine import *
import engine as E

def ww2(c, t, tg):
    cam(c, 0.6); vgrad(c, -400, -300, W + 800, H + 600, rgb('#2a2f3a'), rgb('#3a3a36'))
    for x in range(-300, W + 300, 260): poly(c, [(x, 700), (x + 130, 520), (x + 260, 700)]); fill(c, rgb('#2f3230'))
    cam(c, 1.0)
    c.rectangle(-400, 700, W + 800, 600); fill(c, rgb('#4a3f30'))
    for x in range(-300, W + 300, 90): rr(c, x, 640, 80, 70, 14); fs(c, rgb('#8a7a55'), 4)   # sandbags
    person(c, 700, 1000, 1.25, shirt='#5f6b45', pants='#4a5236', hat='helmet', armR=-0.8, mood='worried', blink=blinking(tg, 0.3))
    person(c, 1200, 1000, 1.25, skin='#c68a5e', shirt='#5f6b45', pants='#4a5236', hat='helmet', beard='stubble',
           mouth=talking(tg, (0.6, 1.8)), flip=True, blink=blinking(tg, 1.5))
    rain(c, tg)
    lower_label(c, 'NORMANDY, 1944', ease(t / 0.5))
    screen(c); vignette(c, 0.8)

def ancient(c, t, tg):
    cam(c, 0.6); vgrad(c, -400, -300, W + 800, H + 600, rgb('#141a33'), rgb('#2a2140'))
    c.arc(1500, 180, 50, 0, 2 * math.pi); fill(c, rgb('#f3ecd0'))
    for x in range(-300, W + 300, 300): poly(c, [(x, 720), (x + 150, 420), (x + 300, 720)]); fs(c, rgb('#1f2440'), 4)
    cam(c, 0.85); animal(c, 1550, 760, 0.9, 'mammoth', '#6b4a33', '#5a3d2a')
    cam(c, 1.0)
    c.rectangle(-400, 720, W + 800, 600); fill(c, rgb('#3a2f28'))
    fire(c, tg, 960, 900, 1.1)
    person(c, 640, 1000, 1.2, skin='#c99a6e', hair='#3a2a1d', style='wild', beard='full', robe='#8a6a3a',
           mouth=talking(tg, (3.0, 4.0)), armR=-1.2, blink=blinking(tg, 0.9))
    person(c, 1280, 1000, 1.15, skin='#b07f55', hair='#2a1d16', style='long', robe='#7a5a30', flip=True, mood='happy')
    dust(c, tg, 700, 500, 520, 400, n=30, col=(1, 0.7, 0.3), a=0.6)
    lower_label(c, 'SIBERIA, 20,000 YEARS AGO', ease(t / 0.5))
    screen(c); vignette(c, 0.75)

def card(c, t, tg):
    typed_card(c, tg, [("Nobody wrote it down.", 5.3, 5.9, 520, 100), ("But the bones did.", 6.1, 6.6, 660, 100, rgb('#f4d35e'))])

def wild(c, t, tg):
    cam(c, 0.6); vgrad(c, -400, -300, W + 800, H + 600, rgb('#f2b26b'), rgb('#e88a5a'))
    c.arc(960, 520, 160, 0, 2 * math.pi); fill(c, rgb('#ffe0a0'))
    cam(c, 1.0); c.rectangle(-400, 700, W + 800, 600); fill(c, rgb('#c9a24f'))
    animal(c, 650, 950, 1.0, 'lion', '#d9a04a', '#e8c07a', blink=blinking(tg, 0.4))
    animal(c, 1350, 950, 0.9, 'deer', '#a8743f', '#c9955c', flip=True, walk=1.0)
    label_tag(c, 1000, 400, '80 km/h', back((tg - 7.6) / 0.45))
    screen(c); vignette(c, 0.6)

scenes = [
    Scene('ww2', 0, 2.6, ww2, [(0, 1.2, (900, 560, 1.1), (1000, 540, 1.15), smooth),
                               (1.2, 2.3, (1200, 560, 1.7), (1180, 560, 1.8), smooth),
                               whip_shot(2.3, 2.6, (1180, 560, 1.8))], exit='whip'),
    Scene('ancient', 2.6, 5.2, ancient, [(2.6, 4.6, (960, 600, 1.4), (960, 580, 1.08), smooth),
                                         zoom_shot(4.6, 5.2, (960, 820, 1.6))], exit='zoom'),
    Scene('card', 5.2, 7.0, card, [(5.2, 7.0, (960, 540, 1.0), (960, 540, 1.06), smooth)], enter='fade'),
    Scene('wild', 7.0, 9.0, wild, [(7.0, 9.0, (1000, 560, 1.25), (980, 560, 1.32), smooth)], enter='fade'),
]
E.SHAKES[:] = [(7.6, 8)]
END = 9.0
if __name__ == '__main__':
    if sys.argv[1] == 'stills':
        stills(scenes, END, [1.0, 1.8, 2.45, 2.7, 3.5, 5.0, 6.5, 8.0], '/tmp/demo_{:05.2f}.png')
    else:
        render(scenes, END, '/tmp/demo.mp4')
        build_bed(END, [(2.4, 'whoosh', 0.8), (6.1, 'tick', 1), (7.6, 'pop', 1)], '/tmp/demo_bed.wav', mood='mystery', seed=4)
        print('rendered')
