<?php
/**
 * Template Name: Client Portfolio & Gallery
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$gallery = jaynaan_get_gallery();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Visual Excellence</span>
            <h1 class="page-banner-title">Our Work & Salon Atmosphere</h1>
            <p class="page-banner-desc">
                Browse our real bride portfolio, dimensional hair transformations, and serene salon suites in University Town, Peshawar.
            </p>
        </div>
    </section>

    <!-- Gallery Grid with Interactive Filter -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <!-- Filter Buttons -->
            <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 10px; margin-bottom: 36px;">
                <button type="button" class="gallery-filter-btn gold-btn" data-filter="all" style="padding: 8px 20px; font-size: 13px;">All Work</button>
                <button type="button" class="gallery-filter-btn gold-outline-btn" data-filter="bridal" style="padding: 8px 20px; font-size: 13px;">Bridal Glamour</button>
                <button type="button" class="gallery-filter-btn gold-outline-btn" data-filter="hair" style="padding: 8px 20px; font-size: 13px;">Hair Couture</button>
                <button type="button" class="gallery-filter-btn gold-outline-btn" data-filter="facial" style="padding: 8px 20px; font-size: 13px;">Facial Glow</button>
                <button type="button" class="gallery-filter-btn gold-outline-btn" data-filter="salon" style="padding: 8px 20px; font-size: 13px;">Salon Suites</button>
            </div>

            <!-- Gallery Items Grid -->
            <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 20px;">
                <?php foreach ($gallery as $item) : ?>
                    <div 
                        class="gallery-grid-item salon-card" 
                        data-category="<?php echo esc_attr($item['category']); ?>" 
                        data-title="<?php echo esc_attr($item['title']); ?>"
                        style="cursor: pointer; position: relative; overflow: hidden; border-radius: 12px; height: 320px;"
                    >
                        <img 
                            src="<?php echo esc_url($item['image']); ?>" 
                            alt="<?php echo esc_attr($item['title']); ?>" 
                            loading="lazy" 
                            style="width: 100%; height: 100%; object-fit: cover; transition: transform 0.6s ease;"
                            onmouseover="this.style.transform='scale(1.08)'"
                            onmouseout="this.style.transform='scale(1.0)'"
                        >
                        <div style="position: absolute; inset: 0; background: linear-gradient(to top, rgba(0,0,0,0.85) 0%, transparent 60%); display: flex; align-items: flex-end; padding: 20px;">
                            <div>
                                <span style="font-size: 11px; color: #d4af37; text-transform: uppercase; font-weight: 700; letter-spacing: 0.1em; display: block; margin-bottom: 2px;">
                                    <?php echo esc_html(ucfirst($item['category'])); ?>
                                </span>
                                <h3 style="color: #fff; font-size: 16px; margin: 0; font-family: var(--font-serif);"><?php echo esc_html($item['title']); ?></h3>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </section>

    <!-- Interactive Before / After Comparison -->
    <?php get_template_part('template-parts/before-after'); ?>

    <!-- Booking CTA -->
    <?php get_template_part('template-parts/cta'); ?>

</main>

<?php
get_footer();
