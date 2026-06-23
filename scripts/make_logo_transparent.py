from PIL import Image
import math
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))

def color_dist(c1, c2):
    return math.sqrt(sum((a - b) ** 2 for a, b in zip(c1, c2)))

def remove_light_bg(path, tolerance=35):
    img = Image.open(path).convert("RGBA")
    pixels = img.load()
    w, h = img.size

    corners = [pixels[0, 0][:3], pixels[w - 1, 0][:3], pixels[0, h - 1][:3], pixels[w - 1, h - 1][:3]]
    bg = tuple(sum(c[i] for c in corners) // 4 for i in range(3))

    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if color_dist((r, g, b), bg) <= tolerance:
                pixels[x, y] = (r, g, b, 0)

    img.save(path, "PNG")

def remove_dark_bg(path, tolerance=45):
    img = Image.open(path).convert("RGBA")
    pixels = img.load()
    w, h = img.size

    corners = [pixels[0, 0][:3], pixels[w - 1, 0][:3], pixels[0, h - 1][:3], pixels[w - 1, h - 1][:3]]
    bg = tuple(sum(c[i] for c in corners) // 4 for i in range(3))

    for y in range(h):
        for x in range(w):
            r, g, b, a = pixels[x, y]
            if color_dist((r, g, b), bg) <= tolerance:
                pixels[x, y] = (r, g, b, 0)
            elif r < 80 and g < 80 and b < 90 and max(r, g, b) - min(r, g, b) < 25:
                pixels[x, y] = (r, g, b, 0)

    img.save(path, "PNG")

if __name__ == "__main__":
    remove_light_bg(os.path.join(ROOT, "images", "apex-logo.png"), tolerance=40)
    remove_dark_bg(os.path.join(ROOT, "images", "apex-logo-mark.png"), tolerance=55)
    print("Done")
