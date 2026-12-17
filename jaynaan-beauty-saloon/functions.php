<?php
/**
 * Jaynaan Beauty Saloon - Main Theme Functions
 *
 * @package Jaynaan_Beauty_Saloon
 */

if (!defined('ABSPATH')) {
    exit;
}

define('JAYNAAN_THEME_VERSION', '1.0.0');
define('JAYNAAN_THEME_DIR', get_template_directory());
define('JAYNAAN_THEME_URI', get_template_directory_uri());

// Include Modules
require_once JAYNAAN_THEME_DIR . '/inc/salon-data.php';
require_once JAYNAAN_THEME_DIR . '/inc/security.php';
require_once JAYNAAN_THEME_DIR . '/inc/template-functions.php';
require_once JAYNAAN_THEME_DIR . '/inc/enqueue.php';
require_once JAYNAAN_THEME_DIR . '/inc/customizer.php';

/**
 * Theme Setup
 */
function jaynaan_theme_setup() {
    // Make theme available for translation
    load_theme_textdomain('jaynaan-beauty-saloon', JAYNAAN_THEME_DIR . '/languages');

    // Add default posts and comments RSS feed links to head
    add_theme_support('automatic-feed-links');

    // Let WordPress manage the document title
    add_theme_support('title-tag');

    // Enable support for Post Thumbnails on posts and pages
    add_theme_support('post-thumbnails');
    set_post_thumbnail_size(800, 600, true);
    add_image_size('jaynaan-card', 600, 450, true);
    add_image_size('jaynaan-hero', 1920, 1080, true);

    // Register Nav Menus
    register_nav_menus([
        'primary' => __('Primary Menu', 'jaynaan-beauty-saloon'),
        'footer'  => __('Footer Quick Links', 'jaynaan-beauty-saloon'),
    ]);

    // Switch default core markup to HTML5
    add_theme_support('html5', [
        'search-form',
        'comment-form',
        'comment-list',
        'gallery',
        'caption',
        'style',
        'script',
    ]);

    // Custom Logo Support
    add_theme_support('custom-logo', [
        'height'      => 80,
        'width'       => 280,
        'flex-height' => true,
        'flex-width'  => true,
        'header-text' => ['site-title', 'site-description'],
    ]);

    // Responsive Gutenberg Embeds and Wide Alignments
    add_theme_support('align-wide');
    add_theme_support('responsive-embeds');
}
add_action('after_setup_theme', 'jaynaan_theme_setup');

/**
 * Register Widget Areas
 */
function jaynaan_widgets_init() {
    register_sidebar([
        'name'          => __('Main Sidebar', 'jaynaan-beauty-saloon'),
        'id'            => 'sidebar-1',
        'description'   => __('Add widgets here to appear in your sidebar.', 'jaynaan-beauty-saloon'),
        'before_widget' => '<section id="%1$s" class="widget %2$s" style="background:#111116; border:1px solid #1f1d19; padding:24px; border-radius:12px; margin-bottom:24px;">',
        'after_widget'  => '</section>',
        'before_title'  => '<h3 class="widget-title font-serif" style="color:#d4af37; font-size:18px; margin-bottom:16px; border-bottom:1px solid #22201b; padding-bottom:8px;">',
        'after_title'   => '</h3>',
    ]);
}
add_action('widgets_init', 'jaynaan_widgets_init');

/**
 * Notice for Recommended Plugins (Admin)
 */
function jaynaan_admin_recommended_plugins_notice() {
    $screen = get_current_screen();
    if ($screen && $screen->id === 'themes') {
        ?>
        <div class="notice notice-info is-dismissible" style="border-left-color:#d4af37;">
            <p><strong><?php esc_html_e('Welcome to Jaynaan Beauty Saloon WordPress Theme!', 'jaynaan-beauty-saloon'); ?></strong></p>
            <p><?php esc_html_e('For enhanced appointment forms, booking, and search engine optimization, we recommend installing:', 'jaynaan-beauty-saloon'); ?>
                <em>Contact Form 7</em> or <em>WPForms</em>, <em>Amelia Booking</em>, and <em>Rank Math SEO</em>.
            </p>
        </div>
        <?php
    }
}
add_action('admin_notices', 'jaynaan_admin_recommended_plugins_notice');
