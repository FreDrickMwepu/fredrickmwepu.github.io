# Trims the rendered BUILD letters and saves them for the footer (src/assets/art/build-letters.webp),
# printing the width and height in em of the 400 px render so the CSS can size it like the text.
from PIL import Image
im = Image.open('tools/build_letters/build.png').convert('RGBA')
bb = im.getbbox(); im = im.crop(bb)
im.save('src/assets/art/build-letters.webp', 'WEBP', quality=88, method=6)
print('size', im.size, 'width_em', round(im.width / 400, 3), 'height_em', round(im.height / 400, 3))
