<?php
/**
 * Template Part: Appointment CTA Banner
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
$phone_clean = jaynaan_sanitize_phone($info['phone']);
?>

<section class="section-py" style="background: radial-gradient(circle at center, #1a150c 0%, #08080a 100%); border-top: 1px solid #2a2215; text-align: center;">
    <div class="container" style="max-width: 800px;">
        <span class="section-eyebrow">Experience Royal Pampering</span>
        <h2 class="section-title gold-gradient-text" style="font-size: 36px; margin-bottom: 16px;">
            Reserve Your Appointment Today
        </h2>
        <p class="section-desc" style="font-size: 16px; margin-bottom: 30px;">
            Whether preparing for your dream wedding or revitalizing your skin and hair, our specialists in University Town, Peshawar are ready to pamper you.
        </p>

        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 16px;">
            <a href="<?php echo esc_url(home_url('/book-appointment/')); ?>" class="gold-btn open-booking-modal" style="padding: 14px 32px; font-size: 15px;">
                <?php echo jaynaan_icon('calendar'); ?>
                <span>Book Appointment Online</span>
            </a>

            <a href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" target="_blank" rel="noopener noreferrer" class="whatsapp-btn-sm" style="padding: 14px 28px; font-size: 15px;">
                <?php echo jaynaan_icon('whatsapp'); ?>
                <span>Instant WhatsApp Chat</span>
            </a>

            <a href="tel:<?php echo esc_attr($phone_clean); ?>" class="gold-outline-btn" style="padding: 14px 28px; font-size: 15px;">
                <?php echo jaynaan_icon('phone'); ?>
                <span>Call <?php echo esc_html($info['phone_display']); ?></span>
            </a>
        </div>
    </div>
</section>
