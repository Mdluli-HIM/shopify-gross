Export the exact transparent product images from Figma into this directory.

Required naming format:

sweet-oranges.png
pink-lady-apples.png
jam-tomatoes.png
green-lettuce.png
ripe-bananas.png
broccoli-heads.png
avocados.png

full-cream-milk.png
free-range-eggs.png
cheddar-cheese.png
greek-yoghurt.png
butter.png
amasi.png

white-bread.png
wholewheat-rolls.png
croissants.png
sourdough.png
baguette.png
rusks.png

chicken-breast.png
beef-mince.png
pork-chops.png
lamb-loin.png
boerewors.png
chicken-wings.png

Recommended export:
- PNG
- Transparent background
- Square canvas
- Product centred
- At least 800 × 800 px
- Export at 2x from Figma

After exporting the images, update each product's image property in:

src/features/home/data/home-data.ts

Example:

image: "/images/products/sweet-oranges.png"
