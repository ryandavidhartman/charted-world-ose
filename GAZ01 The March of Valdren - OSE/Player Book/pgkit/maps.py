"""Write the book's maps as one PDF, a map to a page, each the right way up, for use on screen or a table.

    python3 maps.py   # writes The_March_of_Valdren_Maps.pdf (not tracked in git); copy it up beside the guide
"""
from PIL import Image

SRC = '../../images/'
MAPS = ['valdren_overview_map.png', 'valdren_detail_map.png',
        'glasshaven_plan.png', 'kestrel_plan.png', 'tairsey_plan.png']
LONG = 3300   # longest side in pixels: 11 in at 300 dpi

pages = []
for name in MAPS:
    im = Image.open(SRC + name).convert('RGB')
    k = LONG / max(im.size)
    if k < 1:
        im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
    pages.append(im)
pages[0].save('The_March_of_Valdren_Maps.pdf', save_all=True, append_images=pages[1:], resolution=300, quality=88)
print('ok', len(pages), 'maps')
