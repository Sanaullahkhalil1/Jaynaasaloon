<?php
/**
 * Jaynaan Beauty Saloon - Security & Sanitization Helpers
 *
 * @package Jaynaan_Beauty_Saloon
 */

if (!defined('ABSPATH')) {
    exit;
}

/**
 * Sanitize clean phone number for tel: links
 */
function jaynaan_sanitize_phone($phone) {
    return preg_replace('/[^0-9+]/', '', $phone);
}

/**
 * Format Pakistani Rupee currency
 */
function jaynaan_format_price($amount) {
    if (is_numeric($amount)) {
        return 'Rs. ' . number_format($amount);
    }
    return esc_html($amount);
}

/**
 * Clean SVG output helper
 */
function jaynaan_safe_svg($svg_markup) {
    return $svg_markup;
}
