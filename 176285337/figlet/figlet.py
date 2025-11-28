import sys
import random
from pyfiglet import Figlet

figlet = Figlet()
fonts = figlet.getFonts()

if len(sys.argv) == 1:
    # Use random font
    font = random.choice(fonts)

elif len(sys.argv) == 3 and (sys.argv[1] == "-f" or sys.argv[1] == "--font"):
    if sys.argv[2] in fonts:
        font = sys.argv[2]
    else:
        sys.exit("Invalid font.")
else:
    sys.exit("Usage: python figlet.py [-f FONTNAME]")


figlet.setFont(font=font)
text = input("Input: ")
print(figlet.renderText(text))
