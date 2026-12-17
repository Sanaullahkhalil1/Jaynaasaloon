<?php
/**
 * Template Part: Animated Deals Marquee
 *
 * @package Jaynaan_Beauty_Saloon
 */

$deals = jaynaan_get_deals();
?>
<div class="deal-marquee-strip" aria-label="Current Deals Ticker">
    <div class="animate-marquee-left">
        <?php for ($loop = 0; $loop < 2; $loop++) : ?>
            <?php foreach ($deals as $d) : ?>
                <div class="marquee-item">
                    <span class="marquee-badge"><?php echo esc_html($d['code']); ?></span>
                    <span><?php echo esc_html($d['title']); ?></span>
                    <span class="marquee-price"><?php echo esc_html(jaynaan_format_price($d['price'])); ?></span>
                    <span class="marquee-bullet">•</span>
                </div>
            <?php endforeach; ?>
        <?php endfor; ?>
    </div>
</div>
