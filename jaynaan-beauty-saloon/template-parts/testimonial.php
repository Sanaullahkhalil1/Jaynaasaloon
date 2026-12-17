<?php
/**
 * Template Part: Testimonials
 *
 * @package Jaynaan_Beauty_Saloon
 */

$testimonials = jaynaan_get_testimonials();
?>

<section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Client Love & Stories</span>
            <h2 class="section-title">Cherished by Peshawar’s Brides</h2>
            <p class="section-desc">
                Read real words from happy brides and regular clients who trust Jaynaan Beauty Saloon for their most important moments.
            </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;">
            <?php foreach ($testimonials as $item) : ?>
                <div class="testimonial-card gold-card-hover">
                    <div style="display: flex; gap: 4px; margin-bottom: 16px;">
                        <?php for ($i = 0; $i < $item['rating']; $i++) : ?>
                            <span style="color: #d4af37;"><?php echo jaynaan_icon('star', 'w-4 h-4 text-[#d4af37]'); ?></span>
                        <?php endfor; ?>
                    </div>

                    <p style="font-size: 14px; color: #a69f94; font-style: italic; line-height: 1.7; margin-bottom: 24px; flex-grow: 1;">
                        “<?php echo esc_html($item['review']); ?>”
                    </p>

                    <div style="display: flex; align-items: center; gap: 14px; border-top: 1px solid rgba(255,255,255,0.06); padding-top: 16px;">
                        <img 
                            src="<?php echo esc_url($item['image']); ?>" 
                            alt="<?php echo esc_attr($item['name']); ?>" 
                            loading="lazy" 
                            style="width: 50px; height: 50px; border-radius: 50%; object-fit: cover; border: 2px solid #d4af37;"
                        >
                        <div>
                            <strong style="color: #fff; display: block; font-size: 15px;"><?php echo esc_html($item['name']); ?></strong>
                            <span style="color: #d4af37; font-size: 12px;"><?php echo esc_html($item['service']); ?></span>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>
