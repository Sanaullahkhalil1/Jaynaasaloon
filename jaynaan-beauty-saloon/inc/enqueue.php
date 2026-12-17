<?php
/**
 * Jaynaan Beauty Saloon - Asset Enqueueing
 *
 * @package Jaynaan_Beauty_Saloon
 */

if (!defined('ABSPATH')) {
    exit;
}

function jaynaan_enqueue_scripts() {
    // 1. Google Fonts
    wp_enqueue_style(
        'jaynaan-google-fonts',
        'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,600&family=Great+Vibes&family=Montserrat:ital,wght@0,300;0,400;0,500;0,600;0,700;1,400&family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,800;1,400;1,600&display=swap',
        [],
        null
    );

    // 2. Main Theme Stylesheet
    wp_enqueue_style(
        'jaynaan-theme-style',
        get_template_directory_uri() . '/assets/css/theme.css',
        [],
        '1.0.0'
    );

    // 3. WordPress Core style.css
    wp_enqueue_style(
        'jaynaan-main-style',
        get_stylesheet_uri(),
        ['jaynaan-theme-style'],
        '1.0.0'
    );

    // 4. Main JavaScript Controller
    wp_enqueue_script(
        'jaynaan-main-script',
        get_template_directory_uri() . '/assets/js/main.js',
        [],
        '1.0.0',
        true
    );

    // 5. Localize Script with Customizer / Salon Data
    $info = jaynaan_get_salon_info();
    wp_localize_script('jaynaan-main-script', 'jaynaanData', [
        'ajaxUrl'   => admin_url('admin-ajax.php'),
        'nonce'     => wp_create_nonce('jaynaan_nonce'),
        'whatsapp'  => $info['whatsapp'],
        'phone'     => $info['phone'],
        'salonName' => $info['name'],
    ]);

    // 6. Comments reply script if needed
    if (is_singular() && comments_open() && get_option('thread_comments')) {
        wp_enqueue_script('comment-reply');
    }
}
add_action('wp_enqueue_scripts', 'jaynaan_enqueue_scripts');
