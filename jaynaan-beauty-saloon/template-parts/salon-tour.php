<?php
/**
 * Template Part: Salon Tour & Hygiene Standards
 *
 * @package Jaynaan_Beauty_Saloon
 */

$interior_img = jaynaan_asset_url('luxury_salon_studio_1788246154073.jpg');
$hygiene_img  = jaynaan_asset_url('salon_hygiene_sterilization_1788246187796.jpg');
$bridal_suite = jaynaan_asset_url('event_barat_suite_1788255419360.jpg');
?>

<section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Medical-Grade Cleanliness & Luxury</span>
            <h2 class="section-title">Hospital-Level Hygiene & Private Comfort</h2>
            <p class="section-desc">
                At Jaynaan Beauty Saloon, your wellness and privacy are paramount. We strictly enforce international salon sanitation protocols.
            </p>
        </div>

        <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 24px; margin-bottom: 40px;">
            <!-- Card 1 -->
            <div class="salon-card gold-card-hover">
                <div class="card-img-wrapper" style="height: 220px;">
                    <img src="<?php echo esc_url($hygiene_img); ?>" alt="Sterilization and Hygiene" loading="lazy">
                    <span class="card-tag">100% Clean</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">Hospital-Grade Sterilization</h3>
                    <p class="card-desc">
                        Every tool undergoes UV autoclave sterilization before use. We provide single-use disposable towels, spatulas, and wax strips for 100% cross-contamination prevention.
                    </p>
                </div>
            </div>

            <!-- Card 2 -->
            <div class="salon-card gold-card-hover">
                <div class="card-img-wrapper" style="height: 220px;">
                    <img src="<?php echo esc_url($bridal_suite); ?>" alt="Private Bridal Room" loading="lazy">
                    <span class="card-tag">VIP Privacy</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">Dedicated Private Bridal Suites</h3>
                    <p class="card-desc">
                        Enjoy your special day in our private, climate-controlled VIP bridal suites. Designed for relaxation, privacy for pardah observing brides, and photo-ready elegance.
                    </p>
                </div>
            </div>

            <!-- Card 3 -->
            <div class="salon-card gold-card-hover">
                <div class="card-img-wrapper" style="height: 220px;">
                    <img src="<?php echo esc_url($interior_img); ?>" alt="Luxury Studio Interior" loading="lazy">
                    <span class="card-tag">Premium Atmosphere</span>
                </div>
                <div class="card-body">
                    <h3 class="card-title">Imported Certified Products</h3>
                    <p class="card-desc">
                        We never compromise on product authenticity. Only genuine international formulations from L’Oreal, Keune, Janssen Germany, and Rica Italy touch your skin and hair.
                    </p>
                </div>
            </div>
        </div>

        <!-- Trust Badges Strip -->
        <div style="display: flex; flex-wrap: wrap; justify-content: center; gap: 30px; padding: 24px; background: rgba(212,175,55,0.05); border: 1px solid #1f1d19; border-radius: 16px; text-align: center;">
            <div style="display: flex; align-items: center; gap: 10px; color: #fff; font-size: 14px;">
                <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                <span>Autoclave Sterilized Tools</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; color: #fff; font-size: 14px;">
                <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                <span>Single-Use Disposable Kits</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; color: #fff; font-size: 14px;">
                <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                <span>100% Genuine Imported Brands</span>
            </div>
            <div style="display: flex; align-items: center; gap: 10px; color: #fff; font-size: 14px;">
                <?php echo jaynaan_icon('check', 'text-[#d4af37]'); ?>
                <span>Certified Senior Hair & Skin Specialists</span>
            </div>
        </div>
    </div>
</section>
