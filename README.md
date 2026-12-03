# The Denim Company — Homepage concept

A standalone, responsive front-end proposal. No backend or Shopify installation required.

## Run
1. Extract the ZIP completely.
2. Open the `denim-homepage` folder in VS Code.
3. Open `index.html` in a browser, or use the VS Code Live Server extension.
   Alternatively: `python -m http.server 8000` from the project folder, then open `http://localhost:8000`.
4. Keep internet access enabled for the store's original CDN photography, Google Fonts, Bootstrap 5 and GSAP/ScrollTrigger. Layout and core interactions use local CSS and vanilla JS and continue working without these libraries.

## Source files
- `index.html`: page layout, accessible controls and icons.
- `assets/css/style.css`: complete design system and desktop styles.
- `assets/css/responsive.css`: tablet, mobile, reduced motion breakpoints.
- `assets/js/products.js`: product data, source image URL mapping, hero campaigns and fit guide.
- `assets/js/main.js`: hero controls, mobile menu, desktop mega menu, filters, search, product quick view, size selection, wishlist, cart, newsletter demo and fallback handling.
- `assets/js/animations.js`: GSAP and ScrollTrigger enhancement.
- `assets/images/*.svg`: original offline garment illustrations; clearly labelled placeholders, not product photographs.

## Client preview notes
- Design direction: denim navy, warm ivory, stone beige, editorial typography. The text wordmark is a concept placeholder; replace it with the brand's approved logo.
- Product names and sample prices reference accessible official product pages, but are fixed demo snapshots and not verified for current availability. The favourites edit is curated for this concept, not a claim about sales rankings.
- Image URLs point to the original Shopify store CDN. The development environment could not download or visually verify those files. If a CDN image fails, an offline vector sketch is shown. For a reliable presentation, download approved photography locally and change the image mapping in products.js (or adapt imageSet in main.js to local paths). Confirm image rights and brand approval before public use.
- Fit tabs are style descriptions only; exact garment measurements and size charts require the retailer's data. Wide-leg and straight may refer to the same sample item; relaxed is a collection preview.
- No actual checkout, orders, live inventory, authentication or newsletter service. Cart and wishlist are browser-local. Account, product details, policies, and collection links lead to the original site. The homepage does not collect or transmit personal information.
- The journal uses editorial image cards, not videos; service strip is used instead of invented customer reviews. All copy and brand concept are proposed for client approval.

## Reference pages
https://thedenimcompany.pk/
https://thedenimcompany.pk/pages/baggy-pant-size-chart?view=linen
https://thedenimcompany.pk/products/basic-baggy-mid-blue-wash
https://thedenimcompany.pk/products/denim-hooded-jacket-smoky-blue
https://thedenimcompany.pk/products/light-blue-denim-shirt-faded-light-blue
https://thedenimcompany.pk/products/straight-fit-wide-legs-jeans-mid-blue-wash
https://thedenimcompany.pk/products/oversized-denim-laptop-bag-black
