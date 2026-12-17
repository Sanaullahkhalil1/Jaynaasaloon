import { ServiceItem, SingleServiceRate, GalleryItem, Testimonial, TeamMember } from '../types';
import luxurySalonStudioImg from '../assets/images/luxury_salon_studio_1788246154073.jpg';
import luxuryBridalSuiteImg from '../assets/images/luxury_bridal_suite_1797333613949.jpg';
import salonStudioStationsImg from '../assets/images/salon_studio_interior_1788173696252.jpg';
import keratinSmoothingSilkImg from '../assets/images/keratin_smoothing_silk_1797333611829.jpg';
import baratValimaBridalImg from '../assets/images/barat_valima_bridal_1788248496106.jpg';
import koreanHydraFacialImg from '../assets/images/korean_hydra_facial_1788248517898.jpg';
import ricaWaxManiPediImg from '../assets/images/rica_wax_mani_pedi_1788248534513.jpg';
import waxingStudioHeroImg from '../assets/images/waxing_studio_hero_1797333610389.jpg';
import fullBodyWaxRicaImg from '../assets/images/full_body_wax_rica_1797333611068.jpg';
import partyMakeupHairdoImg from '../assets/images/party_makeup_hairdo_1788249991822.jpg';
import diamondRoyalBridalImg from '../assets/images/diamond_royal_bridal_1788250013214.jpg';
import haircutProteinBlowdryImg from '../assets/images/precision_haircut_styling_salon_1788351146255.jpg';
import silverBridalWhiteningFacialImg from '../assets/images/silver_bridal_whitening_facial_1788261437003.jpg';
import goldBridalRiceFacialImg from '../assets/images/gold_bridal_rice_facial_1788261462368.jpg';
import bridalMakeupGoldPearlImg from '../assets/images/bridal_makeup_gold_pearl_1788262874909.jpg';
import eventMehndiImg from '../assets/images/event_mehndi_vibrant_1788255494941.jpg';
import eventNikkahSoftImg from '../assets/images/event_nikkah_soft_1788255466983.jpg';
import eventBaratSuiteImg from '../assets/images/event_barat_suite_1788255419360.jpg';
import eventValimaGlamImg from '../assets/images/event_valima_glam_1788255444991.jpg';
import eventCelebGlamImg from '../assets/images/model_glamour_purple_velvet_1788349476419.jpg';
import eventPartyLuxuryImg from '../assets/images/event_party_luxury_1788255520328.jpg';
import balayageHighlightsHairImg from '../assets/images/balayage_highlights_hair_model_1788350482973.jpg';
import hairBlowdrySalonStylingImg from '../assets/images/hair_blowdry_salon_styling_1788350680931.jpg';
import baseColorBrunetteCurlsImg from '../assets/images/base_color_brunette_curls_1788350897488.jpg';
import hairBotoxNanoplastiaImg from '../assets/images/hair_botox_nanoplastia_before_after_1788607809873.jpg';
import dryHairTreatmentImg from '../assets/images/dry_hair_treatment_before_after_1788609919693.jpg';
import rootTouchupBeforeAfterImg from '../assets/images/root_touchup_before_after_1788619771777.jpg';
import rubyRedCherryHairImg from '../assets/images/ruby_red_cherry_black_hair_1788621702818.jpg';
import teaTreePurifyingFacialImg from '../assets/images/tea_tree_purifying_facial_1788622348377.jpg';
import glutaRadiantGoldGlowImg from '../assets/images/gluta_radiant_gold_glow_1788870470604.jpg';
import riceRadianceFacialSpaImg from '../assets/images/rice_radiance_facial_spa_1788623193713.jpg';
import koreanGlassSkinFaceClearImg from '../assets/images/korean_glass_skin_face_clear_1788623754500.jpg';
import whiteningHeadToToeSpaImg from '../assets/images/whitening_head_to_toe_spa_1788870714924.jpg';
import smoothUnderarmWaxSpaImg from '../assets/images/smooth_underarm_wax_spa_1788872425172.jpg';
import specialHydraGlowComboSpaImg from '../assets/images/special_hydra_glow_combo_spa_1788872913564.jpg';
import pinkWaxingFullBodyImg from '../assets/images/pink_waxing_full_body_1788873057155.jpg';
import glutaGlowAltImg from '../assets/images/gluta_brightening_facial_glow_1788622946838.jpg';
import sageGreenBridalImg from '../assets/images/sage_green_bridal_1788171442840.jpg';

export const DEFAULT_WHATSAPP_BOOKING_MSG =
  'Assalamualaikum, I want to book an appointment at Jaynaan Beauty Saloon.';

