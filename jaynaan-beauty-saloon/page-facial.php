<?php
/**
 * Template Name: Clinical Facials & Skin Radiance
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$deals = jaynaan_get_deals();
$facial_deals = array_filter($deals, function($d) {
    return $d['category'] === 'facial';
});
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Advanced Skin Science</span>
            <h1 class="page-banner-title">Clinical Facials & Glass Skin Radiance</h1>
            <p class="page-banner-desc">
                Achieve poreless, luminous, and crystal-clear skin with our medical-grade Hydra Facial machinery, organic Korean rituals, and antioxidant glutathione infusions.
            </p>
        </div>
    </section>

    <!-- Facials Grid -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Targeted Solutions</span>
                <h2 class="section-title">Facial Therapies & Pricing</h2>
                <p class="section-desc">Each facial includes professional double cleansing, ultrasonic extraction, custom mask, and lymphatic massage.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($facial_deals as $deal) : ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- The 6-Step Hydra Facial Breakdown -->
    <section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Machine Technology</span>
                <h2 class="section-title">The Certified Hydra Facial Process</h2>
                <p class="section-desc">Our certified aesthetic machine performs multi-step vortex hydro-dermabrasion.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px;">
                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">01</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">Vortex Cleansing</strong>
                    <p style="font-size: 13px; color: #a69f94;">Removes dead skin cells and surface sebum to uncover fresh, healthy skin layer.</p>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">02</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">Gentle Chemical Peel</strong>
                    <p style="font-size: 13px; color: #a69f94;">Loosens deep dirt and debris from pores without stinging or post-treatment redness.</p>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">03</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">Vacuum Extraction</strong>
                    <p style="font-size: 13px; color: #a69f94;">Painlessly extracts stubborn blackheads, whiteheads, and impurities from the T-zone.</p>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">04</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">Ultrasound Infusion</strong>
                    <p style="font-size: 13px; color: #a69f94;">Pushes hyaluronic acid, peptides, and collagen deep into the dermis for lasting moisture.</p>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">05</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">Cryo Cold Hammer</strong>
                    <p style="font-size: 13px; color: #a69f94;">Instantly shrinks and seals open pores, calms redness, and locks in serums.</p>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 24px; border-radius: 12px;">
                    <div style="color: #d4af37; font-weight: 700; font-size: 20px; margin-bottom: 8px;">06</div>
                    <strong style="color: #fff; font-size: 16px; display: block; margin-bottom: 6px;">LED Phototherapy</strong>
                    <p style="font-size: 13px; color: #a69f94;">Red and blue light waves stimulate new collagen and eliminate acne-causing bacteria.</p>
                </div>
            </div>
        </div>
    </section>

    <!-- Quiz & CTA -->
    <?php get_template_part('template-parts/treatment-quiz'); ?>
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
