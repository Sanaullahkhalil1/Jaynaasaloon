<?php
/**
 * Template Name: About Jaynaan Beauty Saloon
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
$interior_img = jaynaan_asset_url('luxury_salon_studio_1788246154073.jpg');
$hygiene_img  = jaynaan_asset_url('salon_hygiene_sterilization_1788246187796.jpg');
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Our Legacy & Philosophy</span>
            <h1 class="page-banner-title">Peshawar’s Royal Beauty Haven</h1>
            <p class="page-banner-desc">
                Dedicated to exceptional artistry, personalized bridal care, and uncompromising medical-grade hygiene in University Town.
            </p>
        </div>
    </section>

    <!-- Brand Story Section -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 40px; align-items: center;">
                <div>
                    <span class="section-eyebrow">The Jaynaan Story</span>
                    <h2 class="font-serif gold-gradient-text" style="font-size: 32px; margin-bottom: 20px; line-height: 1.2;">
                        Where Artistry Honors Tradition & Modern Glamour
                    </h2>
                    <p style="font-size: 15px; color: #a69f94; line-height: 1.8; margin-bottom: 16px;">
                        Founded on the belief that beauty is an empowering form of personal expression, <strong>Jaynaan Beauty Saloon</strong> has grown to become one of Peshawar’s most sought-after destinations for brides and modern women.
                    </p>
                    <p style="font-size: 15px; color: #a69f94; line-height: 1.8; margin-bottom: 24px;">
                        Located at Iqra Chowk near Men’s Duplex on Chinar Road, University Town, our salon combines timeless Pashtun hospitality with international salon standards. From our certified Hydra Facial machinery to imported European color laboratories, we leave no stone unturned in perfecting your experience.
                    </p>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 20px; border-top: 1px solid #1f1d19; padding-top: 24px;">
                        <div>
                            <div class="font-serif gold-gradient-text" style="font-size: 32px; font-weight: 700;">12+</div>
                            <div style="font-size: 13px; color: #a69f94;">Years Perfecting Bridal Artistry</div>
                        </div>
                        <div>
                            <div class="font-serif gold-gradient-text" style="font-size: 32px; font-weight: 700;">100%</div>
                            <div style="font-size: 13px; color: #a69f94;">Authentic Imported Products</div>
                        </div>
                    </div>
                </div>

                <div style="position: relative;">
                    <div style="border: 2px solid #d4af37; border-radius: 16px; overflow: hidden; box-shadow: 0 20px 40px rgba(0,0,0,0.8);">
                        <img src="<?php echo esc_url($interior_img); ?>" alt="Jaynaan Salon Interior" loading="lazy" style="width: 100%; height: 420px; object-fit: cover;">
                    </div>
                    <div style="position: absolute; -bottom: 20px; -left: 20px; background: #111116; border: 1px solid #d4af37; padding: 16px 24px; border-radius: 12px; box-shadow: 0 10px 30px rgba(0,0,0,0.6);">
                        <strong style="color: #fff; font-size: 14px; display: block;">University Town Sanctuary</strong>
                        <span style="font-size: 12px; color: #d4af37;">Private Suites & VIP Comfort</span>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Hygiene Standards -->
    <?php get_template_part('template-parts/salon-tour'); ?>

    <!-- Testimonials -->
    <?php get_template_part('template-parts/testimonial'); ?>

    <!-- Final CTA -->
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