export const SALON_INFO = {
  name: 'Jaynaan Beauty Saloon',
  subTitle: 'Beauty Saloon & Makeup Studio',
  slogan: 'Beauty is Our Passion',
  phone: '03092187036',
  phoneDisplay: '0309 2187036',
  altPhone1: '0309-0001092',
  altPhone1Tel: '03090001092',
  altPhone2: '0309-0001944',
  altPhone2Tel: '03090001944',
  email: 'info@jaynaanbeautysaloon.com',
  whatsappNumber: '923092187036',
  whatsappDefaultUrl: `https://wa.me/923092187036?text=${encodeURIComponent(DEFAULT_WHATSAPP_BOOKING_MSG)}`,
  address: 'Iqra Chowk, Near Men’s Duplex, Chinar Road, University Rd, University Town, Peshawar, 25120, Pakistan',
  area: 'University Town, Peshawar',
  city: 'Peshawar, Pakistan',
  instagramUrl: 'https://www.instagram.com/jaynaanbeautysaloonnmakeup/',
  instagramHandle: '@jaynaanbeautysaloonnmakeup',
  facebookUrl: 'https://www.facebook.com/jaynaanbeautysaloon/',
  googleMapsUrl: 'https://maps.app.goo.gl/iFcSVec5sAvQbasE6',
  embedMapUrl:
    'https://maps.google.com/maps?q=Jaynaan+Beauty+Saloon+Iqra+Chowk+Chinar+Road+University+Town+Peshawar&t=&z=16&ie=UTF8&iwloc=B&output=embed',
  hours: [
    { day: 'Monday', time: '11:00 AM – 8:00 PM' },
    { day: 'Tuesday', time: '11:00 AM – 8:00 PM' },
    { day: 'Wednesday', time: '11:00 AM – 8:00 PM' },
    { day: 'Thursday', time: '11:00 AM – 8:00 PM' },
    { day: 'Friday', time: '11:00 AM – 8:00 PM' },
    { day: 'Saturday', time: '11:00 AM – 8:00 PM' },
    { day: 'Sunday', time: '11:00 AM – 8:00 PM' },
  ],
  features: [
    {
      title: 'Quality Products',
      description: 'We use trusted, dermatologically tested beauty and hair care formulas chosen for reliable, radiant results.',
      icon: 'Sparkles',
    },
    {
      title: 'Experienced Artists',
      description: 'Our makeup artists and hair stylists tailor every look to your skin tone, outfit, and personal style.',
      icon: 'UserCheck',
    },
    {
      title: 'Hygienic & Safe',
      description: 'Sanitized tools, single-use disposables, and clean private rooms ensuring your comfort and peace of mind.',
      icon: 'ShieldCheck',
    },
    {
      title: 'Bridal Glow Promise',
      description: 'Thoughtfully crafted bridal packages designed to make you look luminous, camera-ready, and confident.',
      icon: 'Crown',
    },
  ],
};

// Single Source of Truth Price Catalog (used across Services, Deals, Builder, Quiz, and Booking forms)
export const UNIFIED_PRICES = {
  // Hair Deals
  keratin: { shoulder: 4999, mid: 6499, waist: 7999 },
  balayage: { shoulder: 4499, mid: 5499, waist: 6499 },
  blowdry: { shoulder: 1499, mid: 1999, waist: 2499 },
  baseColor: { shoulder: 2999, mid: 3999, waist: 4999 },
  haircutProteinBlowdry: 1499,
  hairBotoxNanoplastia: { shoulder: 7999, mid: 8999, waist: 9999 },
  antiHairFall: 1999,
  rootTouchUp: 1999,
  funkyHairChunks: 1999,

  // Makeup & Bridal Deals
  partySixPlusOne: 15999, // 7 party makeups total (6 + 1 free)
  bridalOrValimaSignature: 14999, // Royal Barat or Valima signature makeup
  engagementMehndiNikkah: 9999, // Engagement, Mehndi, or Nikkah makeup
  bridalWithGoldService: 19999,
  twoDayBridalMehndiDuo: 21999,
  ultimateGoldenBridalSuite: 24999,
  modelGlamourMakeup: 3499,
  specialPartyPromoOnePlusOne: 2999, // 2 party makeups (1 + 1 free)
  singlePartySignature: 2999, // Single party makeover standalone
  guestPartyBundleRate: 2500, // Discounted rate per extra family guest when added to a bridal/party booking

  // Pre-Bridal Packages
  preBridalSilver: 3499,
  preBridalGold: 4999,
  preBridalPlatinum: 7499,
  preBridalDiamond: 9499,

  // Facial & Skin Care Deals
  teaTreeFacial: 1599,
  glutathioneFacial: 1999,
  riceRadianceFacial: 1799,
  koreanGlassFacial: 2299,
  whiteningHeadToToe: 1999,
  hydraFacialMachine: 1999,
  whiteningManiPedi: 1499,
  allInOnePremiumGlow: 4999,

  // Waxing Deals
  fullBodyRicaWax: 4000,
  fullBodySugarWax: 2500,
  halfArmsLegsWax: 799,
  halfArmsLegsUnderarmsWax: 1099,
  specialHydraGlowWaxCombo: 3999,
  fullArmsFullLegsWax: 1499,
} as const;

// Luxury Curated Photography
export const LUXURY_IMAGES = {
  heroBridal: baratValimaBridalImg,
  salonInterior: luxurySalonStudioImg,
  stylingStations: salonStudioStationsImg,
  bridalSuiteRoom: luxuryBridalSuiteImg,
  bridalGlamour: baratValimaBridalImg,
  hairStyling: keratinSmoothingSilkImg,
  facialSpa: koreanHydraFacialImg,
  waxingSkin: waxingStudioHeroImg,
  maniPedi: ricaWaxManiPediImg,
  bridalJewels: sageGreenBridalImg,
  hairColor: balayageHighlightsHairImg,
  bridalPortrait: eventBaratSuiteImg,
  valimaPortrait: eventValimaGlamImg,
  nikkahPortrait: eventNikkahSoftImg,
};

