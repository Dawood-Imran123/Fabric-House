/* Fabric House: use the existing studio photograph for the Baggy fit.
   Loaded after products.js and before main.js. No catalog or cart changes. */
(() => {
    'use strict';

    if (typeof FITS === 'undefined' || !Array.isArray(FITS) ||
        typeof IMAGES === 'undefined' || !IMAGES.baggy) return;

    const baggyFit = FITS.find(item => item.title === 'Baggy');
    if (baggyFit) baggyFit.image = 'baggy';
})();
