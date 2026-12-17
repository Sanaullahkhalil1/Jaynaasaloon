<?php
/**
 * The front page template file for Jaynaan Beauty Saloon
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
$deals = jaynaan_get_deals();
$featured_deals = array_slice($deals, 0, 6);
?>

<main id="primary" class="site-main">

    <!-- 1. Hero Section -->
    <?php get_template_part('template-parts/hero'); ?>

    <!-- 2. Animated Deals Marquee Strip -->
    <?php get_template_part('template-parts/marquee'); ?>

    <!-- 3. Signature Categories Grid -->
    <section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Our Master Specialties</span>
                <h2 class="section-title">Signature Beauty Pillars</h2>
                <p class="section-desc">
                    Immerse yourself in personalized aesthetic care tailored for modern Pakistani women by senior hair and skin specialists.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 24px;">
                <!-- Pillar 1: Bridal -->
                <div class="salon-card gold-card-hover">
                    <div class="card-img-wrapper" style="height: 260px;">
                        <img src="<?php echo esc_url(jaynaan_asset_url('barat_valima_bridal_1788248496106.jpg')); ?>" alt="Royal Bridal Suite" loading="lazy" class="object-face-center">
                        <span class="card-tag">Royal Studio</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">Barat & Valima Bridal</h3>
                        <p class="card-desc">Waterproof HD airbrush base, 3D mink lashes, jewelry draping, and private luxury suite accommodation.</p>
                        <a href="<?php echo esc_url(home_url('/makeup/')); ?>" class="gold-outline-btn" style="width: 100%; justify-content: center; font-size: 13px; margin-top: 10px;">
                            <span>Explore Bridal Looks</span>
                            <?php echo jaynaan_icon('arrow-right'); ?>
                        </a>
                    </div>
                </div>

                <!-- Pillar 2: Hair Couture -->
                <div class="salon-card gold-card-hover">
                    <div class="card-img-wrapper" style="height: 260px;">
                        <img src="<?php echo esc_url(jaynaan_asset_url('keratin_balayage_hair_1788248479758.jpg')); ?>" alt="Keratin & Hair Aesthetics" loading="lazy">
                        <span class="card-tag">Couture Color</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">Keratin, Balayage & Botox</h3>
                        <p class="card-desc">Japanese & Brazilian keratin treatments, sun-kissed balayage, and cellular botox hair restoration.</p>
                        <a href="<?php echo esc_url(home_url('/hair/')); ?>" class="gold-outline-btn" style="width: 100%; justify-content: center; font-size: 13px; margin-top: 10px;">
                            <span>Hair Services & Rates</span>
                            <?php echo jaynaan_icon('arrow-right'); ?>
                        </a>
                    </div>
                </div>

                <!-- Pillar 3: Facials -->
                <div class="salon-card gold-card-hover">
                    <div class="card-img-wrapper" style="height: 260px;">
                        <img src="<?php echo esc_url(jaynaan_asset_url('korean_glass_skin_face_clear_1788623754500.jpg')); ?>" alt="Korean Glass Skin Radiance" loading="lazy" class="object-face-center">
                        <span class="card-tag">Clinical Glow</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">Korean Glass Skin & Hydra</h3>
                        <p class="card-desc">Certified vacuum vortex hydro-dermabrasion, glutathione infusions, and poreless crystal glow rituals.</p>
                        <a href="<?php echo esc_url(home_url('/facial/')); ?>" class="gold-outline-btn" style="width: 100%; justify-content: center; font-size: 13px; margin-top: 10px;">
                            <span>Facials & Skin Care</span>
                            <?php echo jaynaan_icon('arrow-right'); ?>
                        </a>
                    </div>
                </div>

                <!-- Pillar 4: Waxing & Spa -->
                <div class="salon-card gold-card-hover">
                    <div class="card-img-wrapper" style="height: 260px;">
                        <img src="<?php echo esc_url(jaynaan_asset_url('pink_waxing_full_body_1788873057155.jpg')); ?>" alt="Italian Rica Waxing" loading="lazy">
                        <span class="card-tag">Smooth & Pure</span>
                    </div>
                    <div class="card-body">
                        <h3 class="card-title">Italian Rica & Sugar Waxing</h3>
                        <p class="card-desc">Liposoluble gentle wax infused with botanical oils for touchable, bump-free, and hair-free skin.</p>
                        <a href="<?php echo esc_url(home_url('/waxing/')); ?>" class="gold-outline-btn" style="width: 100%; justify-content: center; font-size: 13px; margin-top: 10px;">
                            <span>Waxing Packages</span>
                            <?php echo jaynaan_icon('arrow-right'); ?>
                        </a>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- 4. Featured Promotional Deals -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Exclusive Offers</span>
                <h2 class="section-title">Special Packages & Deals</h2>
                <p class="section-desc">
                    Pamper yourself with our high-value salon combinations designed for maximum glow and affordability.
                </p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($featured_deals as $deal) : ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>

            <div style="text-align: center; margin-top: 40px;">
                <a href="<?php echo esc_url(home_url('/deals/')); ?>" class="gold-btn" style="padding: 14px 32px; font-size: 15px;">
                    <span>View All 15+ Salon Deals</span>
                    <?php echo jaynaan_icon('arrow-right'); ?>
                </a>
            </div>
        </div>
    </section>

    <!-- 5. Interactive Before/After Transformation Slider -->
    <?php get_template_part('template-parts/before-after'); ?>

    <!-- 6. Interactive Treatment Finder Quiz -->
    <?php get_template_part('template-parts/treatment-quiz'); ?>

    <!-- 7. Interactive Custom Package Builder -->
    <?php get_template_part('template-parts/package-builder'); ?>

    <!-- 8. Salon Tour & Hospital-Grade Hygiene Standards -->
    <?php get_template_part('template-parts/salon-tour'); ?>

    <!-- 9. Testimonials & Client Reviews -->
    <?php get_template_part('template-parts/testimonial'); ?>

    <!-- 10. FAQ Accordion -->
    <?php get_template_part('template-parts/faq'); ?>

    <!-- 11. Google Maps & Location Strip -->
    <section style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); min-height: 400px;">
            <!-- Map Embed -->
            <div style="width: 100%; height: 100%; min-height: 380px; position: relative;">
                <iframe 
                    title="Jaynaan Beauty Saloon Location" 
                    src="<?php echo esc_url($info['embed_map_url']); ?>" 
                    style="border:0; width:100%; height:100%; filter: invert(90%) hue-rotate(180deg) brightness(85%);" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade"
                ></iframe>
            </div>

            <!-- Salon Location Details Card -->
            <div style="padding: 40px; display: flex; flex-direction: column; justify-content: center;">
                <span class="section-eyebrow">Visit Us in University Town</span>
                <h3 class="font-serif gold-gradient-text" style="font-size: 28px; margin-bottom: 16px;">
                    Experience Luxury in Person
                </h3>
                <p style="font-size: 14px; color: #a69f94; line-height: 1.7; margin-bottom: 20px;">
                    Our salon is conveniently situated in the heart of Peshawar with serene private suites and dedicated customer parking.
                </p>

                <div style="margin-bottom: 14px; display: flex; align-items: flex-start; gap: 12px; font-size: 14px; color: #ddd;">
                    <?php echo jaynaan_icon('map-pin', 'text-[#d4af37] flex-shrink-0 mt-1'); ?>
                    <span><?php echo esc_html($info['address']); ?></span>
                </div>

                <div style="margin-bottom: 20px; display: flex; align-items: center; gap: 12px; font-size: 14px; color: #ddd;">
                    <?php echo jaynaan_icon('clock', 'text-[#d4af37] flex-shrink-0'); ?>
                    <span>Open 7 Days: 11:00 AM – 8:00 PM</span>
                </div>

                <div>
                    <a href="<?php echo esc_url($info['google_maps_url']); ?>" target="_blank" rel="noopener noreferrer" class="gold-btn">
                        <?php echo jaynaan_icon('map-pin'); ?>
                        <span>Open in Google Maps App</span>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <!-- 12. Final Booking CTA -->
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
