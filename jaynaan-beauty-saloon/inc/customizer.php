<?php
/**
 * Jaynaan Beauty Saloon - Theme Customizer
 *
 * @package Jaynaan_Beauty_Saloon
 */

if (!defined('ABSPATH')) {
    exit;
}

function jaynaan_customize_register($wp_customize) {
    // Section: Salon Business Information
    $wp_customize->add_section('jaynaan_business_info', [
        'title'       => __('Jaynaan Business Details', 'jaynaan-beauty-saloon'),
        'description' => __('Manage contact numbers, address, WhatsApp, and salon hours.', 'jaynaan-beauty-saloon'),
        'priority'    => 25,
    ]);

    // Business Name
    $wp_customize->add_setting('jaynaan_business_name', [
        'default'           => 'Jaynaan Beauty Saloon',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_business_name', [
        'label'    => __('Business Name', 'jaynaan-beauty-saloon'),
        'section'  => 'jaynaan_business_info',
        'type'     => 'text',
    ]);

    // Business Slogan
    $wp_customize->add_setting('jaynaan_business_slogan', [
        'default'           => 'Beauty is Our Passion',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_business_slogan', [
        'label'    => __('Salon Slogan', 'jaynaan-beauty-saloon'),
        'section'  => 'jaynaan_business_info',
        'type'     => 'text',
    ]);

    // Primary Phone Number
    $wp_customize->add_setting('jaynaan_phone', [
        'default'           => '03092187036',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_phone', [
        'label'    => __('Primary Phone (Call Now)', 'jaynaan-beauty-saloon'),
        'section'  => 'jaynaan_business_info',
        'type'     => 'text',
    ]);

    // WhatsApp Number (format 923092187036)
    $wp_customize->add_setting('jaynaan_whatsapp', [
        'default'           => '923092187036',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_whatsapp', [
        'label'       => __('WhatsApp Number (e.g. 923092187036)', 'jaynaan-beauty-saloon'),
        'description' => __('Used for instant WhatsApp booking links across the site.', 'jaynaan-beauty-saloon'),
        'section'     => 'jaynaan_business_info',
        'type'        => 'text',
    ]);

    // Address
    $wp_customize->add_setting('jaynaan_address', [
        'default'           => 'Iqra Chowk, Near Men’s Duplex, Chinar Road, University Rd, University Town, Peshawar, 25120, Pakistan',
        'sanitize_callback' => 'sanitize_textarea_field',
    ]);
    $wp_customize->add_control('jaynaan_address', [
        'label'    => __('Physical Salon Address', 'jaynaan-beauty-saloon'),
        'section'  => 'jaynaan_business_info',
        'type'     => 'textarea',
    ]);

    // Google Maps Link
    $wp_customize->add_setting('jaynaan_maps_url', [
        'default'           => 'https://maps.app.goo.gl/7afhFUFCos6dQBEj8',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_maps_url', [
        'label'    => __('Google Business Profile / Maps Link', 'jaynaan-beauty-saloon'),
        'section'  => 'jaynaan_business_info',
        'type'     => 'url',
    ]);

    // Google Maps Embed URL
    $wp_customize->add_setting('jaynaan_embed_map_url', [
        'default'           => 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3307.8344799863756!2d71.4921!3d34.0041!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMzTCsDAwJzE0LjgiTiA3McKwMjknMzEuNiJF!5e0!3m2!1sen!2spk!4v1620000000000!5m2!1sen!2spk',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_embed_map_url', [
        'label'       => __('Google Maps Embed Iframe URL', 'jaynaan-beauty-saloon'),
        'description' => __('Paste the iframe src URL from Google Maps Embed.', 'jaynaan-beauty-saloon'),
        'section'     => 'jaynaan_business_info',
        'type'        => 'url',
    ]);

    // Section: Social Media
    $wp_customize->add_section('jaynaan_social_links', [
        'title'    => __('Social Media Profiles', 'jaynaan-beauty-saloon'),
        'priority' => 30,
    ]);

    $wp_customize->add_setting('jaynaan_instagram', [
        'default'           => 'https://www.instagram.com/jaynaanbeautysaloonnmakeup/',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_instagram', [
        'label'   => __('Instagram URL', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_social_links',
        'type'    => 'url',
    ]);

    $wp_customize->add_setting('jaynaan_facebook', [
        'default'           => 'https://web.facebook.com/jaynaansbeautysaloon/photos',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_facebook', [
        'label'   => __('Facebook URL', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_social_links',
        'type'    => 'url',
    ]);

    $wp_customize->add_setting('jaynaan_tiktok', [
        'default'           => '',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_tiktok', [
        'label'   => __('TikTok URL (Optional)', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_social_links',
        'type'    => 'url',
    ]);

    $wp_customize->add_setting('jaynaan_youtube', [
        'default'           => '',
        'sanitize_callback' => 'esc_url_raw',
    ]);
    $wp_customize->add_control('jaynaan_youtube', [
        'label'   => __('YouTube URL (Optional)', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_social_links',
        'type'    => 'url',
    ]);

    // Section: Homepage Hero Content
    $wp_customize->add_section('jaynaan_hero_section', [
        'title'    => __('Homepage Hero Section', 'jaynaan-beauty-saloon'),
        'priority' => 35,
    ]);

    $wp_customize->add_setting('jaynaan_hero_badge', [
        'default'           => 'PESHAWAR’S PREMIER LUXURY SALON & BRIDAL STUDIO',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_hero_badge', [
        'label'   => __('Hero Badge', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_hero_section',
        'type'    => 'text',
    ]);

    $wp_customize->add_setting('jaynaan_hero_title', [
        'default'           => 'Where Elegance Meets Royal Artistry',
        'sanitize_callback' => 'sanitize_text_field',
    ]);
    $wp_customize->add_control('jaynaan_hero_title', [
        'label'   => __('Hero Headline', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_hero_section',
        'type'    => 'text',
    ]);

    $wp_customize->add_setting('jaynaan_hero_subtitle', [
        'default'           => 'Peshawar’s most trusted luxury haven for signature bridal transformations, Korean glass skin facials, and couture hair artistry in University Town.',
        'sanitize_callback' => 'sanitize_textarea_field',
    ]);
    $wp_customize->add_control('jaynaan_hero_subtitle', [
        'label'   => __('Hero Subtitle', 'jaynaan-beauty-saloon'),
        'section' => 'jaynaan_hero_section',
        'type'    => 'textarea',
    ]);
}
add_action('customize_register', 'jaynaan_customize_register');
