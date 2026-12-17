<?php
/**
 * Template Part: Before & After Comparison Slider
 *
 * @package Jaynaan_Beauty_Saloon
 */

$before_img = jaynaan_asset_url('balayage_before_1788252421928.jpg');
$after_img  = jaynaan_asset_url('balayage_after_1788252438310.jpg');
?>

<section class="section-py" style="background-color: #0c0c10; border-top: 1px solid #1f1d19; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Real Transformations</span>
            <h2 class="section-title">Witness The Artistry</h2>
            <p class="section-desc">
                Drag the interactive slider below to reveal the dramatic salon results achieved by our master stylists.
            </p>
        </div>

        <div class="before-after-wrapper">
            <div class="ba-slider-container">
                <!-- After Image (Background) -->
                <div class="ba-image-after">
                    <img src="<?php echo esc_url($after_img); ?>" alt="After Salon Transformation" loading="lazy">
                    <span class="ba-label ba-label-after">After Transformation</span>
                </div>

                <!-- Before Image (Overlay clipped at slider pos) -->
                <div class="ba-image-before">
                    <img src="<?php echo esc_url($before_img); ?>" alt="Before Salon Treatment" loading="lazy">
                    <span class="ba-label ba-label-before">Before Treatment</span>
                </div>

                <!-- Draggable Divider Handle -->
                <div class="ba-handle">
                    <div class="ba-handle-button" aria-label="Drag to compare before and after">
                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
                            <polyline points="15 18 9 12 15 6"></polyline>
                            <polyline points="9 18 3 12 9 6" style="display:none"></polyline>
                            <polyline points="19 12 13 18"></polyline>
                            <polyline points="19 12 13 6"></polyline>
                        </svg>
                    </div>
                </div>
            </div>
        </div>

        <div style="text-align:center; margin-top: 24px; font-size: 13px; color: #8c857a;">
            ✦ Featured: Ash Blonde Sun-Kissed Balayage & Keratin Infusion by Senior Colorists
        </div>
    </div>
</section>
