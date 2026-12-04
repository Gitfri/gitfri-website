import glob,sys
from PIL import Image
n=sys.argv[1]; fs=sorted(glob.glob(f'/tmp/{n}-*.png'),key=lambda f:int(f.rsplit('-',1)[1][:-4]))
W=Image.new('RGB',(720*3,405*((len(fs)+2)//3)),'white')
for i,f in enumerate(fs): W.paste(Image.open(f).resize((720,405)),((i%3)*720,(i//3)*405))
W.save(f'/tmp/g-{n}.png'); print(len(fs))
