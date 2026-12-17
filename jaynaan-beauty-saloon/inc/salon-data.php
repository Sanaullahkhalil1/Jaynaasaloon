<?php
/**
 * Jaynaan Beauty Saloon - Salon Data & Content Repository
 * Provides structured default data for all services, pricing, deals, and salon info.
 *
 * @package Jaynaan_Beauty_Saloon
 */

if (!defined('ABSPATH')) {
    exit; // Exit if accessed directly.
}

/**
 * Get Image URL from Theme Assets
 */
function jaynaan_asset_url($filename) {
    return get_template_directory_uri() . '/assets/images/' . $filename;
}

/**
 * Get Salon General Information
 */
function jaynaan_get_salon_info() {
    return [
        'name'            => get_theme_mod('jaynaan_business_name', 'Jaynaan Beauty Saloon'),
        'subtitle'        => get_theme_mod('jaynaan_business_subtitle', 'Beauty Salon & Makeup Studio'),
        'slogan'          => get_theme_mod('jaynaan_business_slogan', 'Beauty is Our Passion'),
        'phone'           => get_theme_mod('jaynaan_phone', '03092187036'),
        'phone_display'   => '0309 2187036',
        'alt_phone1'      => '0309-0001092',
        'alt_phone2'      => '0309-0001944',
        'whatsapp'        => get_theme_mod('jaynaan_whatsapp', '923092187036'),
        'address'         => get_theme_mod('jaynaan_address', 'Iqra Chowk, Near Men’s Duplex, Chinar Road, University Rd, University Town, Peshawar, 25120, Pakistan'),
        'area'            => 'University Town, Peshawar',
        'city'            => 'Peshawar, Pakistan',
        'postal_code'     => '25120',
        'google_maps_url' => get_theme_mod('jaynaan_maps_url', 'https://maps.app.goo.gl/7afhFUFCos6dQBEj8'),
        'embed_map_url'   => get_theme_mod('jaynaan_embed_map_url', 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.8344799863756!2d71.4921!3d34.0041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAwJzE0LjgiTiA3McKwMjknMzEuNiJF!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk'),
        'instagram'       => get_theme_mod('jaynaan_instagram', 'https://www.instagram.com/jaynaanbeautysaloonnmakeup/'),
        'facebook'        => get_theme_mod('jaynaan_facebook', 'https://web.facebook.com/jaynaansbeautysaloon/photos'),
        'opening_hours'   => [
            'Monday'    => '11:00 AM – 8:00 PM',
            'Tuesday'   => '11:00 AM – 8:00 PM',
            'Wednesday' => '11:00 AM – 8:00 PM',
            'Thursday'  => '11:00 AM – 8:00 PM',
            'Friday'    => '11:00 AM – 8:00 PM',
            'Saturday'  => '11:00 AM – 8:00 PM',
            'Sunday'    => '11:00 AM – 8:00 PM',
        ],
    ];
}

/**
 * Promotional Deals (Matches Website Deals Exact)
 */
function jaynaan_get_deals() {
    return [
        [
            'id'          => 'deal-01',
            'code'        => 'DEAL 01',
            'category'    => 'facial',
            'title'       => 'Tea Tree Purifying Facial',
            'price'       => 1599,
            'image'       => jaynaan_asset_url('tea_tree_purifying_facial_1788622348377.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Targeted anti-bacterial botanical treatment for oily, acne-prone skin.',
            'inclusions'  => ['Botanical Deep Pore Cleanse', 'Herbal Steam & Gentle Extraction', 'Purifying Tea Tree Mud Mask', 'Cooling Pore Tightening Toner'],
            'popular'     => false,
        ],
        [
            'id'          => 'deal-02',
            'code'        => 'DEAL 02',
            'category'    => 'facial',
            'title'       => 'Glutathione Brightening Facial',
            'price'       => 1999,
            'image'       => jaynaan_asset_url('gluta_radiant_gold_glow_1788870470604.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Antioxidant-rich infusion to combat hyperpigmentation and sun damage.',
            'inclusions'  => ['Deep Exfoliation Scrub', 'Glutathione Serum Micro-Massage', 'Brightening Vitamin Mask', 'Luminous Glow Hydration'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-03',
            'code'        => 'DEAL 03',
            'category'    => 'facial',
            'title'       => 'Rice Radiance Facial',
            'price'       => 1799,
            'image'       => jaynaan_asset_url('rice_radiance_facial_spa_1788623193713.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Natural organic rice water extract therapy for soft and supple skin.',
            'inclusions'  => ['Organic Rice Scrub', 'Gentle Extraction', 'Porcelain Rice Mask', 'Collagen Hydrating Splash'],
            'popular'     => false,
        ],
        [
            'id'          => 'deal-04',
            'code'        => 'DEAL 04',
            'category'    => 'facial',
            'title'       => 'Korean Glass Skin Facial',
            'price'       => 2299,
            'image'       => jaynaan_asset_url('korean_glass_skin_face_clear_1788623754500.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Ultra-luminous multi-step Korean beauty ritual for translucent skin.',
            'inclusions'  => ['Double Foam Cleanse', 'Enzymatic Peeling Glow', 'Hyaluronic Acid Infiltration', 'Glass Skin Sheet Seal'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-05',
            'code'        => 'DEAL 05',
            'category'    => 'facial',
            'title'       => 'Whitening Head-to-Toe Package',
            'price'       => 1999,
            'image'       => jaynaan_asset_url('whitening_head_to_toe_spa_1788870714924.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Complete skin lightening combo covering face, hands, and feet.',
            'inclusions'  => ['Whitening Facial Treatment', 'Whitening Hand Polish', 'Whitening Feet Polish', 'Soothing Skin Conditioning'],
            'popular'     => false,
        ],
        [
            'id'          => 'deal-06',
            'code'        => 'DEAL 06',
            'category'    => 'facial',
            'title'       => 'Hydra Facial Therapy',
            'price'       => 1999,
            'image'       => jaynaan_asset_url('korean_hydra_facial_1788248517898.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Deep pore vacuum suction and antioxidant infusion with certified machine.',
            'inclusions'  => ['Hydro-Dermabrasion Cleanse', 'Blackhead Vacuum Extraction', 'Ultrasound Serum Infusion', 'Cryo Cold Hammer Tightening'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-07',
            'code'        => 'DEAL 07',
            'category'    => 'facial',
            'title'       => 'Whitening Mani & Pedi Combo',
            'price'       => 1499,
            'image'       => jaynaan_asset_url('ig_nail_manicure_1788256813514.jpg'),
            'image_pos'   => 'object-center',
            'description' => 'Luxury hand and foot pampering with deep herbal scrub and nail grooming.',
            'inclusions'  => ['Herbal Foot Soak & Salt Scrub', 'Cuticle Care & Nail Shaping', 'Whitening Hand & Foot Mask', 'Deep Moisture Massage'],
            'popular'     => false,
        ],
        [
            'id'          => 'deal-08',
            'code'        => 'DEAL 08',
            'category'    => 'facial',
            'title'       => 'Royal Premium 12-Step Package',
            'price'       => 4999,
            'image'       => jaynaan_asset_url('gold_bridal_rice_facial_1788261462368.jpg'),
            'image_pos'   => 'object-face-top',
            'description' => 'The ultimate head-to-toe makeover package before any special event.',
            'inclusions'  => ['Advanced Whitening Facial', 'Full Arms & Legs Wax', 'Whitening Mani & Pedi', 'Hair Protein Treatment', 'Blow Dry & Threading'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-09',
            'code'        => 'DEAL 09',
            'category'    => 'hair',
            'title'       => 'Haircut + Protein Treatment + Blow Dry',
            'price'       => 1499,
            'image'       => jaynaan_asset_url('precision_haircut_styling_salon_1788351146255.jpg'),
            'image_pos'   => 'object-face-top',
            'description' => 'Signature salon revival trio for dry, brittle, or unruly hair.',
            'inclusions'  => ['Consultation & Precision Haircut', 'Deep Nourishing Protein Mask', 'Scalp Refresh Massage', 'High-Gloss Salon Blow Dry'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-10',
            'code'        => 'DEAL 10',
            'category'    => 'waxing',
            'title'       => 'Full Body Sugar Wax',
            'price'       => 2500,
            'image'       => jaynaan_asset_url('rica_wax_mani_pedi_1788248534513.jpg'),
            'image_pos'   => 'object-center',
            'description' => 'All-natural traditional sugar paste for gentle and smooth skin hair removal.',
            'inclusions'  => ['Arms & Underarms', 'Full Legs Waxing', 'Back & Stomach', 'Cooling Soothing Splash'],
            'popular'     => false,
        ],
        [
            'id'          => 'deal-11',
            'code'        => 'DEAL 11',
            'category'    => 'waxing',
            'title'       => 'Full Body Rica Wax',
            'price'       => 4000,
            'image'       => jaynaan_asset_url('rica_wax_mani_pedi_1788248534513.jpg'),
            'image_pos'   => 'object-center',
            'description' => 'Italian liposoluble Rica wax for sensitive skin with zero irritation.',
            'inclusions'  => ['Arms & Underarms Rica Wax', 'Full Legs Rica Wax', 'Full Body Satin Smooth', 'Post-Epil Pre-Oil Soothe'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-12',
            'code'        => 'DEAL 12',
            'category'    => 'waxing',
            'title'       => 'Half Arms + Half Legs Wax',
            'price'       => 799,
            'image'       => jaynaan_asset_url('arms_legs_waxing_spa_1788872031135.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Quick grooming essentials for smooth, touchable arms and legs.',
            'inclusions'  => ['Half Arms Waxing', 'Half Legs Waxing', 'Post-wax soothing gel'],
            'popular'     => false,
        ],
        [
            'id'          => 'special-deal-03',
            'code'        => 'SPECIAL DEAL 03',
            'category'    => 'waxing',
            'title'       => 'Half Arms + Half Legs + Underarms Wax',
            'price'       => 1099,
            'image'       => jaynaan_asset_url('smooth_underarm_wax_spa_1788872425172.jpg'),
            'image_pos'   => 'object-face-center',
            'description' => 'Popular essential body grooming combo keeping you fresh, confident, and stubble-free.',
            'inclusions'  => ['Half Arms Wax', 'Half Legs Wax', 'Underarms Wax', 'Calming Aloe treatment'],
            'popular'     => false,
        ],
        [
            'id'          => 'special-deal-04',
            'code'        => 'SPECIAL DEAL 04',
            'category'    => 'waxing',
            'title'       => 'Special Hydra Glow & Wax Combo',
            'price'       => 3999,
            'image'       => jaynaan_asset_url('special_hydra_glow_combo_spa_1788872913564.jpg'),
            'image_pos'   => 'object-center',
            'description' => 'High-value total pampering combo combining the Hydra Facial machine, body wax, mani-pedi, and haircut.',
            'inclusions'  => ['Hydra Facial Therapy', 'Wax (Full Arms + Half Legs) + Underarms', 'Manicure & Pedicure', 'Haircut', 'Eyebrows & Facial Threading'],
            'popular'     => true,
        ],
        [
            'id'          => 'deal-13',
            'code'        => 'DEAL 13',
            'category'    => 'waxing',
            'title'       => 'Full Arms + Full Legs Wax',
            'price'       => 1499,
            'image'       => jaynaan_asset_url('pink_waxing_full_body_1788873057155.jpg'),
            'image_pos'   => 'object-center',
            'description' => 'Complete arm and leg waxing leaving skin silky soft for weeks.',
            'inclusions'  => ['Full Arms Waxing', 'Full Legs Waxing', 'Post-wax skin conditioning oil'],
            'popular'     => false,
        ],
    ];
}

/**
 * Hair Services
 */
function jaynaan_get_hair_services() {
    return [
        [
            'title'       => 'Keratin / Rebonding / Extenso',
            'desc'        => 'Permanently straight, frizz-free, or silky smooth hair with genuine imported Japanese & Brazilian formulas.',
            'image'       => jaynaan_asset_url('keratin_balayage_hair_1788248479758.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Shoulder Length' => 'Rs. 4,999', 'Mid Length' => 'Rs. 6,499', 'Waist Length' => 'Rs. 7,999'],
            'badge'       => 'Most Popular',
        ],
        [
            'title'       => 'Highlights / Lowlights / Balayage / Fashion Dye',
            'desc'        => 'Custom sun-kissed ombre, dimensional balayage, or ash blonde baby-lights created by senior hair colorists.',
            'image'       => jaynaan_asset_url('balayage_highlights_hair_model_1788350482973.jpg'),
            'image_pos'   => 'object-face-top',
            'rates'       => ['Shoulder Length' => 'Rs. 4,499', 'Mid Length' => 'Rs. 5,499', 'Waist Length' => 'Rs. 6,499'],
            'badge'       => 'Signature Color',
        ],
        [
            'title'       => 'Hair Botox / Nano Plastia Therapy',
            'desc'        => 'Deep cellular reconstruction replenishing lost keratin, eliminating split ends, and infusing mirror gloss shine.',
            'image'       => jaynaan_asset_url('hair_botox_nanoplastia_before_after_1788607809873.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Shoulder Length' => 'Rs. 7,999', 'Mid Length' => 'Rs. 8,999', 'Waist Length' => 'Rs. 9,999'],
            'badge'       => 'Damage Repair',
        ],
        [
            'title'       => 'Base Color / Natural Dye Shades',
            'desc'        => 'Flawless 100% grey coverage with ammonia-free conditioning dyes in rich chocolate, mocha, and espresso tones.',
            'image'       => jaynaan_asset_url('base_color_brunette_curls_1788350897488.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Shoulder Length' => 'Rs. 2,999', 'Mid Length' => 'Rs. 3,999', 'Waist Length' => 'Rs. 4,999'],
            'badge'       => 'Essential',
        ],
        [
            'title'       => 'Hair Blow Dry & Styling',
            'desc'        => 'Bouncy Victoria’s Secret waves, smooth poker straight, or voluminous blow dry with thermal protection.',
            'image'       => jaynaan_asset_url('hair_blowdry_salon_styling_1788350680931.jpg'),
            'image_pos'   => 'object-face-center',
            'rates'       => ['Shoulder Length' => 'Rs. 1,499', 'Mid Length' => 'Rs. 1,999', 'Waist Length' => 'Rs. 2,499'],
            'badge'       => 'Daily Glam',
        ],
        [
            'title'       => 'Anti Hair Fall / Dry Hair Repair',
            'desc'        => 'Clinical scalp ampoule massage and deep steam conditioning stopping shedding and awakening dormant follicles.',
            'image'       => jaynaan_asset_url('dry_hair_treatment_before_after_1788609919693.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Per Sitting' => 'Rs. 1,999'],
            'badge'       => 'Scalp Care',
        ],
        [
            'title'       => 'Precision Root Touch-Up',
            'desc'        => 'Seamless regrowth color blending matching existing shade perfectly with conditioning treatment.',
            'image'       => jaynaan_asset_url('root_touchup_before_after_1788619771777.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Standard Application' => 'Rs. 1,999'],
            'badge'       => 'Maintenance',
        ],
        [
            'title'       => 'Funky Chunks & Fashion Streaks',
            'desc'        => 'Vibrant electric highlights, burgundy money pieces, and ruby red hair streaks.',
            'image'       => jaynaan_asset_url('funky_chunks_red_streaks_1788621289266.jpg'),
            'image_pos'   => 'object-center',
            'rates'       => ['Per Streak' => 'Custom Quote'],
            'badge'       => 'Trend',
        ],
    ];
}

/**
 * Bridal & Makeup Packages
 */
function jaynaan_get_makeup_packages() {
    return [
        [
            'title'       => 'Royal Barat Bridal Suite',
            'code'        => 'MAKEUP DEAL 01',
            'price'       => 'Rs. 15,999',
            'image'       => jaynaan_asset_url('barat_valima_bridal_1788248496106.jpg'),
            'image_pos'   => 'object-face-center',
            'desc'        => 'Iconic traditional Barat glamour with waterproof HD airbrush base, 3D mink lashes, jewelry & dupatta setting.',
            'inclusions'  => ['HD Waterproof Base', 'Smokey / Cut Crease Eye Art', 'Dupatta & Heavy Jewelry Setting', 'Complimentary Pre-Bridal Polish'],
        ],
        [
            'title'       => 'Valima Dream Elegance',
            'code'        => 'MAKEUP DEAL 02',
            'price'       => 'Rs. 14,999',
            'image'       => jaynaan_asset_url('event_valima_glam_1788255444991.jpg'),
            'image_pos'   => 'object-face-center',
            'desc'        => 'Soft regal pastels, champagne glow, and intricate bridal hair styling designed for reception royalty.',
            'inclusions'  => ['Champagne Airbrush Glow', 'Soft Glam Eye Makeup', 'Textured Bridal Updo / Curls', 'Dupatta Draping & Lash Fitting'],
        ],
        [
            'title'       => 'Nikkah & Engagement Softness',
            'code'        => 'MAKEUP DEAL 03',
            'price'       => 'Rs. 9,999',
            'image'       => jaynaan_asset_url('event_nikkah_soft_1788255466983.jpg'),
            'image_pos'   => 'object-face-center',
            'desc'        => 'Ethereal dewy skin, fluttery natural lashes, and romantic hair styling for intimate ceremonies.',
            'inclusions'  => ['Dewy Glass Skin Base', 'Peach / Rose Gold Eyes', 'Romantic Floral Hairdo', 'Lash Application'],
        ],
        [
            'title'       => 'Mehndi & Mayun Vibrance',
            'code'        => 'MAKEUP DEAL 04',
            'price'       => 'Rs. 19,999',
            'image'       => jaynaan_asset_url('event_mehndi_vibrant_1788255494941.jpg'),
            'image_pos'   => 'object-face-center',
            'desc'        => 'Vibrant color pop, golden shimmers, long-wearing transfer-proof makeup, and traditional floral braid.',
            'inclusions'  => ['High Sweat-Proof Base', 'Warm Gold & Bronze Eye Palette', 'Paranda & Floral Hair Braid', 'Matha Patti Setting'],
        ],
        [
            'title'       => 'Complete 2-Day Bridal Package',
            'code'        => 'MAKEUP DEAL 05',
            'price'       => 'Rs. 22,999',
            'image'       => jaynaan_asset_url('diamond_royal_bridal_1788250013214.jpg'),
            'image_pos'   => 'object-face-top',
            'desc'        => 'Comprehensive bridal booking covering both Barat and Valima with VIP private room accommodation.',
            'inclusions'  => ['Barat Day Complete Glamour', 'Valima Day Reception Glamour', '2 Pre-Bridal Facials Included', 'Free Nails & Mani-Pedi'],
        ],
        [
            'title'       => 'Signature Model / Glamour Makeup',
            'code'        => 'GLAMOUR MAKEUP',
            'price'       => 'Rs. 3,499',
            'image'       => jaynaan_asset_url('model_glamour_purple_velvet_1788349476419.jpg'),
            'image_pos'   => 'object-face-top',
            'desc'        => 'High-definition fashion look with sculpted contouring, statement eyes, and luxury velvet lip.',
            'inclusions'  => ['HD Camera-Ready Base', 'Cut-Crease Dramatic Eyes', 'Contour & Highlighting', 'Silk Lashes & Setting Spray'],
        ],
    ];
}

/**
 * Bridal Tiers (Silver, Gold, Platinum, Diamond)
 */
function jaynaan_get_bridal_tiers() {
    return [
        ['tier' => 'Silver Bridal', 'price' => 'Rs. 3,499', 'desc' => 'Light bridal makeup with basic hairdo, lashes, and dupatta setting.'],
        ['tier' => 'Gold Bridal', 'price' => 'Rs. 4,999', 'desc' => 'HD glam base, detailed eye art, 3D lashes, custom updo, and jewelry styling.'],
        ['tier' => 'Platinum Royal', 'price' => 'Rs. 7,499', 'desc' => 'Airbrush flawless base, luxury mink lashes, pre-makeup glow polish, and private artist.'],
        ['tier' => 'Diamond Luxury', 'price' => 'Rs. 9,499', 'desc' => 'Full bridal suite treatment with advanced skin prep, luxury setting, and touch-up kit.'],
    ];
}

/**
 * Single Rates Services
 */
function jaynaan_get_single_rates() {
    return [
        ['name' => 'Hair Wash & Conditioning', 'rate' => 'Rs. 499'],
        ['name' => 'Hair Blow Dry (Shoulder)', 'rate' => 'Rs. 1,499'],
        ['name' => 'Hair Blow Dry (Mid Length)', 'rate' => 'Rs. 1,999'],
        ['name' => 'Hair Blow Dry (Waist Length)', 'rate' => 'Rs. 2,499'],
        ['name' => 'Eyebrow Threading', 'rate' => 'Rs. 150'],
        ['name' => 'Upper Lip Threading', 'rate' => 'Rs. 100'],
        ['name' => 'Full Face Threading', 'rate' => 'Rs. 499'],
        ['name' => 'Face Bleach (Dermacos)', 'rate' => 'Rs. 399'],
        ['name' => 'Face Polisher (Janssen/Whitening)', 'rate' => 'Rs. 599'],
        ['name' => 'Full Arms Bleach / Polish', 'rate' => 'Rs. 799'],
        ['name' => 'Full Legs Bleach / Polish', 'rate' => 'Rs. 999'],
        ['name' => 'Underarms Rica Wax', 'rate' => 'Rs. 499'],
        ['name' => 'Half Arms Waxing', 'rate' => 'Rs. 499'],
        ['name' => 'Half Legs Waxing', 'rate' => 'Rs. 599'],
    ];
}

/**
 * Testimonials
 */
function jaynaan_get_testimonials() {
    return [
        [
            'name'     => 'Ayesha Khan',
            'service'  => 'Barat Royal Bridal & Skin Prep',
            'rating'   => 5,
            'review'   => 'Jaynaan Beauty Saloon made my wedding day unforgettable! The makeup stayed 100% flawless through the entire Barat event. The airbrush base and eyelash work looked like royalty.',
            'image'    => jaynaan_asset_url('event_barat_suite_1788255419360.jpg'),
        ],
        [
            'name'     => 'Dr. Mahnoor Tariq',
            'service'  => 'Korean Glass Skin Facial & Hair Keratin',
            'rating'   => 5,
            'review'   => 'As a doctor I care deeply about hygiene. Jaynaan in University Town uses completely sterilized single-use packs. My skin was glowing for weeks after the Glass Skin facial!',
            'image'    => jaynaan_asset_url('korean_glass_skin_face_clear_1788623754500.jpg'),
        ],
        [
            'name'     => 'Zainab Afridi',
            'service'  => 'Balayage Highlights & Rebonding',
            'rating'   => 5,
            'review'   => 'Best hair colorists in Peshawar! They took my dark hair to a gorgeous ash blonde balayage with zero damage. Will never trust anyone else with my hair.',
            'image'    => jaynaan_asset_url('balayage_highlights_hair_model_1788350482973.jpg'),
        ],
    ];
}

/**
 * FAQ Items
 */
function jaynaan_get_faqs() {
    return [
        [
            'q' => 'Where is Jaynaan Beauty Saloon located in Peshawar?',
            'a' => 'We are conveniently located at Iqra Chowk, Near Men’s Duplex, Chinar Road, University Rd, University Town, Peshawar. Ample safe parking is available for our clients.',
        ],
        [
            'q' => 'Do I need an advance appointment for bridal makeup?',
            'a' => 'Yes, we recommend booking your bridal makeup at least 2 to 4 weeks in advance, especially during the peak wedding season. You can reserve your date with our quick WhatsApp booking or phone call.',
        ],
        [
            'q' => 'What international brands do you use for hair and facials?',
            'a' => 'We use only 100% authentic international products including L’Oreal Professionnel, Keune, Janssen Cosmetics Germany, Dermacos, Rica Wax Italy, and MAC/Huda Beauty for our bridal makeovers.',
        ],
        [
            'q' => 'What are your salon operating hours?',
            'a' => 'We are open 7 days a week from Monday to Sunday, between 11:00 AM and 8:00 PM.',
        ],
        [
            'q' => 'Can I customize a package with multiple services?',
            'a' => 'Absolutely! Use our interactive Custom Package Builder on the homepage or deals page to bundle facials, hair treatments, and waxing for a special 15% discount.',
        ],
    ];
}

/**
 * Gallery Items
 */
function jaynaan_get_gallery() {
    return [
        ['category' => 'bridal', 'title' => 'Barat Royal Bridal Glamour', 'image' => jaynaan_asset_url('barat_valima_bridal_1788248496106.jpg')],
        ['category' => 'bridal', 'title' => 'Champagne Valima Glow', 'image' => jaynaan_asset_url('event_valima_glam_1788255444991.jpg')],
        ['category' => 'hair',   'title' => 'Sun-Kissed Balayage Couture', 'image' => jaynaan_asset_url('balayage_highlights_hair_model_1788350482973.jpg')],
        ['category' => 'facial', 'title' => 'Korean Glass Skin Radiance', 'image' => jaynaan_asset_url('korean_glass_skin_face_clear_1788623754500.jpg')],
        ['category' => 'bridal', 'title' => 'Soft Nikkah Rose Petal Look', 'image' => jaynaan_asset_url('event_nikkah_soft_1788255466983.jpg')],
        ['category' => 'hair',   'title' => 'Silk Keratin & Protein Infusion', 'image' => jaynaan_asset_url('keratin_balayage_hair_1788248479758.jpg')],
        ['category' => 'salon',  'title' => 'Luxury Studio & Private Suites', 'image' => jaynaan_asset_url('luxury_salon_studio_1788246154073.jpg')],
        ['category' => 'bridal', 'title' => 'Vibrant Mehndi Festive Eyes', 'image' => jaynaan_asset_url('event_mehndi_vibrant_1788255494941.jpg')],
        ['category' => 'facial', 'title' => 'Hydra Facial Machine Therapy', 'image' => jaynaan_asset_url('special_hydra_glow_combo_spa_1788872913564.jpg')],
        ['category' => 'waxing', 'title' => 'Gentle Pink Waxing Studio', 'image' => jaynaan_asset_url('pink_waxing_full_body_1788873057155.jpg')],
        ['category' => 'hair',   'title' => 'Precision Haircut & Volume Blowdry', 'image' => jaynaan_asset_url('hair_blowdry_salon_styling_1788350680931.jpg')],
        ['category' => 'facial', 'title' => 'Glutathione Brightening Facial', 'image' => jaynaan_asset_url('gluta_radiant_gold_glow_1788870470604.jpg')],
    ];
}
