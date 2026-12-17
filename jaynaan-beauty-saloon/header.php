<?php
/**
 * Jaynaan Beauty Saloon - Header Template
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
$phone_clean = jaynaan_sanitize_phone($info['phone']);
?>
<!doctype html>
<html <?php language_attributes(); ?> class="scroll-smooth">
<head>
    <meta charset="<?php bloginfo('charset'); ?>" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <link rel="profile" href="https://gmpg.org/xfn/11" />
    <?php if ( ! has_site_icon() ) : ?>
        <link rel="icon" type="image/svg+xml" href="<?php echo esc_url( get_template_directory_uri() . '/favicon.svg' ); ?>" />
        <link rel="apple-touch-icon" href="<?php echo esc_url( get_template_directory_uri() . '/favicon.svg' ); ?>" />
    <?php endif; ?>
    <?php wp_head(); ?>
</head>

<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<div id="page" class="site-wrapper">
    <a class="skip-link screen-reader-text" href="#primary"><?php esc_html_e('Skip to content', 'jaynaan-beauty-saloon'); ?></a>

    <!-- Top Bar -->
    <div class="top-bar">
        <div class="container">
            <div class="top-bar-left">
                <a href="tel:<?php echo esc_attr($phone_clean); ?>">
                    <?php echo jaynaan_icon('phone', 'text-[#d4af37]'); ?>
                    <span><?php echo esc_html($info['phone_display']); ?></span>
                </a>
                <span class="desk-only" style="color:#2a251b;">|</span>
                <span class="desk-only" style="display:inline-flex; align-items:center; gap:6px;">
                    <?php echo jaynaan_icon('clock', 'text-[#d4af37]'); ?>
                    <span>Open 7 Days: 11:00 AM – 8:00 PM</span>
                </span>
            </div>
            <div class="top-bar-right">
                <a href="<?php echo esc_url($info['google_maps_url']); ?>" target="_blank" rel="noopener noreferrer">
                    <?php echo jaynaan_icon('map-pin', 'text-[#d4af37]'); ?>
                    <span><?php echo esc_html($info['area']); ?></span>
                </a>
                <span style="color:#2a251b;">|</span>
                <a href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" target="_blank" rel="noopener noreferrer" style="color:#25D366;">
                    <?php echo jaynaan_icon('whatsapp'); ?>
                    <span>WhatsApp</span>
                </a>
            </div>
        </div>
    </div>

    <!-- Main Navigation Bar -->
    <header id="masthead" class="site-header">
        <div class="main-nav-bar">
            <div class="container">
                <!-- Site Branding / Logo -->
                <div class="site-branding">
                    <?php if (has_custom_logo()) : ?>
                        <?php the_custom_logo(); ?>
                    <?php else : ?>
                        <a href="<?php echo esc_url(home_url('/')); ?>" rel="home" class="brand-text-wrapper">
                            <span class="brand-title gold-gradient-text"><?php echo esc_html($info['name']); ?></span>
                            <span class="brand-subtitle"><?php echo esc_html($info['subtitle']); ?></span>
                        </a>
                    <?php endif; ?>
                </div>

                <!-- Desktop Primary Navigation -->
                <nav id="site-navigation" class="primary-nav" aria-label="<?php esc_attr_e('Primary Menu', 'jaynaan-beauty-saloon'); ?>">
                    <?php
                    wp_nav_menu([
                        'theme_location' => 'primary',
                        'menu_class'     => 'primary-menu',
                        'container'      => false,
                        'fallback_cb'    => 'jaynaan_fallback_menu',
                        'depth'          => 2,
                    ]);
                    ?>
                </nav>

                <!-- Header Actions -->
                <div class="header-cta-actions">
                    <a href="tel:<?php echo esc_attr($phone_clean); ?>" class="gold-outline-btn desk-only" style="padding: 9px 20px; font-size: 13px;">
                        <?php echo jaynaan_icon('phone'); ?>
                        <span>Call</span>
                    </a>
                    
                    <a href="<?php echo esc_url(home_url('/book-appointment/')); ?>" class="gold-btn open-booking-modal" style="padding: 9px 22px; font-size: 13px;">
                        <?php echo jaynaan_icon('calendar'); ?>
                        <span>Book Now</span>
                    </a>

                    <!-- Mobile Menu Button -->
                    <button type="button" class="mobile-menu-toggle" aria-label="<?php esc_attr_e('Toggle Menu', 'jaynaan-beauty-saloon'); ?>">
                        <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
                            <line x1="3" y1="12" x2="21" y2="12"></line>
                            <line x1="3" y1="6" x2="21" y2="6"></line>
                            <line x1="3" y1="18" x2="21" y2="18"></line>
                        </svg>
                    </button>
                </div>
            </div>
        </div>
    </header>

    <!-- Mobile Drawer & Overlay -->
    <div class="mobile-drawer-overlay"></div>
    <aside class="mobile-drawer" aria-label="<?php esc_attr_e('Mobile Navigation', 'jaynaan-beauty-saloon'); ?>">
        <div class="mobile-drawer-header">
            <div>
                <div class="brand-title gold-gradient-text" style="font-size: 18px;"><?php echo esc_html($info['name']); ?></div>
                <div class="brand-subtitle" style="font-size: 9px;"><?php echo esc_html($info['slogan']); ?></div>
            </div>
            <button type="button" class="mobile-drawer-close" aria-label="<?php esc_attr_e('Close Menu', 'jaynaan-beauty-saloon'); ?>">&times;</button>
        </div>

        <nav class="mobile-nav-container">
            <?php
            wp_nav_menu([
                'theme_location' => 'primary',
                'menu_class'     => 'mobile-nav-menu',
                'container'      => false,
                'fallback_cb'    => 'jaynaan_fallback_menu',
            ]);
            ?>
        </nav>

        <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #1f1d19;">
            <a href="tel:<?php echo esc_attr($phone_clean); ?>" class="gold-outline-btn" style="width: 100%; margin-bottom: 12px; justify-content: center;">
                <?php echo jaynaan_icon('phone'); ?>
                <span>Call <?php echo esc_html($info['phone_display']); ?></span>
            </a>
            <a href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" target="_blank" rel="noopener noreferrer" class="whatsapp-btn-sm" style="width: 100%; justify-content: center; padding: 12px 20px; font-size: 14px;">
                <?php echo jaynaan_icon('whatsapp'); ?>
                <span>Instant WhatsApp Chat</span>
            </a>
        </div>
    </aside>