// Exact Hair Deals (01 to 09)
export const HAIR_SERVICES: ServiceItem[] = [
  {
    id: 'hair-deal-01',
    category: 'hair',
    dealCode: 'HAIR DEAL 01',
    title: 'Keratin / Rebonding / Extenso',
    tieredPrice: UNIFIED_PRICES.keratin,
    inclusions: ['Keratin Infusion OR Japanese Rebonding OR L’Oreal Extenso', 'Deep hair fiber smoothing', 'Silk shine sealing'],
    description: 'Transform frizzy, unmanageable curls into sleek, smooth, glossy hair with a lasting saloon finish.',
    image: keratinSmoothingSilkImg,
    imagePosition: 'object-center',
    popular: true,
    durationHours: 3,
  },
  {
    id: 'hair-deal-02',
    category: 'hair',
    dealCode: 'HAIR DEAL 02',
    title: 'Highlights / Lowlights / Balayage / Fashion Dye',
    tieredPrice: UNIFIED_PRICES.balayage,
    inclusions: ['Custom Sectioning & Foiling', 'Color Toner & Gloss Treatment', 'Post-color deep nourishing conditioning'],
    description: 'Dimensional color crafted by color specialists for rich sun-kissed contrast, ash tones, or vibrant shades.',
    image: balayageHighlightsHairImg,
    imagePosition: 'object-face-top',
    popular: true,
    durationHours: 3,
  },
  {
    id: 'hair-deal-03',
    category: 'hair',
    dealCode: 'HAIR DEAL 03',
    title: 'Hair Blow Dry & Styling',
    tieredPrice: UNIFIED_PRICES.blowdry,
    inclusions: ['Hydrating hair wash', 'Volume round-brush blow dry', 'Setting serum finish'],
    description: 'Voluminous, bouncy blow dry crafted for parties, events, or effortless everyday elegance.',
    image: hairBlowdrySalonStylingImg,
    durationHours: 1,
  },
  {
    id: 'hair-deal-04',
    category: 'hair',
    dealCode: 'HAIR DEAL 04',
    title: 'Base Color / Natural Dye Shades (01-05)',
    tieredPrice: UNIFIED_PRICES.baseColor,
    inclusions: ['Complete base shade application (Shades 01 to 05)', 'Grey hair coverage', 'Nourishing shine wash'],
    description: 'Rich, natural monochromatic hair coloring providing even grey coverage and radiant sheen.',
    image: baseColorBrunetteCurlsImg,
    imagePosition: 'object-face-top',
    durationHours: 1.5,
  },
  {
    id: 'hair-deal-05',
    category: 'hair',
    dealCode: 'HAIR DEAL 05',
    title: 'Haircut + Protein Treatment + Blow Dry',
    price: UNIFIED_PRICES.haircutProteinBlowdry,
    highlightBadge: 'Rs. 1,499 ONLY',
    inclusions: ['Precision hair design & trimming', 'Deep protein restorative hair mask', 'Voluminous saloon blow dry'],
    description: 'Our sought-after hair revamp deal: smooth dry ends, nourish strands, and enjoy a fresh styled look.',
    image: haircutProteinBlowdryImg,
    popular: true,
    durationHours: 1,
  },
  {
    id: 'hair-deal-06',
    category: 'hair',
    dealCode: 'HAIR DEAL 06',
    title: 'Hair Botox / Nano Plastia Treatment',
    tieredPrice: UNIFIED_PRICES.hairBotoxNanoplastia,
    inclusions: ['Nanoplastia amino acid formula', 'Intense cortex repair & smoothing', 'Formaldehyde-safe sleek finish'],
    description: 'Restorative hair rejuvenation that improves elasticity, softens dryness, and creates mirror-like shine.',
    image: hairBotoxNanoplastiaImg,
    durationHours: 3,
  },
  {
    id: 'hair-deal-07',
    category: 'hair',
    dealCode: 'HAIR DEAL 07',
    title: 'Anti Hair Fall / Dry Hair Treatment',
    price: UNIFIED_PRICES.antiHairFall,
    highlightBadge: 'Per Sitting',
    inclusions: ['Scalp stimulation massage', 'Targeted anti-fall active serum', 'Root nourishment therapy'],
    description: 'Targeted saloon treatment aimed at reducing breakage, nourishing dry follicles, and soothing dry scalps.',
    image: dryHairTreatmentImg,
    durationHours: 1,
  },
  {
    id: 'hair-deal-08',
    category: 'hair',
    dealCode: 'HAIR DEAL 08',
    title: 'Root Touch Up (1 to 2 inches)',
    price: UNIFIED_PRICES.rootTouchUp,
    highlightBadge: 'Black / Brown Shades',
    inclusions: ['Roots regrowth coverage (1-2 inches)', 'Seamless shade blend', 'Color lock shampoo & condition'],
    description: 'Quick, exact root touch-up for black and brown tones to maintain a seamless, polished look between color sessions.',
    image: rootTouchupBeforeAfterImg,
    durationHours: 1,
  },
  {
    id: 'hair-deal-09',
    category: 'hair',
    dealCode: 'HAIR DEAL 09',
    title: 'Hair Funky Chunks & Vibrant Streaks',
    price: UNIFIED_PRICES.funkyHairChunks,
    priceLabel: 'Starting from:',
    highlightBadge: 'Per Chunk Placement',
    inclusions: ['Lightening / Decoloring session', 'Vibrant fashion pigment', 'Custom streak & chunk placement'],
    description: 'Expressive color slices in pastel pink, ruby, copper, or emerald hues tailored to your look.',
    image: rubyRedCherryHairImg,
    imagePosition: 'object-face-top',
    durationHours: 2,
  },
];

