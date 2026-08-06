import fs from "fs";
import path from "path";
import sharp from "sharp";

const imagesDir = path.join(process.cwd(), "public", "images");

const jobs = [
  { file: "hero-full.png", maxWidth: 1920, quality: 82 },
  { file: "packaging-nanaqaisi-front.png", maxWidth: 1400, quality: 82 },
  { file: "packaging-nanaqaisi-logo.png", maxWidth: 1400, quality: 82 },
  { file: "packaging-nanaqaisi-back.png", maxWidth: 1400, quality: 82 },
  { file: "packaging-nanaqaisi-label.png", maxWidth: 1400, quality: 82 },
  { file: "product-3.png", maxWidth: 960, quality: 82 },
  { file: "nanaqaisi-product.png", maxWidth: 960, quality: 82 },
  { file: "product-1.jpg", maxWidth: 960, quality: 82 },
  { file: "product-2.png", maxWidth: 960, quality: 82 },
  { file: "hero-product.png", maxWidth: 960, quality: 82 },
  { file: "obele-bag.png", maxWidth: 960, quality: 82 },
  { file: "event.jpg", maxWidth: 1200, quality: 82 },
  { file: "brand-pattern-tile.jpg", maxWidth: 320, quality: 75 },
  { file: "journey-idea.png", maxWidth: 128, quality: 85 },
  { file: "journey-recipe.png", maxWidth: 128, quality: 85 },
  { file: "journey-packaging.png", maxWidth: 128, quality: 85 },
  { file: "journey-festival.png", maxWidth: 128, quality: 85 },
  { file: "journey-manufacturing.png", maxWidth: 128, quality: 85 },
  { file: "journey-retail.png", maxWidth: 128, quality: 85 },
  { file: "icon-sustainable.png", maxWidth: 128, quality: 85 },
  { file: "icon-fair-partnerships.png", maxWidth: 128, quality: 85 },
  { file: "icon-community-first.png", maxWidth: 128, quality: 85 },
  { file: "icon-eco-packaging.png", maxWidth: 128, quality: 85 },
];

async function optimize({ file, maxWidth, quality }) {
  const inputPath = path.join(imagesDir, file);
  if (!fs.existsSync(inputPath)) {
    console.log(`skip missing: ${file}`);
    return;
  }

  const outputPath = path.join(
    imagesDir,
    `${path.parse(file).name}.webp`
  );

  const image = sharp(inputPath);
  const metadata = await image.metadata();
  const width = metadata.width ?? maxWidth;
  const targetWidth = Math.min(width, maxWidth);

  await image
    .resize({ width: targetWidth, withoutEnlargement: true })
    .webp({ quality, effort: 4 })
    .toFile(outputPath);

  const before = fs.statSync(inputPath).size;
  const after = fs.statSync(outputPath).size;
  console.log(
    `${file} -> ${path.basename(outputPath)} (${Math.round(before / 1024)}KB -> ${Math.round(after / 1024)}KB)`
  );
}

for (const job of jobs) {
  await optimize(job);
}

console.log("Done.");
