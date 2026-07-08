import { createWriteStream, mkdirSync, existsSync } from 'fs';
import { join, dirname, basename } from 'path';
import { fileURLToPath } from 'url';
import https from 'https';

const __dirname = dirname(fileURLToPath(import.meta.url));
const PUBLIC = join(__dirname, '..', 'public');

// All URLs discovered from DOM extraction — with semantic local paths
const ASSETS = [
  // Favicons (already downloaded, will skip)
  ['https://www.earthsbest.com/apple-touch-icon.png', 'seo/apple-touch-icon.png'],
  ['https://www.earthsbest.com/favicon-32x32.png', 'seo/favicon-32x32.png'],
  ['https://www.earthsbest.com/favicon-16x16.png', 'seo/favicon-16x16.png'],
  ['https://www.earthsbest.com/safari-pinned-tab.svg', 'seo/safari-pinned-tab.svg'],

  // Self-hosted font (already downloaded)
  ['https://www.earthsbest.com/dist/fonts/food-truck-signage-regular7305969-webfont.woff2', 'fonts/food-truck-signage.woff2'],

  // Nav menu images
  ['https://www.earthsbest.com/uploads/generic/_600x330_fit_center-center_none/13233/Menu-sesame-street.jpg', 'images/nav/menu-sesame-street.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_600x330_fit_center-center_none/36846/starting-solids-hero-new.jpg', 'images/nav/starting-solids-hero.jpg'],

  // Age category icons - small (50x50) for mobile
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2476/getting-ready.jpg', 'images/age/sm/newborn.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2479/From-4-months.jpg', 'images/age/sm/4-months.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2482/From-6-months.jpg', 'images/age/sm/6-months.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2485/From-9-months.jpg', 'images/age/sm/9-months.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2488/From-12-months.jpg', 'images/age/sm/12-months.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_50x50_fit_center-center_none/2491/From-24-months.jpg', 'images/age/sm/24-months.jpg'],

  // Age category icons - 2x (102x102) for desktop ShopByAge grid
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10848/icon-age-newborn2@2x.jpg', 'images/age/newborn@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/40353/icon-age-4-months@2x.jpg', 'images/age/4-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10852/icon-age-6m2@2x.jpg', 'images/age/6-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/40345/icon-age-7-months@2x.jpg', 'images/age/7-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/40346/icon-age-8-months@2x.jpg', 'images/age/8-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10854/icon-age-9m@2x.jpg', 'images/age/9-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/40347/icon-age-10-months@2x.jpg', 'images/age/10-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10856/icon-age-12m@2x.jpg', 'images/age/12-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10858/icon-age-24@2x.jpg', 'images/age/24-months@2x.jpg'],
  ['https://www.earthsbest.com/uploads/generic/icons/_102x102_fit_center-center_none/10860/icon-age-4y@2x.jpg', 'images/age/4-years@2x.jpg'],

  // Hero carousel
  ['https://www.earthsbest.com/uploads/generic/videos/_1018x1018_fit_center-center_none/40363/Screenshot-2026-06-02-130919.jpg', 'images/hero/hero-big-kid-snacks.jpg'],

  // Shop by category - circular photos
  ['https://www.earthsbest.com/uploads/generic/_302x302_crop_center-center_none/35926/1_2025-04-07-162550_khvv.jpg', 'images/category/organic-formula.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_302x248_crop_center-center_none/35930/2.jpg', 'images/category/baby-food.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_302x352_crop_center-center_none/35968/Untitled-design-8.jpg', 'images/category/toddler-snacks.jpg'],

  // Recipe images
  ['https://www.earthsbest.com/uploads/generic/_400x520_crop_center-center_none/veggie-omelette-fingers-toddler-recipe.jpg', 'images/recipes/veggie-omelette-fingers.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_340x420_crop_center-center_none/tropical-broccoli-jungle-sensory-fun-toddler-recipe.jpg', 'images/recipes/tropical-broccoli-jungle.jpg'],

  // Ingredient fruit images (food philosophy / marquee)
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_50x50_crop_center-center_none/16336/earths-best-organic-blueberry.jpg', 'images/ingredients/blueberry.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_50x50_crop_center-center_none/16339/earths-best-organic-broccoli.jpg', 'images/ingredients/broccoli.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_50x50_crop_center-center_none/16458/earths-best-organic-tomato-sliced-top.jpg', 'images/ingredients/tomato.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_55xAUTO_fit_center-center_none/16308/earths-best-organic-apple-red.jpg', 'images/ingredients/apple.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_140xAUTO_fit_center-center_none/16413/earths-best-organic-peach-segment.jpg', 'images/ingredients/peach.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_140xAUTO_fit_center-center_none/16403/earths-best-organic-oats.jpg', 'images/ingredients/oats.jpg'],
  ['https://www.earthsbest.com/uploads/generic/Ingredients/_140xAUTO_fit_center-center_none/16450/earths-best-organic-sweet-potato.jpg', 'images/ingredients/sweet-potato.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_55xAUTO_fit_center-center_none/9208/Fresh-Food-Banana.jpg', 'images/ingredients/banana.jpg'],

  // Product images
  ['https://www.earthsbest.com/uploads/generic/products/_225xAUTO_fit_center-center_none/36568/Untitled-7_Apple-peach-front.jpg', 'images/products/apple-peach-oatmeal.jpg'],
  ['https://www.earthsbest.com/uploads/generic/products/_225xAUTO_fit_center-center_none/36117/Untitled-5-13-Apple-raisin-front.jpg', 'images/products/apple-raisin-oatmeal.jpg'],
  ['https://www.earthsbest.com/uploads/generic/products/_225xAUTO_fit_center-center_none/36137/Untitled-5-21-Apple-sweet-potato-front.jpg', 'images/products/apple-sweet-potato.jpg'],

  // Review photos
  ['https://www.earthsbest.com/uploads/generic/_304x304_crop_center-center_none/review-babypouch.jpg', 'images/reviews/review-babypouch.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_304x304_crop_center-center_none/review-toddlerpouch.jpg', 'images/reviews/review-toddlerpouch.jpg'],
  ['https://www.earthsbest.com/uploads/generic/_304x304_crop_center-center_none/review-babyforumla.jpg', 'images/reviews/review-babyformula.jpg'],

  // Good Food Made Fun / Join CTA illustration
  ['https://www.earthsbest.com/uploads/generic/_286x494_fit_center-center_none/39324/GFMF-asset-removal.jpg', 'images/join/gfmf-asset.jpg'],

  // Parenting tips article thumbnails
  ['https://www.earthsbest.com/uploads/generic/_400x280_crop_center-center_none/34714/Formula-Tips-Banner.jpg', 'images/articles/formula-tips.jpg'],
];

