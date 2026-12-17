<?php
/**
 * Template Name: Bridal & Makeup Studio
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$makeup_packages = jaynaan_get_makeup_packages();
$bridal_tiers = jaynaan_get_bridal_tiers();
$info = jaynaan_get_salon_info();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">The Royal Bridal Sanctuary</span>
            <h1 class="page-banner-title">Barat, Valima & Event Makeup</h1>
            <p class="page-banner-desc">
                Step into your unforgettable wedding day with iconic waterproof HD base, flawless eye artistry, and private VIP suite luxury in Peshawar.
            </p>
        </div>
    </section>

    <!-- Packages Grid -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Signature Bridal Packages</span>
                <h2 class="section-title">Barat & Valima Master Suites</h2>
                <p class="section-desc">Each package is inclusive of HD waterproof base, 3D mink lashes, jewelry & dupatta styling.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px; margin-bottom: 40px;">
                <?php foreach ($makeup_packages as $pkg) : ?>
                    <?php get_template_part('template-parts/service-card', null, ['service' => $pkg]); ?>
                <?php endforeach; ?>
            </div>

            <!-- Bridal Tiers Strip -->
            <div style="background-color: #0c0c10; border: 1px solid #d4af37; border-radius: 16px; padding: 36px 30px;">
                <span class="section-eyebrow" style="text-align: center; display: block;">Flexible Bridal Tiers</span>
                <h3 class="font-serif gold-gradient-text" style="font-size: 26px; text-align: center; margin-bottom: 8px;">
                    Select Your Bridal Level
                </h3>
                <p style="text-align: center; color: #a69f94; font-size: 14px; margin-bottom: 28px;">
                    Tailored options designed to fit every bride's aesthetic and budget without compromising on quality.
                </p>

                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 20px;">
                    <?php foreach ($bridal_tiers as $tier) : ?>
                        <div style="background: rgba(255,255,255,0.02); border: 1px solid #1f1d19; padding: 24px; border-radius: 12px; text-align: center;">
                            <h4 style="color: #fff; font-size: 18px; margin-bottom: 8px;"><?php echo esc_html($tier['tier']); ?></h4>
                            <div class="font-serif gold-gradient-text" style="font-size: 24px; font-weight: 700; margin-bottom: 12px;"><?php echo esc_html($tier['price']); ?></div>
                            <p style="font-size: 13px; color: #a69f94; line-height: 1.6; margin-bottom: 16px;"><?php echo esc_html($tier['desc']); ?></p>
                            <a 
                                href="<?php echo esc_url(home_url('/book-appointment/')); ?>" 
                                class="gold-outline-btn open-booking-modal" 
                                data-service="<?php echo esc_attr($tier['tier']); ?>"
                                style="font-size: 12px; padding: 8px 16px; width: 100%; justify-content: center;"
                            >
                                Book Tier
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </section>

    <!-- Pre-Bridal Skin Prep Timeline -->
    <section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container" style="max-width: 800px;">
            <div class="section-header">
                <span class="section-eyebrow">Bridal Beauty Guide</span>
                <h2 class="section-title">The Bridal Preparation Timeline</h2>
                <p class="section-desc">Follow our recommended schedule to ensure your skin and hair are at their radiant peak for your big day.</p>
            </div>

            <div style="display: flex; flex-direction: column; gap: 20px;">
                <div style="display: flex; gap: 16px; background: #111116; border: 1px solid #1f1d19; padding: 20px; border-radius: 12px;">
                    <div style="background: #d4af37; color: #000; font-weight: 700; font-size: 14px; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">4 W</div>
                    <div>
                        <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 4px;">4 Weeks Before: Hair Transformation & First Facial</strong>
                        <p style="font-size: 13px; color: #a69f94; line-height: 1.6;">Schedule your Balayage color refresh, Keratin smoothing, and initial Korean Glass Skin facial to allow skin cellular turnover.</p>
                    </div>
                </div>

                <div style="display: flex; gap: 16px; background: #111116; border: 1px solid #1f1d19; padding: 20px; border-radius: 12px;">
                    <div style="background: #d4af37; color: #000; font-weight: 700; font-size: 14px; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">2 W</div>
                    <div>
                        <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 4px;">2 Weeks Before: Hydra Facial Machine Therapy</strong>
                        <p style="font-size: 13px; color: #a69f94; line-height: 1.6;">Deep pore vacuum extraction and ultrasonic serum infusion to clear congestion and ensure velvet texture for makeup adhesion.</p>
                    </div>
                </div>

                <div style="display: flex; gap: 16px; background: #111116; border: 1px solid #1f1d19; padding: 20px; border-radius: 12px;">
                    <div style="background: #d4af37; color: #000; font-weight: 700; font-size: 14px; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">2 D</div>
                    <div>
                        <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 4px;">2-3 Days Before: Full Body Rica Waxing & Mani-Pedi</strong>
                        <p style="font-size: 13px; color: #a69f94; line-height: 1.6;">Italian Rica waxing for silky smooth limbs, eyebrow shaping, and whitening manicure & pedicure pampering.</p>
                    </div>
                </div>

                <div style="display: flex; gap: 16px; background: #111116; border: 1px solid #1f1d19; padding: 20px; border-radius: 12px;">
                    <div style="background: #d4af37; color: #000; font-weight: 700; font-size: 14px; width: 44px; height: 44px; border-radius: 50%; display: flex; align-items: center; justify-content: center; flex-shrink: 0;">DAY</div>
                    <div>
                        <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 4px;">Wedding Day: VIP Bridal Suite Glamour</strong>
                        <p style="font-size: 13px; color: #a69f94; line-height: 1.6;">Relax in your private suite while our senior artist and hairstylist drape you in waterproof bridal perfection.</p>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Testimonials & CTA -->
    <?php get_template_part('template-parts/testimonial'); ?>
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
