import { CategoryId, ClientDiaryReview, Product } from '../types/bakery';

export const HERO_IMAGE = '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/hero_bakery_table_1796722328635.jpg';
export const STUDIO_LOGO = '/BUTTERCREAM-BAKE-STUDIO/assets/aistudio/bb_7753e727.jpg';

export const CATEGORIES: { id: CategoryId; label: string }[] = [
  { id: 'all', label: 'All' },
  { id: 'bento', label: 'Bento Cakes (Popular)' },
  { id: 'vintage', label: 'Vintage & Heart Cakes' },
  { id: 'wedding', label: 'Wedding Cakes' },
  { id: 'cookies', label: 'Gourmet Cookies' },
  { id: 'floral', label: 'Floral Add-ons' },
];

export const PRODUCTS: Product[] = [
  {
    id: 'pastel-lambeth-bento',
    title: 'Pastel Lambeth Vintage Bento Cake',
    category: 'bento',
    categoryLabel: 'Bento Cakes',
    pricePkr: 2400,
    weightTag: '350g',
    craftNote: 'Vintage Piping',
    description:
      'Petite celebration cake hand-piped with heirloom Lambeth shells, tiny buttercream ribbons, and edible luster pearls in our ivory keepsake box.',
    flavors: ['Belgian Chocolate Fudge', 'Vanilla Bean & Raspberry', 'Lotus Biscoff'],
    actionType: 'add',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_bento_lambeth_1796722329957.jpg',
    visualType: 'photo',
    servings: '2–3 servings',
    prepTime: '24 hrs advance',
  },
  {
    id: 'ivory-pearl-coquette-heart',
    title: 'Ivory Pearl Coquette Heart Cake',
    category: 'vintage',
    categoryLabel: 'Vintage & Heart Cakes',
    pricePkr: 4800,
    weightTag: '1.5 lbs',
    craftNote: 'Ruffled Royal Icing',
    description:
      'Sculpted heart silhouette wrapped in ruffled Swiss meringue borders, blush satin bows, and hand-placed sugar pearls for intimate milestones.',
    flavors: ['Red Velvet Cream Cheese', 'Belgian Dark Chocolate', 'Strawberry Compote'],
    actionType: 'add',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_coquette_heart_1796722329810.jpg',
    visualType: 'photo',
    servings: '6–8 servings',
    prepTime: '48 hrs advance',
  },
  {
    id: 'rosewater-pistachio-celebration',
    title: 'Rosewater & Pistachio Celebration Cake',
    category: 'vintage',
    categoryLabel: 'Signature Cakes',
    pricePkr: 5500,
    weightTag: '2 lbs',
    craftNote: 'Floral Accent',
    description:
      'Fragrant Damascus rosewater sponge layered with whipped mascarpone buttercream, roasted Iranian pistachios, organic rose petals, and fresh garden roses.',
    flavors: ['Rosewater & Pistachio', 'Cardamom Saffron Tres Leches', 'Vanilla & Almond'],
    actionType: 'add',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_rose_pistachio_1796722330886.jpg',
    visualType: 'photo',
    servings: '10–12 servings',
    prepTime: '48 hrs advance',
  },
  {
    id: 'bespoke-three-tier-wedding',
    title: 'Bespoke Three-Tier Floral Wedding Cake',
    category: 'wedding',
    categoryLabel: 'Wedding & Events',
    pricePkr: 28000,
    weightTag: '8–10 lbs',
    craftNote: 'Tiered Masterpiece',
    description:
      'Custom architectural three-tier wedding centerpiece adorned with 24k edible gold leaf touches and cascading blush roses curated by our floral studio.',
    flavors: ['Belgian Hazelnut Praline', 'Madagascar Vanilla & Berry', 'Salted Caramel Espresso'],
    actionType: 'inquire',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_wedding_tiers_1796722329141.jpg',
    visualType: 'photo',
    servings: '45–60 guests',
    prepTime: '7–14 days consultation',
  },
  {
    id: 'belgian-biscoff-cookie-box',
    title: 'Assorted Belgian Chunk & Biscoff Cookie Box',
    category: 'cookies',
    categoryLabel: 'Cookies & Treats',
    pricePkr: 2200,
    weightTag: 'Box of 6',
    craftNote: 'Warm Batch Baked',
    description:
      'Six thick brown-butter bakery cookies featuring Callebaut 70% dark chocolate sea-salt chunks and molten caramelized Lotus Biscoff centers.',
    flavors: ['Half Belgian Chunk / Half Biscoff', 'All Belgian Dark Chunk', 'All Stuffed Biscoff'],
    actionType: 'add',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cookies_belgian_biscoff_1796722331470.jpg',
    visualType: 'photo',
    servings: '6 oversized cookies',
    prepTime: 'Same-day Lahore dispatch',
  },
  {
    id: 'luxury-rose-babys-breath-bouquet',
    title: "Luxury Rose & Baby's Breath Bouquet",
    category: 'floral',
    categoryLabel: 'Floral Boutique',
    pricePkr: 3500,
    weightTag: 'Fresh Floral Pairing',
    craftNote: 'by @floralboutiquebybuttercream',
    description:
      "Hand-tied bouquet of long-stemmed blush garden roses, airy baby's breath clouds, and silver-dollar eucalyptus wrapped in ivory parchment & satin ribbon.",
    flavors: ['Blush Pink Roses & Ivory Wrap', 'Cream & Champagne Roses', 'Deep Berry Rose'],
    actionType: 'add',
    visualType: 'floral-bouquet',
    servings: '12 stems + foliage',
    prepTime: 'Paired with cake delivery',
  },
];