// Exact Makeup Deals & Bridal Packages (01 to 08)
export const MAKEUP_SERVICES: ServiceItem[] = [
  {
    id: 'makeup-deal-01',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 01',
    title: 'Party Makeup Package for 6 + 1 Free with Hair Do',
    price: UNIFIED_PRICES.partySixPlusOne,
    freeGift: 'Includes 7 Total Party Makeups (Rs. 2,285/person)',
    highlightBadge: 'Group Deal (6 + 1 Free)',
    inclusions: ['6 Complete Party Makeups', '6 Elegant Hair Dos / Styling', 'FREE 1 Extra Party Makeup (Total 7)'],
    description: 'Our signature group deal for wedding guests, bridesmaids, sisters, and family celebrations — 7 full party makeovers with hair styling.',
    image: partyMakeupHairdoImg,
    popular: true,
    durationHours: 3.5,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-02',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 02',
    title: 'Bridal OR Valima Signature Makeup',
    price: UNIFIED_PRICES.bridalOrValimaSignature,
    freeGift: 'FREE: 01 Party Makeup Included',
    inclusions: ['HD Bridal or Valima Makeup with 3D Contouring', 'Intricate Hair Styling / Dupatta Setting', 'Jewelry Setting', 'FREE 1 Party Makeup for sister or friend'],
    description: 'Flawless HD Barat or Valima bridal look customized for lasting photography elegance and timeless grace.',
    image: baratValimaBridalImg,
    imagePosition: 'object-face-top',
    popular: true,
    durationHours: 3.5,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-03',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 03',
    title: 'Engagement / Mehndi / Nikkah Makeup',
    price: UNIFIED_PRICES.engagementMehndiNikkah,
    freeGift: 'FREE: 01 Party Makeup Included',
    inclusions: ['Choice of Engagement, Mehndi OR Nikkah Makeup', 'Custom Hair Styling & Floral Placement', 'Dupatta & Mathapatti Setting', 'FREE 1 Party Makeup'],
    description: 'Radiant festive makeup with luminous skin, soft defined eyes, and bespoke styling for pre-wedding functions.',
    image: eventNikkahSoftImg,
    imagePosition: 'object-face-top',
    durationHours: 3,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-04',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 04',
    title: 'Bridal Makeup with Gold Bridal Service',
    price: UNIFIED_PRICES.bridalWithGoldService,
    inclusions: ['Full Signature Bridal Makeup', 'Gold Pre-Bridal Skin & Grooming Services', 'Hair Styling, Extensions & Jewelry Fix', 'Lashes & Nails'],
    description: 'Comprehensive bridal transformation uniting pre-event skin preparation with royal wedding day makeup.',
    image: bridalMakeupGoldPearlImg,
    imagePosition: 'object-face-top',
    durationHours: 4,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-05',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 05',
    title: 'Two-Day Royal Bridal & Mehndi Duo',
    price: UNIFIED_PRICES.twoDayBridalMehndiDuo,
    freeGift: 'FREE: 01 Party Makeup Included',
    inclusions: ['Bridal Makeup with Hair Styling (Day 1)', 'Mehndi Makeup with Hair Styling (Day 2)', 'Dupatta & Jewelry Setting on both days', 'FREE 1 Party Makeup'],
    description: 'Complete two-event bridal package covering both your vibrant Mehndi night and the main Barat ceremony.',
    image: eventMehndiImg,
    imagePosition: 'object-face-top',
    popular: true,
    durationHours: 3.5,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-06',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 06',
    title: 'The Ultimate Golden Bridal Suite',
    price: UNIFIED_PRICES.ultimateGoldenBridalSuite,
    freeGift: 'FREE: 01 Party Makeup Included',
    inclusions: ['Signature Bridal Makeup with Hair Styling', 'Hair Extensions & Acrylic Nails', '3D Mink Eye Lashes', 'Complete Golden Pre-Bridal Services', 'FREE 1 Party Makeup'],
    description: 'Our most comprehensive head-to-toe bridal suite with acrylic nail artistry, hair extensions, golden skin prep, and signature makeup.',
    image: eventBaratSuiteImg,
    imagePosition: 'object-face-top',
    popular: true,
    durationHours: 4,
    isLongBridal: true,
  },
  {
    id: 'makeup-deal-07',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 07',
    title: 'Model / Glamour Makeup (Single)',
    price: UNIFIED_PRICES.modelGlamourMakeup,
    highlightBadge: 'Per Person',
    inclusions: ['Dewy / Matte Studio Makeup', 'Contouring & Highlighting', 'Express Hair Setting'],
    description: 'High-definition glamour makeup for one guest — ideal for photo shoots, dinners, convocations, and galas.',
    image: eventCelebGlamImg,
    imagePosition: 'object-face-top',
    durationHours: 1.5,
  },
  {
    id: 'makeup-deal-08',
    category: 'makeup',
    dealCode: 'MAKEUP DEAL 08',
    title: 'Special Party Makeup Promotion (1 + 1 Free)',
    price: UNIFIED_PRICES.specialPartyPromoOnePlusOne,
    freeGift: 'For 2 Guests Total (1 + 1 FREE)',
    highlightBadge: '2 Makeups Total',
    inclusions: ['Evening Glamour Makeup for Guest 1', 'Base & Eye Artistry', 'FREE 2nd Party Makeup for companion'],
    description: 'Two party makeovers for Rs. 2,999 total (Rs. 1,500 per person) — ideal for sisters, friends, or mother-daughter duos.',
    image: eventPartyLuxuryImg,
    imagePosition: 'object-face-top',
    durationHours: 2,
  },
];