function download([url, destRel]) {
  return new Promise(resolve => {
    const dest = join(PUBLIC, destRel);
    mkdirSync(dirname(dest), { recursive: true });
    if (existsSync(dest)) { process.stdout.write(`  skip ${destRel}\n`); return resolve(); }
    const file = createWriteStream(dest);
    const req = https.get(url, { headers: { 'User-Agent': 'Mozilla/5.0' } }, res => {
      if (res.statusCode === 301 || res.statusCode === 302) {
        file.close();
        return download([res.headers.location, destRel]).then(resolve);
      }
      if (res.statusCode !== 200) {
        file.close();
        process.stdout.write(`  FAIL ${res.statusCode} ${destRel}\n`);
        return resolve();
      }
      res.pipe(file);
      file.on('finish', () => { file.close(); process.stdout.write(`  ok   ${destRel}\n`); resolve(); });
    });
    req.on('error', err => { file.close(); process.stdout.write(`  ERR  ${err.message}\n`); resolve(); });
    req.setTimeout(15000, () => { req.destroy(); process.stdout.write(`  TIMEOUT ${destRel}\n`); resolve(); });
  });
}

async function main() {
  console.log(`Downloading ${ASSETS.length} assets...`);
  for (let i = 0; i < ASSETS.length; i += 4) {
    await Promise.all(ASSETS.slice(i, i + 4).map(a => download(a)));
  }
  console.log('Done.');
}
main().catch(console.error);
