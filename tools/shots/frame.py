from PIL import Image, ImageDraw, ImageFilter
def frame(src, out, win_w, margin, radius, crop=None, quality=86):
    im = Image.open(src).convert("RGB")
    if crop: im = im.crop(crop)
    win_h = round(win_w * im.size[1] / im.size[0])
    im = im.resize((win_w, win_h), Image.LANCZOS)
    W, H = win_w + 2*margin, win_h + 2*margin
    canvas = Image.new("RGBA", (W, H), (0,0,0,0))
    # shadow
    sh = Image.new("L", (W, H), 0)
    d = ImageDraw.Draw(sh)
    oy = margin*0.33
    d.rounded_rectangle([margin, margin+oy, margin+win_w, margin+win_h+oy], radius, fill=60)
    sh = sh.filter(ImageFilter.GaussianBlur(margin*0.42))
    sh2 = Image.new("L", (W, H), 0); ImageDraw.Draw(sh2).rounded_rectangle([margin, margin+2, margin+win_w, margin+win_h+2], radius, fill=40)
    sh2 = sh2.filter(ImageFilter.GaussianBlur(3))
    shadow = Image.new("RGBA", (W, H), (20,20,30,0)); shadow.putalpha(Image.eval(Image.fromarray(__import__('numpy').maximum(__import__('numpy').array(sh), __import__('numpy').array(sh2))), lambda v: v))
    canvas = Image.alpha_composite(canvas, shadow)
    mask = Image.new("L", (win_w, win_h), 0); ImageDraw.Draw(mask).rounded_rectangle([0,0,win_w-1,win_h-1], radius, fill=255)
    win = im.convert("RGBA"); win.putalpha(mask)
    canvas.alpha_composite(win, (margin, margin))
    ImageDraw.Draw(canvas).rounded_rectangle([margin, margin, margin+win_w-1, margin+win_h-1], radius, outline=(0,0,0,30), width=2)
    canvas.save(out, "WEBP", quality=quality, method=6)
    return canvas.size
if __name__ == "__main__":
    S = "/tmp/shots/"; O = "/tmp/out/"
    k = 2880/2000  # design/golive scale (1440 wide shots)
    j = 2560/2000  # 1280 wide shots
    for name in ["split:win-twoviews", "changes:win-changes", "claude:win-claude", "team:win-team-chat"]:
        a, b = name.split(":"); print(b, frame(S+a+".png", O+b+".webp", 1280, 72, 22))
    print("win-ask-claude", frame(S+"ask.png", O+"win-ask-claude.webp", 2400, 72, 28))
    print("win-design-editor", frame(S+"design.png", O+"win-design-editor.webp", 2400, 72, 28))
    c = lambda x0,y0,x1,y1,s: (round(x0*s),round(y0*s),round(x1*s),round(y1*s))
    print("panel-layers", frame(S+"design.png", O+"panel-layers.webp", 432, 24, 18, crop=c(0,128,332,458,k)))
    print("panel-design", frame(S+"design.png", O+"panel-design.webp", 504, 24, 18, crop=c(1612,70,2000,470,k)))
    print("panel-commit", frame(S+"golive.png", O+"panel-commit.webp", 596, 24, 18, crop=c(1429,72,1926,420,k)))
    print("panel-claude", frame(S+"ask-light.png", O+"panel-claude.webp", 636, 24, 30, crop=(960,226,1920,1112)))