export const CLIENT_DIARIES: ClientDiaryReview[] = [
  {
    id: 'review-1',
    clientName: 'Ayesha & Hamza Tariq',
    eventTitle: 'Nikkah Reception',
    location: 'DHA Phase 6, Lahore',
    date: 'November 2026',
    quote:
      'Our three-tier ivory floral cake stole every photograph at the marquee. The Swiss meringue buttercream was delicate, never overly sweet, and the matching bouquet from Floral Boutique tied the whole stage together.',
    orderedItem: 'Bespoke Three-Tier Floral Wedding Cake',
    rating: 5,
  },
  {
    id: 'review-2',
    clientName: 'Zainab Mansoor',
    eventTitle: '24th Birthday Brunch',
    location: 'Gulberg III, Lahore',
    date: 'October 2026',
    quote:
      'Ordered the Ivory Pearl Coquette Heart Cake with a rush 48-hour slot via WhatsApp. Every single ruffle and pearl looked straight out of a Parisian patisserie, and the Belgian fudge inside stayed rich and moist.',
    orderedItem: 'Ivory Pearl Coquette Heart Cake',
    rating: 5,
  },
  {
    id: 'review-3',
    clientName: 'Dr. Mahnoor Raza',
    eventTitle: 'Bridal Shower High Tea',
    location: 'Model Town, Lahore',
    date: 'September 2026',
    quote:
      'We paired the Rosewater & Pistachio cake with four boxes of their warm Biscoff cookies and fresh rose bouquets. Buttercream Bake Studio has been our family go-to in Lahore since 2016 and never misses.',
    orderedItem: 'Rosewater & Pistachio Celebration Cake',
    rating: 5,
  },
];

export const INSTAGRAM_FEED = [
  {
    id: 'ig-1',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_coquette_heart_1796722329810.jpg',
    handle: '@buttercreambakestudio',
    caption: 'Satin ribbons & royal icing lace for a Gulberg bridal shower.',
  },
  {
    id: 'ig-2',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_bento_lambeth_1796722329957.jpg',
    handle: '@buttercreambakestudio',
    caption: 'Morning bento dispatch — 350g Lambeth piping in blush.',
  },
  {
    id: 'ig-3',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_wedding_tiers_1796722329141.jpg',
    handle: '@floralboutiquebybuttercream',
    caption: 'Three tiers of textured ivory buttercream & garden peonies.',
  },
  {
    id: 'ig-4',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cake_rose_pistachio_1796722330886.jpg',
    handle: '@buttercreambakestudio',
    caption: 'Damascus rosewater sponge finished with Iranian pistachios.',
  },
  {
    id: 'ig-5',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/cookies_belgian_biscoff_1796722331470.jpg',
    handle: '@buttercreambakestudio',
    caption: 'Six-piece Belgian dark chunk & molten Biscoff gift box.',
  },
  {
    id: 'ig-6',
    imageSrc: '/BUTTERCREAM-BAKE-STUDIO/src/assets/images/hero_bakery_table_1796722328635.jpg',
    handle: '@floralboutiquebybuttercream',
    caption: 'Sunday studio tasting table at our Lahore atelier.',
  },
];

export const LAHORE_DELIVERY_AREAS = [
  'DHA Phase 1–8',
  'Gulberg I–III',
  'Model Town',
  'Cantt / Cavalry Ground',
  'Johar Town',
  'Bahria Town',
  'Studio Pickup (Lahore)',
];

export const STUDIO_WHATSAPP_PRIMARY = '923204130264';
export const STUDIO_PHONES = [
  '+92 320 4130264',
  '+92 326 9453047',
  '+92 323 4324243',
];