// Dedicated Pre-Bridal Packages (Silver to Diamond)
export const BRIDAL_PACKAGES: ServiceItem[] = [
  {
    id: 'bridal-pkg-silver',
    category: 'bridal',
    title: 'Silver Pre-Bridal Prep Package',
    price: UNIFIED_PRICES.preBridalSilver,
    highlightBadge: 'Essential Glow',
    inclusions: [
      'Whitening Facial',
      'Face Bleach + Cleansing + Face Polish',
      'Scrub + Massage + Mask + Serum',
      'Half Arms Wax + Half Legs Wax',
      'Manicure & Pedicure Spa (Massage + Scrub + Mask)',
      'Eyebrows Threading + Upper Lips',
    ],
    description: 'Essential pre-bridal skin and body care package designed to cleanse, exfoliate, and prep your skin for wedding radiance.',
    image: silverBridalWhiteningFacialImg,
    durationHours: 2.5,
  },
  {
    id: 'bridal-pkg-gold',
    category: 'bridal',
    title: 'Gold Pre-Bridal Glow Package',
    price: UNIFIED_PRICES.preBridalGold,
    highlightBadge: 'Most Popular',
    popular: true,
    inclusions: [
      'Rice Facial with Rice Serum',
      'Face Bleach + Cleansing + Face Polish',
      'Scrub + Massage + Mask',
      'Full Arms & Legs Wax',
      'Complete Whitening Manicure & Pedicure',
      'Hair Cut + Protein Hair Treatment',
      'Eyebrows Threading + Upper Lips',
    ],
    description: 'Signature pre-bridal preparation including brightening Rice Facial, full arms & legs wax, mani-pedi, and protein hair therapy.',
    image: goldBridalRiceFacialImg,
    durationHours: 3,
    isLongBridal: true,
  },
  {
    id: 'bridal-pkg-platinum',
    category: 'bridal',
    title: 'Platinum Luxury Pre-Bridal Package',
    price: UNIFIED_PRICES.preBridalPlatinum,
    highlightBadge: 'Deep Rejuvenation',
    inclusions: [
      'Hydra Facial Machine Therapy',
      'Gold Bleach + Face Wax',
      'Full Body Waxing + Full Body Polish',
      'Complete Whitening Manicure & Pedicure',
      'Hair Cut + Protein Treatment',
      'Eyebrows Threading + Upper Lips',
    ],
    description: 'Comprehensive pre-bridal luxury featuring Hydra Facial extraction, full body wax, full body glow polish, and spa therapy.',
    image: koreanHydraFacialImg,
    durationHours: 3.5,
    isLongBridal: true,
  },
  {
    id: 'bridal-pkg-diamond',
    category: 'bridal',
    title: 'Diamond Royal Pre-Bridal Package',
    price: UNIFIED_PRICES.preBridalDiamond,
    highlightBadge: 'Ultimate Pre-Bridal',
    popular: true,
    inclusions: [
      'Korean Glass Facial with Glass Serum',
      'Face Bleach + Cleansing + Face Polish + Scrub + Massage + Mask',
      'Face Wax + Full Body Waxing + Full Body Polish',
      'Complete Gold Manicure & Pedicure Spa',
      'Hair Cut + Protein Treatment',
      'Eyebrows Threading + Upper Lips',
    ],
    description: 'Complete head-to-toe pre-wedding pampering: Korean Glass Skin facial, full body waxing & polish, gold mani-pedi, and hair care (no wedding day makeup included).',
    image: diamondRoyalBridalImg,
    imagePosition: 'object-face-top',
    durationHours: 4,
    isLongBridal: true,
  },
];

// Exact Facial & Skin Care Deals (Sequentially numbered DEAL 01 to DEAL 08)
export const FACIAL_SERVICES: ServiceItem[] = [
  {
    id: 'facial-deal-01',
    category: 'facial',
    dealCode: 'FACIAL DEAL 01',
    title: 'Tea Tree Purifying Facial',
    price: UNIFIED_PRICES.teaTreeFacial,
    inclusions: ['Bleach', 'Polisher', 'Scrubbing', 'Cleanser', 'Triple Action', 'Massage', 'Mud Mask'],
    description: 'Soothing botanical tea tree treatment that helps balance oily skin, unclog pores, and calm breakouts.',
    image: teaTreePurifyingFacialImg,
    imagePosition: 'object-center',
    durationHours: 1,
  },
  {
    id: 'facial-deal-02',
    category: 'facial',
    dealCode: 'FACIAL DEAL 02',
    title: 'Glutathione Brightening Facial',
    price: UNIFIED_PRICES.glutathioneFacial,
    inclusions: ['Gluta Bleach', 'Polisher', 'Scrubbing', 'Cleanser', 'Triple Action', 'Massage', 'Peel Off Mask'],
    description: 'Antioxidant glutathione facial engineered to refresh dull skin, soften uneven tone, and restore luminous radiance.',
    image: glutaRadiantGoldGlowImg,
    imagePosition: 'object-face-full',
    popular: true,
    durationHours: 1,
  },
  {
    id: 'facial-deal-03',
    category: 'facial',
    dealCode: 'FACIAL DEAL 03',
    title: 'Rice Radiance Facial',
    price: UNIFIED_PRICES.riceRadianceFacial,
    inclusions: ['Rice Bleach', 'Polisher', 'Scrubbing', 'Cleanser', 'Triple Action', 'Massage', 'Mud Mask'],
    description: 'Inspired by Asian skincare traditions: rice water peptides that refine texture, brighten dullness, and smooth skin.',
    image: riceRadianceFacialSpaImg,
    imagePosition: 'object-center',
    durationHours: 1,
  },
  {
    id: 'facial-deal-04',
    category: 'facial',
    dealCode: 'FACIAL DEAL 04',
    title: 'Korean Glass Skin Facial',
    price: UNIFIED_PRICES.koreanGlassFacial,
    inclusions: ['Glass Bleach', 'Scrubbing', 'Cleanser', 'Triple Action', 'Massage', 'Peel Off Mask'],
    description: 'Achieve a dewy, hydrated, translucent Korean complexion with deep moisture infusion and gentle pore refinement.',
    image: koreanGlassSkinFaceClearImg,
    imagePosition: 'object-face-center',
    popular: true,
    durationHours: 1,
  },
  {
    id: 'facial-deal-05',
    category: 'facial',
    dealCode: 'FACIAL DEAL 05',
    title: 'Complete Whitening Head-to-Toe Package',
    price: UNIFIED_PRICES.whiteningHeadToToe,
    inclusions: ['Deep Brightening Facial', 'Whitening Manicure', 'Whitening Pedicure', 'Whitening Bleach', 'Polisher + Cleanser + Massage', 'LED Light Therapy Mask'],
    description: 'Comprehensive brightening combo covering facial therapy with LED photon mask plus whitening mani-pedi treatments.',
    image: whiteningHeadToToeSpaImg,
    imagePosition: 'object-face-center',
    popular: true,
    durationHours: 2,
  },
  {
    id: 'facial-deal-06',
    category: 'facial',
    dealCode: 'FACIAL DEAL 06',
    title: 'Hydra Facial Machine Therapy',
    price: UNIFIED_PRICES.hydraFacialMachine,
    inclusions: ['Hydro-dermabrasion suction', 'Blackhead / whitehead vacuum extraction', 'Hydrating serum infusion', 'Cold hammer pore tightener'],
    description: 'Non-invasive hydro-dermabrasion technology that gently clears impurities while bathing skin in hydrating serums.',
    image: koreanHydraFacialImg,
    durationHours: 1,
  },
  {
    id: 'facial-deal-07',
    category: 'facial',
    dealCode: 'FACIAL DEAL 07',
    title: 'Whitening Mani & Pedi Spa',
    price: UNIFIED_PRICES.whiteningManiPedi,
    inclusions: ['Whitening Manicure', 'Whitening Pedicure', 'Sanitized Tools & Cuticle Care', 'Exfoliating Scrub & Hand/Foot Massage'],
    description: 'Pampering manicure and pedicure spa with skin-softening soak, scrub, brightening mask, and neat nail shaping.',
    image: ricaWaxManiPediImg,
    durationHours: 1,
  },
  {
    id: 'facial-deal-08',
    category: 'facial',
    dealCode: 'FACIAL DEAL 08',
    title: 'All-in-One Premium Glow Package',
    price: UNIFIED_PRICES.allInOnePremiumGlow,
    inclusions: [
      'Full Arms & Legs Wax',
      'Underarms Wax',
      'Whitening Facial',
      'Manicure & Pedicure',
      'Protein Hair Treatment',
      'Haircut',
    ],
    description: 'Complete monthly beauty tune-up: waxing, facial, mani-pedi, haircut, and protein conditioning in one visit.',
    image: glutaGlowAltImg,
    imagePosition: 'object-face-top',
    popular: true,
    durationHours: 3,
  },
];

