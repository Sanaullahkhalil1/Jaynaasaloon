<?php
/**
 * Template Part: Custom Package Builder
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
$builder_services = [
    ['id' => 'cb-1', 'title' => 'Korean Glass Skin Facial', 'price' => 2299, 'cat' => 'Facial'],
    ['id' => 'cb-2', 'title' => 'Hydra Facial Machine Therapy', 'price' => 1999, 'cat' => 'Facial'],
    ['id' => 'cb-3', 'title' => 'Glutathione Brightening Facial', 'price' => 1999, 'cat' => 'Facial'],
    ['id' => 'cb-4', 'title' => 'Precision Haircut + Protein Mask + Blow Dry', 'price' => 1499, 'cat' => 'Hair'],
    ['id' => 'cb-5', 'title' => 'Keratin Straightening (Shoulder)', 'price' => 4999, 'cat' => 'Hair'],
    ['id' => 'cb-6', 'title' => 'Full Arms & Legs Rica Wax', 'price' => 1499, 'cat' => 'Waxing'],
    ['id' => 'cb-7', 'title' => 'Underarms Rica Wax', 'price' => 499, 'cat' => 'Waxing'],
    ['id' => 'cb-8', 'title' => 'Whitening Manicure & Pedicure', 'price' => 1499, 'cat' => 'Nails'],
    ['id' => 'cb-9', 'title' => 'Full Face Threading & Eyebrows', 'price' => 499, 'cat' => 'Threading'],
    ['id' => 'cb-10', 'title' => 'Signature Party Makeup', 'price' => 3499, 'cat' => 'Makeup'],
];
?>

<section class="section-py" style="background-color: #0c0c10; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Interactive Bundle & Save</span>
            <h2 class="section-title">Build Your Custom Beauty Package</h2>
            <p class="section-desc">
                Select 2 or more salon services below to instantly unlock a <strong>15% Custom Combo Discount</strong> and send your reservation directly to WhatsApp.
            </p>
        </div>

        <div class="package-builder-wrapper">
            <div style="margin-bottom: 24px;">
                <span style="font-size: 13px; color: #bdae96; font-weight: 600; text-transform: uppercase; letter-spacing: 0.1em;">
                    Choose Your Desired Services:
                </span>
            </div>

            <div class="builder-services-list">
                <?php foreach ($builder_services as $srv) : ?>
                    <label class="builder-service-item" for="<?php echo esc_attr($srv['id']); ?>">
                        <div style="display: flex; align-items: center; gap: 14px;">
                            <input 
                                type="checkbox" 
                                id="<?php echo esc_attr($srv['id']); ?>" 
                                class="package-builder-item-input" 
                                data-title="<?php echo esc_attr($srv['title']); ?>" 
                                data-price="<?php echo esc_attr($srv['price']); ?>"
                                style="width: 18px; height: 18px; accent-color: #d4af37;"
                            >
                            <div>
                                <strong style="color: #fff; display: block; font-size: 14px;"><?php echo esc_html($srv['title']); ?></strong>
                                <span style="font-size: 11px; color: #7f786d; text-transform: uppercase;"><?php echo esc_html($srv['cat']); ?></span>
                            </div>
                        </div>
                        <span style="color: #d4af37; font-weight: 600; font-size: 14px;">
                            Rs. <?php echo esc_html(number_format($srv['price'])); ?>
                        </span>
                    </label>
                <?php endforeach; ?>
            </div>

            <!-- Price Summary & Book Bar -->
            <div class="builder-summary-card">
                <div>
                    <span style="font-size: 12px; color: #a69f94; text-transform: uppercase; letter-spacing: 0.08em; display: block;">
                        Your Estimated Package Total:
                    </span>
                    <div id="builder-total-price" class="font-serif gold-gradient-text" style="font-size: 28px; font-weight: 700;">
                        Rs. 0
                    </div>
                    <div id="builder-discount-price" style="font-size: 12px; color: #4ade80; display: none; font-weight: 600;"></div>
                </div>

                <div>
                    <a 
                        id="builder-whatsapp-btn" 
                        href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" 
                        target="_blank" 
                        rel="noopener noreferrer" 
                        class="gold-btn"
                        style="padding: 12px 24px;"
                    >
                        <?php echo jaynaan_icon('whatsapp'); ?>
                        <span>Book Custom Package via WhatsApp</span>
                    </a>
                </div>
            </div>
        </div>
    </div>
</section>
