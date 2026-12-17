<?php
/**
 * Template Name: All Services & Pricing
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
$single_rates = jaynaan_get_single_rates();
$deals = jaynaan_get_deals();
$hair_services = jaynaan_get_hair_services();
$makeup_packages = jaynaan_get_makeup_packages();
$bridal_tiers = jaynaan_get_bridal_tiers();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Complete Salon Menu</span>
            <h1 class="page-banner-title">Our Services & Pricing</h1>
            <p class="page-banner-desc">
                Transparent, premium salon care. Explore our comprehensive menu of hair transformations, royal bridal suites, clinical facials, and grooming services in Peshawar.
            </p>
        </div>
    </section>

    <!-- Navigation Anchors -->
    <div style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19; padding: 14px 0; position: sticky; top: 75px; z-index: 40;">
        <div class="container" style="display: flex; gap: 12px; overflow-x: auto; white-space: nowrap;">
            <a href="#hair-services" class="gold-outline-btn" style="padding: 6px 16px; font-size: 13px;">Hair Couture</a>
            <a href="#bridal-makeup" class="gold-outline-btn" style="padding: 6px 16px; font-size: 13px;">Bridal & Makeup</a>
            <a href="#facials" class="gold-outline-btn" style="padding: 6px 16px; font-size: 13px;">Skin & Facials</a>
            <a href="#waxing" class="gold-outline-btn" style="padding: 6px 16px; font-size: 13px;">Body Waxing</a>
            <a href="#single-rates" class="gold-outline-btn" style="padding: 6px 16px; font-size: 13px;">A La Carte Rates</a>
        </div>
    </div>

    <!-- 1. Hair Services Section -->
    <section id="hair-services" class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Hair Artistry</span>
                <h2 class="section-title">Keratin, Balayage & Hair Restoration</h2>
                <p class="section-desc">Japanese & Brazilian keratin formulas, precision cuts, and dimensional hair coloring.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($hair_services as $srv) : ?>
                    <?php get_template_part('template-parts/service-card', null, ['service' => $srv]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- 2. Bridal & Makeup Section -->
    <section id="bridal-makeup" class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Royal Bridal Suite</span>
                <h2 class="section-title">Barat, Valima & Event Makeup</h2>
                <p class="section-desc">Signature long-wearing HD airbrush looks tailored for royalty with VIP private room setting.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-bottom: 40px;">
                <?php foreach ($makeup_packages as $pkg) : ?>
                    <?php get_template_part('template-parts/service-card', null, ['service' => $pkg]); ?>
                <?php endforeach; ?>
            </div>

            <!-- Bridal Tiers Strip -->
            <div style="background-color: #09090c; border: 1px solid #d4af37; border-radius: 16px; padding: 30px;">
                <h3 class="font-serif gold-gradient-text" style="font-size: 22px; text-align: center; margin-bottom: 20px;">
                    Bridal Glamour Tiers (Per Event)
                </h3>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
                    <?php foreach ($bridal_tiers as $tier) : ?>
                        <div style="background: rgba(255,255,255,0.02); border: 1px solid #1f1d19; padding: 20px; border-radius: 12px; text-align: center;">
                            <h4 style="color: #fff; font-size: 16px; margin-bottom: 6px;"><?php echo esc_html($tier['tier']); ?></h4>
                            <div class="font-serif gold-gradient-text" style="font-size: 22px; font-weight: 700; margin-bottom: 8px;"><?php echo esc_html($tier['price']); ?></div>
                            <p style="font-size: 12px; color: #a69f94; line-height: 1.5;"><?php echo esc_html($tier['desc']); ?></p>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- 3. Skin & Facial Deals Section -->
    <section id="facials" class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Radiant Skin Sanctuary</span>
                <h2 class="section-title">Clinical Facials & Glass Skin Rituals</h2>
                <p class="section-desc">Targeted treatments for acne, pigmentation, sun damage, and dehydrated skin.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php 
                $facial_deals = array_filter($deals, function($d) { return $d['category'] === 'facial'; });
                foreach ($facial_deals as $deal) : 
                ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- 4. Body Waxing Section -->
    <section id="waxing" class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Silky Body Waxing</span>
                <h2 class="section-title">Italian Rica & Sugar Waxing</h2>
                <p class="section-desc">Hygienic single-use waxing services leaving skin touchably smooth with minimal discomfort.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php 
                $wax_deals = array_filter($deals, function($d) { return $d['category'] === 'waxing'; });
                foreach ($wax_deals as $deal) : 
                ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- 5. Single Rate Menu (A La Carte) -->
    <section id="single-rates" class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container" style="max-width: 800px;">
            <div class="section-header">
                <span class="section-eyebrow">A La Carte Services</span>
                <h2 class="section-title">Single Rate Price List</h2>
                <p class="section-desc">Transparent individual rates for quick grooming and salon touch-ups.</p>
            </div>

            <div style="background: #111116; border: 1px solid #1f1d19; border-radius: 16px; padding: 24px 30px;">
                <?php foreach ($single_rates as $item) : ?>
                    <div style="display: flex; justify-content: space-between; align-items: center; padding: 12px 0; border-bottom: 1px solid rgba(255,255,255,0.05);">
                        <span style="color: #e5e0d8; font-size: 14px; font-weight: 500;"><?php echo esc_html($item['name']); ?></span>
                        <span style="color: #d4af37; font-weight: 700; font-size: 15px;"><?php echo esc_html($item['rate']); ?></span>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Package Builder & CTA -->
    <?php get_template_part('template-parts/package-builder'); ?>
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