// Exact Waxing Deals (Sequentially numbered WAXING DEAL 01 to WAXING DEAL 05)
export const WAXING_SERVICES: ServiceItem[] = [
  {
    id: 'wax-full-body',
    category: 'waxing',
    dealCode: 'WAXING DEAL 01',
    title: 'Full Body Wax (Rica vs Sugar)',
    price: UNIFIED_PRICES.fullBodyRicaWax,
    priceLabel: 'Investment:',
    customPriceLabel: 'Rica: Rs. 4,000 | Sugar: Rs. 2,500',
    highlightBadge: 'Rica Rs. 4,000 • Sugar Rs. 2,500',
    inclusions: ['Full Arms + Full Legs', 'Underarms + Under Legs', 'Eyebrows Threading + Upper Lip'],
    description: 'Silky smooth, gentle hair removal covering all major areas with your choice of Italian Rica Wax or Sugar Wax.',
    image: fullBodyWaxRicaImg,
    imagePosition: 'object-center',
    popular: true,
    durationHours: 1.5,
  },
  {
    id: 'wax-half-arms-legs',
    category: 'waxing',
    dealCode: 'WAXING DEAL 02',
    title: 'Half Arms + Half Legs Wax',
    price: UNIFIED_PRICES.halfArmsLegsWax,
    inclusions: ['Half Arms Wax', 'Half Legs Wax', 'Soothing after-wax lotion'],
    description: 'Quick essential body waxing for smooth arms and legs with soothing post-wax skin care.',
    image: waxingStudioHeroImg,
    imagePosition: 'object-center',
    durationHours: 0.75,
  },
  {
    id: 'wax-half-arms-legs-underarms',
    category: 'waxing',
    dealCode: 'WAXING DEAL 03',
    title: 'Half Arms + Half Legs + Underarms Wax',
    price: UNIFIED_PRICES.halfArmsLegsUnderarmsWax,
    inclusions: ['Half Arms Wax', 'Half Legs Wax', 'Underarms Wax', 'Calming Aloe treatment'],
    description: 'Popular essential body grooming combo keeping you fresh, comfortable, and stubble-free.',
    image: smoothUnderarmWaxSpaImg,
    imagePosition: 'object-face-center',
    durationHours: 1,
  },
  {
    id: 'wax-special-deal-04',
    category: 'waxing',
    dealCode: 'WAXING DEAL 04',
    title: 'Special Hydra Glow & Wax Combo',
    price: UNIFIED_PRICES.specialHydraGlowWaxCombo,
    inclusions: [
      'Hydra Facial Therapy',
      'Wax (Full Arms + Half Legs) + Underarms',
      'Manicure & Pedicure',
      'Haircut',
      'Eyebrows & Facial Threading',
    ],
    description: 'High-value total pampering combo uniting Hydra Facial therapy, body waxing, mani-pedi, and haircut.',
    image: specialHydraGlowComboSpaImg,
    imagePosition: 'object-center',
    popular: true,
    durationHours: 2.5,
  },
  {
    id: 'wax-deal-13',
    category: 'waxing',
    dealCode: 'WAXING DEAL 05',
    title: 'Full Arms + Full Legs Wax',
    price: UNIFIED_PRICES.fullArmsFullLegsWax,
    inclusions: ['Full Arms Waxing', 'Full Legs Waxing', 'Post-wax skin conditioning oil'],
    description: 'Complete arm and leg waxing leaving skin silky soft for weeks.',
    image: pinkWaxingFullBodyImg,
    imagePosition: 'object-center',
    durationHours: 1,
  },
];

