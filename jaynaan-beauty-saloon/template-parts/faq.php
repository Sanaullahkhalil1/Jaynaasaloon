<?php
/**
 * Template Part: FAQ Accordion
 *
 * @package Jaynaan_Beauty_Saloon
 */

$faqs = jaynaan_get_faqs();
?>

<section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Frequently Asked Questions</span>
            <h2 class="section-title">Everything You Need To Know</h2>
            <p class="section-desc">
                Got questions about our services, bridal reservations, or hygiene protocols? Here are quick answers.
            </p>
        </div>

        <div class="faq-list">
            <?php foreach ($faqs as $index => $faq) : ?>
                <div class="faq-item <?php echo $index === 0 ? 'active' : ''; ?>">
                    <button type="button" class="faq-question">
                        <span><?php echo esc_html($faq['q']); ?></span>
                        <span class="faq-toggle-icon">+</span>
                    </button>
                    <div class="faq-answer">
                        <div class="faq-answer-inner">
                            <?php echo esc_html($faq['a']); ?>
                        </div>
                    </div>
                </div>
            <?php endforeach; ?>
        </div>
    </div>
</section>
