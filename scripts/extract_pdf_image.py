import fitz
from pathlib import Path

PDF_PATH = Path(r"c:\Users\ayman\Downloads\Obele_BrandPresentation_Logo_1 2.pdf")
OUT_DIR = Path(r"D:\Projekt2026\Obele\public\images")
OUT_PATH = OUT_DIR / "story-plums.png"

pdf = fitz.open(PDF_PATH)
page = pdf[0]
blocks = page.get_text("dict")["blocks"]

label_bbox = None
for block in blocks:
    if block.get("type") != 0:
        continue
    text = "".join(
        span["text"]
        for line in block.get("lines", [])
        for span in line.get("spans", [])
    )
    if "Fruit, Memory, Magic" in text:
        label_bbox = fitz.Rect(block["bbox"])
        break

if not label_bbox:
    raise SystemExit("Could not find 'Fruit, Memory, Magic' label in PDF")

image_blocks = [
    fitz.Rect(block["bbox"])
    for block in blocks
    if block.get("type") == 1 and fitz.Rect(block["bbox"]).y1 <= label_bbox.y0
]

image_blocks.sort(key=lambda rect: label_bbox.y0 - rect.y1)
target = image_blocks[0]
print("Extracting region:", target)

pix = page.get_pixmap(matrix=fitz.Matrix(2, 2), clip=target, alpha=False)
pix.save(OUT_PATH)
print("Saved", OUT_PATH, f"{pix.width}x{pix.height}")