// Exact Single Services Price List
export const SINGLE_SERVICES_RATES: SingleServiceRate[] = [
  { name: 'Face Wax', price: 699, category: 'Waxing' },
  { name: 'Forehead Wax', price: 250, category: 'Waxing' },
  { name: 'Chin Wax', price: 250, category: 'Waxing' },
  { name: 'Deep Neck Wax', price: 1000, category: 'Waxing' },
  { name: 'Half Neck Wax', price: 700, category: 'Waxing' },
  { name: 'Side Wax', price: 400, category: 'Waxing' },
  { name: 'Upper Lip Wax', price: 200, category: 'Waxing' },
  { name: 'Eyebrows Threading', price: 200, category: 'Threading' },
  { name: 'Forehead Threading', price: 100, category: 'Threading' },
  { name: 'Upper Lip Threading', price: 100, category: 'Threading' },
];

// Saloon Team Profiles
export const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 'team-1',
    name: 'Hina Afridi',
    role: 'Senior Bridal & HD Makeup Lead',
    specialty: 'Barat, Valima & Soft Nikkah Glamour',
    experience: '8+ Years Experience',
    bio: 'Specializes in seamless sweat-resistant bridal bases, traditional kundan jewelry setting, and tailored eye artistry.',
  },
  {
    id: 'team-2',
    name: 'Zainab Qureshi',
    role: 'Lead Hair Stylist & Color Specialist',
    specialty: 'Keratin, Nanoplastia & Dimensional Balayage',
    experience: '7+ Years Experience',
    bio: 'Crafts healthy hair transformations, custom caramel & ash tones, and voluminous bridal and party hairdos.',
  },
  {
    id: 'team-3',
    name: 'Sadia Khan',
    role: 'Aesthetic & Skincare Specialist',
    specialty: 'Korean Glass Facial & Hydra Machine Therapy',
    experience: '6+ Years Experience',
    bio: 'Focuses on gentle pore cleansing, pre-bridal brightening facials, and customized post-care routines.',
  },
  {
    id: 'team-4',
    name: 'Nadia Gul',
    role: 'Body Grooming & Nail Lounge Lead',
    specialty: 'Italian Rica Waxing & Whitening Mani-Pedi',
    experience: '5+ Years Experience',
    bio: 'Dedicated to comfortable, hygienic sensitive-skin waxing and relaxing spa hand & foot care.',
  },
];

// Curated Gallery Items
export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: 'Diamond Royal Bride Artistry',
    category: 'bridal',
    image: diamondRoyalBridalImg,
    caption: 'Classic royal Pakistani Barat bridal look with gold kundan mathapatti, passa, and luxury embellishment.',
  },
  {
    id: 'gal-2',
    title: 'Korean Glass Skin Rejuvenation',
    category: 'skin',
    image: koreanGlassSkinFaceClearImg,
    caption: 'Radiant hydration results following our signature Korean Glass Facial and gentle hydro-dermabrasion.',
  },
  {
    id: 'gal-3',
    title: 'Haircut, Protein Spa & Volume Blow Dry',
    category: 'hair',
    image: haircutProteinBlowdryImg,
    caption: 'Deep protein revitalization treatment paired with precision haircut and bouncy blowout.',
  },
  {
    id: 'gal-4',
    title: 'Glamour Party Makeup & Blowout Waves',
    category: 'makeup',
    image: partyMakeupHairdoImg,
    caption: 'Radiant party glam with luminous complexion, winged liner, and voluminous cascading waves.',
  },
  {
    id: 'gal-5',
    title: 'Jaynaan University Town Studio',
    category: 'studio',
    image: luxurySalonStudioImg,
    caption: 'Pristine, hygienic luxury ambiance equipped with modern beauty stations in Peshawar.',
  },
  {
    id: 'gal-6',
    title: 'Private Luxury Bridal Suite',
    category: 'studio',
    image: luxuryBridalSuiteImg,
    caption: 'Secluded private bridal suite with velvet seating, illuminated arched vanity, and full purdah curtains.',
  },
  {
    id: 'gal-7',
    title: 'Hydra Facial Extraction & LED Therapy',
    category: 'skin',
    image: koreanHydraFacialImg,
    caption: 'Deep pore vacuum extraction and active serum infusion session.',
  },
  {
    id: 'gal-8',
    title: 'Dimensional Balayage & Gloss Artistry',
    category: 'hair',
    image: balayageHighlightsHairImg,
    caption: 'Hand-painted sun-kissed balayage highlights with gloss toner and nourishing care.',
  },
  {
    id: 'gal-9',
    title: 'Royal Barat & Valima Haute Couture',
    category: 'bridal',
    image: baratValimaBridalImg,
    caption: 'Bespoke bridal haute couture styling with long-lasting HD contouring.',
  },
  {
    id: 'gal-10',
    title: 'Whitening Mani & Pedi Spa & Foot Massage',
    category: 'skin',
    image: ricaWaxManiPediImg,
    caption: 'Complete whitening manicure and pedicure with relaxing foot massage and cuticle care.',
  },
];

