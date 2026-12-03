/* Catalog snapshot for the proposal. Prices and availability are not live. */
const CDN = 'https://thedenimcompany.pk/cdn/shop/files/';

const IMAGES = {
  hero: ['magnific_image-1-referance-hai-is-_cpXoisC0eP_jpg.jpg?v=1788538558&width=1800', 'campaign'],
  denim: ['denim_1x1_jpg.jpg?v=1788463986&width=3200', 'campaign'],
  linen: ['linen_1x1_jpg.jpg?v=1788463985&width=3200', 'linen'],
  essentials: ['knitwear_category_oversized_tshirt.png?v=1788467035&width=3200', 'tee'],
  best: ['best_seller.png?v=1789284487&width=1800', 'campaign'],
  baggy: ['5_87fb3179-8b02-49f2-b8c6-9f4f63f7dd68.jpg?v=1742229040&width=1400', 'jeans'],
  baggyAlt: ['ddc32280-e849-4d43-8e25-d624f8cf7b0c.jpg?v=1758622005&width=1000', 'jeans'],
  jacket: ['5_3f4de4d6-67ea-4ff7-b076-5f2c08bf679e.jpg?v=1742235638&width=1400', 'jacket'],
  jacketAlt: ['6_e39940e2-fe77-404d-9076-b1f2b32aa250.jpg?v=1742235638&width=1000', 'jacket'],
  straight: ['4_e62a2aaf-2863-4bb2-ad2b-b9e1dacbe098.jpg?crop=center&height=919&v=1742215345&width=636', 'straight'],
  straightAlt: ['6_c13411c9-86cb-4019-a449-bd566480caa3.jpg?crop=center&height=919&v=1749810034&width=636', 'straight'],
  shirt: ['8_124a65db-ad12-4327-8e10-5680708141e1.jpg?v=1742234350&width=1400', 'shirt'],
  bag: ['2_822a1f36-4a34-40d4-9896-ab9e96d6cd49.jpg?v=1765534674&width=1400', 'bag'],
  linenShirt: ['linen_shirt_1.png?v=1787663600&width=3200', 'linen'],
  linenPants: ['bda48430-b746-47b8-8dac-cf0e2d40c68f.png?v=1787665130&width=3200', 'linenpants'],
  fitBaggy: ['ddc32280-e849-4d43-8e25-d624f8cf7b0c.jpg?v=1758622005&width=1000', 'jeans'],
  fitStraight: ['4_e62a2aaf-2863-4bb2-ad2b-b9e1dacbe098.jpg?crop=center&height=919&v=1742215345&width=636', 'straight'],
  fitWide: ['6_c13411c9-86cb-4019-a449-bd566480caa3.jpg?crop=center&height=919&v=1749810034&width=636', 'straight'],
  fitRelaxed: ['5_87fb3179-8b02-49f2-b8c6-9f4f63f7dd68.jpg?v=1742229040&width=1400', 'jeans']
};

