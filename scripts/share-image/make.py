# Makes the picture shown when the site is shared (WhatsApp, Facebook, ...): 1200 x 630.
# Run from the project folder: python3 scripts/share-image/make.py   (needs Pillow)
from PIL import Image, ImageChops

W, H = 1200, 630
bg = Image.new('RGB', (W, H), (246, 242, 236))
house = Image.open('src/assets/images/hero-haus-skizze.png').convert('RGB')
hw = 1080
# lift the picture's light paper to pure white, so no edge shows against the beige
house = house.point(lambda v: min(255, round(v * 255 / 236)))
house = house.resize((hw, round(house.height * hw / house.width)), Image.LANCZOS)
layer = Image.new('RGB', (W, H), (255, 255, 255))
layer.paste(house, (W - hw + 20, H - house.height + 40))
out = ImageChops.multiply(bg, layer)  # the paper of the picture melts into the beige

logo = Image.open('src/assets/logo-bauer.png').convert('RGBA')
lh = 74
logo = logo.resize((round(logo.width * lh / logo.height), lh), Image.LANCZOS)
out.paste(logo, (56, 48), logo)
out.save('public/share.jpg', quality=86, optimize=True, progressive=True)
print('public/share.jpg', out.size)