// Authentic Client Reviews from Peshawar Clients (Rating average = 4.9 / 5.0 across 8 reviews)
export const TESTIMONIALS: Testimonial[] = [
  {
    id: 't1',
    name: 'Ayesha Khan',
    avatarImage: eventBaratSuiteImg,
    service: 'Two-Day Royal Bridal & Mehndi Duo',
    location: 'University Town, Peshawar',
    rating: 5,
    date: '2 weeks ago',
    verified: true,
    quote: 'The bridal team at Jaynaan took such wonderful care of me for both my Mehndi and Barat. The makeup stayed fresh all evening and the hair styling was spotless.',
  },
  {
    id: 't2',
    name: 'Dr. Mahnoor Afridi',
    avatarImage: koreanGlassSkinFaceClearImg,
    service: 'Korean Glass Skin Facial & Mani-Pedi',
    location: 'Hayatabad, Peshawar',
    rating: 5,
    date: '3 weeks ago',
    verified: true,
    quote: 'I booked the Korean Glass Facial before a family wedding and my skin felt noticeably brighter and softer. The cleanliness and polite staff made it so relaxing.',
  },
  {
    id: 't3',
    name: 'Fatima Zahra',
    avatarImage: keratinSmoothingSilkImg,
    service: 'Keratin Treatment & Protein Spa',
    location: 'Peshawar Cantt',
    rating: 5,
    date: '1 month ago',
    verified: true,
    quote: 'My frizzy, dry hair felt completely renewed after the Keratin session. Weeks later it is still smooth, shiny, and so much easier to manage.',
  },
  {
    id: 't4',
    name: 'Sana Tariq',
    avatarImage: partyMakeupHairdoImg,
    service: 'Party Makeup Package for 6 + 1 Free with Hair Do',
    location: 'University Road, Peshawar',
    rating: 5,
    date: '1 month ago',
    verified: true,
    quote: 'Booked the group party deal for my cousins and me. Everyone was ready right on schedule and the complimentary 7th makeup made it great value!',
  },
  {
    id: 't5',
    name: 'Hira Shinwari',
    avatarImage: eventNikkahSoftImg,
    service: 'Engagement / Mehndi / Nikkah Makeup',
    location: 'Tehkal, Peshawar',
    rating: 5,
    date: '1 month ago',
    verified: true,
    quote: 'Wanted a soft, glowing Nikkah look without heavy cakey foundation, and they nailed it. My dupatta pinning stayed secure throughout the whole ceremony.',
  },
  {
    id: 't6',
    name: 'Maryam Javed',
    avatarImage: fullBodyWaxRicaImg,
    service: 'Full Body Wax (Rica)',
    location: 'University Town, Peshawar',
    rating: 4,
    date: '2 months ago',
    verified: true,
    quote: 'Very clean rooms and gentle Rica wax that suited my sensitive skin well. Weekend afternoons get busy, so definitely book your slot a day earlier.',
  },
  {
    id: 't7',
    name: 'Zoya Durrani',
    avatarImage: balayageHighlightsHairImg,
    service: 'Highlights / Balayage & Blow Dry',
    location: 'Hayatabad Phase 3, Peshawar',
    rating: 5,
    date: '2 months ago',
    verified: true,
    quote: 'Got warm caramel balayage streaks done and loved how natural the blend looked without brassiness. My hair still felt soft afterward.',
  },
  {
    id: 't8',
    name: 'Amina Bangash',
    avatarImage: goldBridalRiceFacialImg,
    service: 'Gold Pre-Bridal Glow Package',
    location: 'Warsak Road, Peshawar',
    rating: 5,
    date: '2 months ago',
    verified: true,
    quote: 'Did the Gold Pre-Bridal package three days before my Barat. Everything from the Rice Facial to the mani-pedi was unhurried and well organized.',
  },
];

// Helper to get unified service dropdown options with prices for Booking forms
export interface BookingOption {
  label: string;
  value: string;
  category: string;
  isLongBridal?: boolean;
}

export function getAllServicesCatalog(): ServiceItem[] {
  return [
    ...MAKEUP_SERVICES,
    ...BRIDAL_PACKAGES,
    ...HAIR_SERVICES,
    ...FACIAL_SERVICES,
    ...WAXING_SERVICES,
  ];
}

export function formatServicePriceTag(item: ServiceItem): string {
  if (item.tieredPrice) {
    return `From Rs. ${item.tieredPrice.shoulder.toLocaleString()}`;
  }
  if (item.id === 'wax-full-body') {
    return `Rica Rs. ${UNIFIED_PRICES.fullBodyRicaWax.toLocaleString()} / Sugar Rs. ${UNIFIED_PRICES.fullBodySugarWax.toLocaleString()}`;
  }
  if (item.price !== undefined) {
    return `Rs. ${item.price.toLocaleString()}`;
  }
  return item.customPriceLabel || '';
}

export function getBookingOptionsByCategory(category: string): BookingOption[] {
  const toOption = (s: ServiceItem): BookingOption => {
    const priceTag = formatServicePriceTag(s);
    return {
      value: s.title,
      label: priceTag ? `${s.title} (${priceTag})` : s.title,
      category: s.category,
      isLongBridal: s.isLongBridal || (s.durationHours !== undefined && s.durationHours >= 3),
    };
  };

  switch (category) {
    case 'Hair Services':
      return HAIR_SERVICES.map(toOption);
    case 'Makeup & Bridal':
      return [...MAKEUP_SERVICES.map(toOption), ...BRIDAL_PACKAGES.map(toOption)];
    case 'Facial & Skin Care':
      return FACIAL_SERVICES.map(toOption);
    case 'Waxing & Grooming':
      return WAXING_SERVICES.map(toOption);
    default:
      return getAllServicesCatalog().map(toOption);
  }
}

export function isBridalOrLongService(serviceTitle: string): boolean {
  if (!serviceTitle) return false;
  const lower = serviceTitle.toLowerCase();
  const match = getAllServicesCatalog().find((s) => s.title.toLowerCase() === lower);
  if (match) {
    return Boolean(match.isLongBridal || (match.durationHours !== undefined && match.durationHours >= 3));
  }
  return (
    lower.includes('bridal') ||
    lower.includes('valima') ||
    lower.includes('barat') ||
    lower.includes('mehndi') ||
    lower.includes('nikkah') ||
    lower.includes('engagement') ||
    lower.includes('party makeup package for 6') ||
    lower.includes('custom package')
  );
}
