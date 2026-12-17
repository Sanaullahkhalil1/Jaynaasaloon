<?php
/**
 * Template Name: Silky Body Waxing & Grooming
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$deals = jaynaan_get_deals();
$wax_deals = array_filter($deals, function($d) {
    return $d['category'] === 'waxing';
});
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Gentle & Silky Hair Removal</span>
            <h1 class="page-banner-title">Italian Rica & Sugar Waxing</h1>
            <p class="page-banner-desc">
                Experience pain-minimized body waxing using authentic Italian liposoluble Rica wax and traditional gentle sugar paste. 100% hygienic single-use strips and spatulas.
            </p>
        </div>
    </section>

    <!-- Wax Deals Grid -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div class="section-header">
                <span class="section-eyebrow">Waxing Combos</span>
                <h2 class="section-title">Body Waxing Packages & Deals</h2>
                <p class="section-desc">Choose from full body luxury sessions or targeted quick grooming combos.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 24px;">
                <?php foreach ($wax_deals as $deal) : ?>
                    <?php get_template_part('template-parts/deal-card', null, ['deal' => $deal]); ?>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Rica vs Sugar Comparison -->
    <section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
        <div class="container" style="max-width: 900px;">
            <div class="section-header">
                <span class="section-eyebrow">Formula Comparison</span>
                <h2 class="section-title">Rica Wax vs. Sugar Wax</h2>
                <p class="section-desc">Understand which formula is ideal for your skin sensitivity and hair thickness.</p>
            </div>

            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;">
                <div style="background: #111116; border: 1px solid #d4af37; padding: 30px; border-radius: 16px;">
                    <span class="section-eyebrow" style="color: #d4af37;">Premium Italian Choice</span>
                    <h3 class="font-serif" style="color: #fff; font-size: 22px; margin-bottom: 14px;">Italian Rica Wax</h3>
                    <ul style="list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-direction: column; gap: 10px; font-size: 14px; color: #a69f94;">
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>100% Colophony-free (zero allergic reactions)</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Grips even the shortest stubble from the root</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Infused with vegetable oils to nourish sensitive skin</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Results last up to 4–5 weeks</span>
                        </li>
                    </ul>
                    <div style="color: #d4af37; font-weight: 700; font-size: 16px;">Full Body: Rs. 4,000</div>
                </div>

                <div style="background: #111116; border: 1px solid #1f1d19; padding: 30px; border-radius: 16px;">
                    <span class="section-eyebrow">Natural Traditional Choice</span>
                    <h3 class="font-serif" style="color: #fff; font-size: 22px; margin-bottom: 14px;">Organic Sugar Wax</h3>
                    <ul style="list-style: none; padding: 0; margin: 0 0 20px; display: flex; flex-direction: column; gap: 10px; font-size: 14px; color: #a69f94;">
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>100% natural lemon and sugar formulation</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Water-soluble and washes away cleanly</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Budget-friendly regular maintenance</span>
                        </li>
                        <li style="display: flex; gap: 10px; align-items: center;">
                            <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                            <span>Results last up to 3 weeks</span>
                        </li>
                    </ul>
                    <div style="color: #d4af37; font-weight: 700; font-size: 16px;">Full Body: Rs. 2,500</div>
                </div>
            </div>
        </div>
    </section>

    <!-- Hygiene & CTA -->
    <?php get_template_part('template-parts/salon-tour'); ?>
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
