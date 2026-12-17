<?php
/**
 * Template Part: Deal Card
 * Expects $args containing deal data.
 *
 * @package Jaynaan_Beauty_Saloon
 */

$deal = isset($args['deal']) ? $args['deal'] : null;
if (!$deal) return;

$info = jaynaan_get_salon_info();
$wa_phone = $info['whatsapp'];
$wa_text = 'Hello Jaynaan Beauty Saloon, I want to book ' . $deal['title'] . ' (' . $deal['code'] . ' - ' . jaynaan_format_price($deal['price']) . ')';
$wa_url = 'https://wa.me/' . esc_attr($wa_phone) . '?text=' . rawurlencode($wa_text);
?>

<div class="salon-card gold-card-hover" data-category="<?php echo esc_attr($deal['category']); ?>">
    <div class="card-img-wrapper">
        <img 
            src="<?php echo esc_url($deal['image']); ?>" 
            alt="<?php echo esc_attr($deal['title']); ?>" 
            loading="lazy" 
            class="<?php echo esc_attr(isset($deal['image_pos']) ? $deal['image_pos'] : 'object-center'); ?>"
        >
        <span class="card-tag"><?php echo esc_html($deal['code']); ?></span>
        <?php if (!empty($deal['popular'])) : ?>
            <span class="card-popular-badge">★ Popular</span>
        <?php endif; ?>
    </div>

    <div class="card-body">
        <h3 class="card-title"><?php echo esc_html($deal['title']); ?></h3>
        <p class="card-desc"><?php echo esc_html($deal['description']); ?></p>

        <?php if (!empty($deal['inclusions'])) : ?>
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: #bdae96; text-transform: uppercase; margin-bottom: 8px;">
                Package Inclusions:
            </div>
            <ul class="inclusions-list">
                <?php foreach ($deal['inclusions'] as $inc) : ?>
                    <li>
                        <?php echo jaynaan_icon('check'); ?>
                        <span><?php echo esc_html($inc); ?></span>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>

        <div class="card-footer-pricing">
            <div class="price-box">
                <span class="price-label">Special Offer</span>
                <span class="price-value"><?php echo esc_html(jaynaan_format_price($deal['price'])); ?></span>
            </div>

            <div class="card-actions">
                <a 
                    href="<?php echo esc_url(home_url('/book-appointment/')); ?>" 
                    class="gold-btn open-booking-modal" 
                    data-service="<?php echo esc_attr($deal['title']); ?>" 
                    data-category="<?php echo esc_attr(ucfirst($deal['category'])); ?>"
                    style="padding: 8px 18px; font-size: 12px;"
                >
                    Book
                </a>
                
                <a 
                    href="<?php echo esc_url($wa_url); ?>" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    class="whatsapp-btn-sm" 
                    title="Book via WhatsApp"
                    aria-label="Book on WhatsApp"
                >
                    <?php echo jaynaan_icon('whatsapp', 'w-4 h-4'); ?>
                    <span>WhatsApp</span>
                </a>
            </div>
        </div>
    </div>
</div>
