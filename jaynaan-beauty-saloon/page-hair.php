<?php
/**
 * Template Name: Hair Couture & Aesthetics
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$hair_services = jaynaan_get_hair_services();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Hair Couture & Restoration</span>
            <h1 class="page-banner-title">Keratin, Balayage & Hair Artistry</h1>
            <p class="page-banner-desc">
                From Japanese permanent rebonding to sun-kissed ombre balayage and deep cellular botox reconstruction, transform your crown at Peshawar’s premier salon.
            </p>
        </div>
    </section>

    <!-- Services Grid -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Hair Treatments</span>
                <h2 class="section-title">Signature Hair Menu & Rates</h2>
                <p class="section-desc">Our certified senior colorists customize every formula for your exact hair texture, length, and porosity.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($hair_services as $srv) : ?>
                    <?php get_template_part('template-parts/service-card', null, ['service' => $srv]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Interactive Before / After Transformation Slider -->
    <?php get_template_part('template-parts/before-after'); ?>

    <!-- Hair Treatment FAQ -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container" style="max-width: 800px;">
            <div class="section-header">
                <span class="section-eyebrow">Hair FAQs</span>
                <h2 class="section-title">Common Questions About Hair Treatments</h2>
            </div>

            <div class="faq-list">
                <div class="faq-item active">
                    <button type="button" class="faq-question">
                        <span>How long does Keratin or Rebonding last?</span>
                        <span class="faq-toggle-icon">+</span>
                    </button>
                    <div class="faq-answer">
                        <div class="faq-answer-inner">
                            With proper sulfate-free shampoo aftercare, our Japanese and Brazilian Keratin treatments last between 4 to 6 months, while Rebonding permanently straightens the treated hair until new regrowth appears.
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button type="button" class="faq-question">
                        <span>Will Balayage or Highlights damage my hair?</span>
                        <span class="faq-toggle-icon">+</span>
                    </button>
                    <div class="faq-answer">
                        <div class="faq-answer-inner">
                            We use gentle Plex bond-building technology and imported ammonia-free lighteners (L’Oreal and Keune) to protect the hair’s internal fiber and retain moisture and shine.
                        </div>
                    </div>
                </div>

                <div class="faq-item">
                    <button type="button" class="faq-question">
                        <span>What is the difference between Hair Botox and Keratin?</span>
                        <span class="faq-toggle-icon">+</span>
                    </button>
                    <div class="faq-answer">
                        <div class="faq-answer-inner">
                            Hair Keratin primarily focuses on intense straightening and frizz elimination. Hair Botox is a deep anti-aging and repairing treatment that fills in damaged split ends and restores moisture without changing your natural curl pattern unless desired.
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </section>

    <!-- Final Booking CTA -->
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