const PRODUCTS = [
  {
    id: 'baggy',
    name: 'Basic Baggy Jeans',
    color: 'Mid Blue Wash',
    swatch: '#597b98',
    price: 5950,
    old: 7000,
    category: 'Denim',
    type: 'Jeans',
    badge: 'NEW / SALE',
    image: 'baggy',
    alt: 'baggyAlt',
    sizes: ['28', '30', '32', '34', '36', '38'],
    slug: 'basic-baggy-mid-blue-wash',
    description: 'Classic five-pocket cotton denim with a generous baggy silhouette.'
  },
  {
    id: 'jacket',
    name: 'Denim Hooded Jacket',
    color: 'Smoky Blue',
    swatch: '#54616a',
    price: 5340,
    old: 6000,
    category: 'Denim',
    type: 'Jackets',
    badge: 'NEW / SALE',
    image: 'jacket',
    alt: 'jacketAlt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    slug: 'denim-hooded-jacket-smoky-blue',
    description: 'Cotton denim jacket with a hood, flap pockets and a front zip.'
  },
  {
    id: 'shirt',
    name: 'Denim Overshirt',
    color: 'Faded Light Blue',
    swatch: '#a0b6c4',
    price: 2730,
    old: 4200,
    category: 'Denim',
    type: 'Shirts',
    badge: 'SALE',
    image: 'shirt',
    sizes: ['S', 'M', 'L', 'XL', 'XXL'],
    slug: 'light-blue-denim-shirt-faded-light-blue',
    description: 'Relaxed long-sleeve overshirt with front flap pockets and buttoned cuffs.'
  },
  {
    id: 'straight',
    name: 'Straight Wide Leg Jeans',
    color: 'Mid Blue Wash',
    swatch: '#4d718a',
    price: 4950,
    category: 'Denim',
    type: 'Jeans',
    badge: 'THE EDIT',
    image: 'straight',
    alt: 'straightAlt',
    sizes: ['28', '30', '32', '34', '36', '38'],
    slug: 'straight-fit-wide-legs-jeans-mid-blue-wash',
    description: 'Five-pocket jeans with a straight, wide leg and a washed finish.'
  },
  {
    id: 'bag',
    name: 'Oversized Denim Laptop Bag',
    color: 'Black',
    swatch: '#292e32',
    price: 4900,
    category: 'Accessories',
    type: 'Bags',
    badge: 'NEW',
    image: 'bag',
    sizes: ['One size'],
    slug: 'oversized-denim-laptop-bag-black',
    description: 'A denim laptop bag with a zipped main compartment and internal device pocket.'
  }
];

const FITS = [
  {
    title: 'Baggy',
    desc: 'A generous shape with room through the leg. Easy movement and a relaxed streetwear feel.',
    image: 'fitBaggy',
    marker: 88,
    product: 'baggy'
  },
  {
    title: 'Straight',
    desc: 'A balanced line from hip to hem. A versatile silhouette for everyday outfits.',
    image: 'fitStraight',
    marker: 51,
    product: 'straight'
  },
  {
    title: 'Wide leg',
    desc: 'More width through the lower leg, with a clean and expressive silhouette.',
    image: 'fitWide',
    marker: 76,
    product: 'straight'
  },
  {
    title: 'Relaxed',
    desc: 'Extra ease for a less restrictive look. Explore the denim collection for your preferred fit.',
    image: 'fitRelaxed',
    marker: 68,
    product: 'baggy'
  }
];

const CAMPAIGNS = [
  {
    kicker: 'THE NEW DENIM ERA',
    label: 'THE EVERYDAY / REIMAGINED',
    title: 'Made to<br>be <em>different.</em>',
    description: 'Modern silhouettes. Authentic textures. A wardrobe that moves with you, wherever life takes you.',
    image: 'hero',
    caption: '01 — DENIM / IN MOTION',
    cta: 'Explore the collection',
    href: '#new-in',
    focus: '50% 18%',
    mobileFocus: '50% 15%'
  },
  {
    kicker: 'THE LINEN EDIT',
    label: 'THE ART / OF EASE',
    title: 'Less is<br><em>more.</em>',
    description: 'Lighter layers and relaxed shapes for days that move at your own pace.',
    image: 'linen',
    caption: '02 — LINEN / THE LIGHT EDIT',
    cta: 'Explore linen',
    href: '#linen',
    focus: '50% 22%',
    mobileFocus: '50% 18%'
  },
  {
    kicker: 'THE ESSENTIALS EDIT',
    label: 'THE DAILY / UNIFORM',
    title: 'Everyday.<br><em>Elevated.</em>',
    description: 'Thoughtful essentials that bring simplicity to the way you get dressed.',
    image: 'essentials',
    caption: '03 — ESSENTIALS / IN FOCUS',
    cta: 'Explore essentials',
    href: '#essentials',
    focus: '58% 16%',
    mobileFocus: '57% 12%'
  }
];