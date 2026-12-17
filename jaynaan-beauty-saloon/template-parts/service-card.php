<?php
/**
 * Template Part: Service Card
 * Expects $args['service']
 *
 * @package Jaynaan_Beauty_Saloon
 */

$srv = isset($args['service']) ? $args['service'] : null;
if (!$srv) return;

$info = jaynaan_get_salon_info();
$wa_phone = $info['whatsapp'];
$wa_text = 'Hello Jaynaan Beauty Saloon, I would like to inquire about: ' . $srv['title'];
$wa_url = 'https://wa.me/' . esc_attr($wa_phone) . '?text=' . rawurlencode($wa_text);
?>

<div class="salon-card gold-card-hover">
    <div class="card-img-wrapper">
        <img 
            src="<?php echo esc_url($srv['image']); ?>" 
            alt="<?php echo esc_attr($srv['title']); ?>" 
            loading="lazy" 
            class="<?php echo esc_attr(isset($srv['image_pos']) ? $srv['image_pos'] : 'object-center'); ?>"
        >
        <?php if (!empty($srv['badge'])) : ?>
            <span class="card-tag"><?php echo esc_html($srv['badge']); ?></span>
        <?php endif; ?>
    </div>

    <div class="card-body">
        <h3 class="card-title"><?php echo esc_html($srv['title']); ?></h3>
        <p class="card-desc"><?php echo esc_html($srv['desc']); ?></p>

        <?php if (!empty($srv['rates'])) : ?>
            <div style="margin-bottom: 20px;">
                <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: #bdae96; text-transform: uppercase; margin-bottom: 8px;">
                    Length / Tier Pricing:
                </div>
                <div style="display: flex; flex-direction: column; gap: 6px;">
                    <?php foreach ($srv['rates'] as $len => $rate) : ?>
                        <div style="display: flex; justify-content: space-between; font-size: 13px; border-bottom: 1px solid rgba(255,255,255,0.05); padding-bottom: 4px;">
                            <span style="color: #a69f94;"><?php echo esc_html($len); ?></span>
                            <span style="color: #d4af37; font-weight: 600;"><?php echo esc_html($rate); ?></span>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        <?php endif; ?>

        <?php if (!empty($srv['inclusions'])) : ?>
            <div style="font-size: 11px; font-weight: 700; letter-spacing: 0.12em; color: #bdae96; text-transform: uppercase; margin-bottom: 8px;">
                Package Inclusions:
            </div>
            <ul class="inclusions-list">
                <?php foreach ($srv['inclusions'] as $inc) : ?>
                    <li>
                        <?php echo jaynaan_icon('check'); ?>
                        <span><?php echo esc_html($inc); ?></span>
                    </li>
                <?php endforeach; ?>
            </ul>
        <?php endif; ?>

        <div class="card-footer-pricing">
            <div class="price-box">
                <?php if (!empty($srv['price'])) : ?>
                    <span class="price-label">Pricing</span>
                    <span class="price-value"><?php echo esc_html($srv['price']); ?></span>
                <?php else : ?>
                    <span class="price-label">Consultation</span>
                    <span class="price-value" style="font-size:16px;">Expert Available</span>
                <?php endif; ?>
            </div>

            <div class="card-actions">
                <a 
                    href="<?php echo esc_url(home_url('/book-appointment/')); ?>" 
                    class="gold-btn open-booking-modal" 
                    data-service="<?php echo esc_attr($srv['title']); ?>"
                    style="padding: 8px 18px; font-size: 12px;"
                >
                    Book
                </a>
                <a 
                    href="<?php echo esc_url($wa_url); ?>" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    class="whatsapp-btn-sm"
                    aria-label="WhatsApp"
                >
                    <?php echo jaynaan_icon('whatsapp', 'w-4 h-4'); ?>
                    <span>WhatsApp</span>
                </a>
            </div>
        </div>
    </div>
</div>
