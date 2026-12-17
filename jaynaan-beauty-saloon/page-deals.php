<?php
/**
 * Template Name: Salon Deals & Special Combos
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$deals = jaynaan_get_deals();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">High Value Luxury Combos</span>
            <h1 class="page-banner-title">Special Deals & Promotions</h1>
            <p class="page-banner-desc">
                Save significantly with our carefully curated salon deals combining luxury facials, hair revivals, and body pampering in Peshawar.
            </p>
        </div>
    </section>

    <!-- Animated Deals Marquee -->
    <?php get_template_part('template-parts/marquee'); ?>

    <!-- Deals Grid with Interactive Category Tabs -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">All Current Promotions</span>
                <h2 class="section-title">Explore Deals 01 through 14</h2>
                <p class="section-desc">Click any deal to book via WhatsApp or reserve directly with our reception.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($deals as $deal) : ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Interactive Custom Package Builder -->
    <?php get_template_part('template-parts/package-builder'); ?>

    <!-- Final CTA -->
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
