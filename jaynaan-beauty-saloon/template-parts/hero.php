<?php
/**
 * Template Part: Hero Section
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
$phone_clean = jaynaan_sanitize_phone($info['phone']);
$hero_badge = get_theme_mod('jaynaan_hero_badge', 'PESHAWAR’S PREMIER LUXURY SALON & BRIDAL STUDIO');
$hero_title = get_theme_mod('jaynaan_hero_title', 'Where Elegance Meets Royal Artistry');
$hero_subtitle = get_theme_mod('jaynaan_hero_subtitle', 'Peshawar’s most trusted luxury haven for signature bridal transformations, Korean glass skin facials, and couture hair artistry in University Town.');
$hero_img = jaynaan_asset_url('salon_hero_interior_1788172774324.jpg');
?>

<section id="hero-section" class="hero-section">
    <div class="hero-bg-overlay" style="background-image: url('<?php echo esc_url($hero_img); ?>');"></div>
    <div class="hero-gradient-mask"></div>

    <div class="container">
        <div class="hero-content">
            <div class="hero-badge">
                <?php echo jaynaan_icon('sparkles', 'text-[#d4af37]'); ?>
                <span><?php echo esc_html($hero_badge); ?></span>
            </div>

            <h1 class="hero-title">
                <?php echo esc_html($hero_title); ?>
            </h1>

            <p class="hero-subtitle">
                <?php echo esc_html($hero_subtitle); ?>
            </p>

            <div class="hero-actions">
                <a href="<?php echo esc_url(home_url('/book-appointment/')); ?>" class="gold-btn open-booking-modal">
                    <?php echo jaynaan_icon('calendar'); ?>
                    <span>Book Appointment</span>
                </a>
                
                <a href="<?php echo esc_url(home_url('/deals/')); ?>" class="gold-outline-btn">
                    <span>Explore Deals & Packages</span>
                    <?php echo jaynaan_icon('arrow-right'); ?>
                </a>

                <a href="tel:<?php echo esc_attr($phone_clean); ?>" class="gold-outline-btn" style="border-color: rgba(255,255,255,0.15); color: #fff;">
                    <?php echo jaynaan_icon('phone'); ?>
                    <span><?php echo esc_html($info['phone_display']); ?></span>
                </a>
            </div>

            <!-- Stats -->
            <div class="hero-stats-row">
                <div class="hero-stat-item">
                    <div class="stat-num">12+</div>
                    <div class="stat-label">Years of Bridal Artistry</div>
                </div>
                <div class="hero-stat-item">
                    <div class="stat-num">15K+</div>
                    <div class="stat-label">Happy Brides & Clients</div>
                </div>
                <div class="hero-stat-item">
                    <div class="stat-num">4.9 ★</div>
                    <div class="stat-label">Verified Client Reviews</div>
                </div>
            </div>
        </div>
    </div>
</section>
