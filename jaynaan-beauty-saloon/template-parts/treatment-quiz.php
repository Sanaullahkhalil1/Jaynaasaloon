<?php
/**
 * Template Part: Treatment Finder Quiz
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
?>

<section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
    <div class="container">
        <div class="section-header">
            <span class="section-eyebrow">Personalized Beauty Concierge</span>
            <h2 class="section-title">Find Your Ideal Treatment</h2>
            <p class="section-desc">
                Not sure what your skin or hair needs? Click your primary beauty goal below for an instant personalized recommendation.
            </p>
        </div>

        <div class="quiz-container">
            <h3 class="quiz-step-title">What is your primary beauty focus today?</h3>

            <div class="quiz-options-grid">
                <div 
                    class="quiz-option-card" 
                    data-recommendation="Korean Glass Skin Facial" 
                    data-desc="Multi-step deep hydration and enzyme peel to reveal ultra-smooth, translucent, poreless radiance." 
                    data-price="Rs. 2,299"
                >
                    <div style="font-size: 28px; margin-bottom: 8px;">✨</div>
                    <strong style="color: #fff; display: block; font-size: 15px; margin-bottom: 4px;">Dull or Tired Skin</strong>
                    <span style="font-size: 12px; color: #a69f94;">Needs instant luminous glass glow</span>
                </div>

                <div 
                    class="quiz-option-card" 
                    data-recommendation="Keratin / Rebonding / Extenso" 
                    data-desc="Transform frizzy, unmanageable curls into mirror-gloss, straight, silky hair that lasts for months." 
                    data-price="From Rs. 4,999"
                >
                    <div style="font-size: 28px; margin-bottom: 8px;">💇‍♀️</div>
                    <strong style="color: #fff; display: block; font-size: 15px; margin-bottom: 4px;">Frizzy or Damaged Hair</strong>
                    <span style="font-size: 12px; color: #a69f94;">Wants sleek, straight, silky locks</span>
                </div>

                <div 
                    class="quiz-option-card" 
                    data-recommendation="Royal Barat & Valima Bridal Suite" 
                    data-desc="Complete bridal package with airbrush HD waterproof base, 3D mink lashes, and luxury dupatta setting." 
                    data-price="From Rs. 15,999"
                >
                    <div style="font-size: 28px; margin-bottom: 8px;">👑</div>
                    <strong style="color: #fff; display: block; font-size: 15px; margin-bottom: 4px;">Upcoming Wedding / Event</strong>
                    <span style="font-size: 12px; color: #a69f94;">Needs full bridal or festive glamour</span>
                </div>

                <div 
                    class="quiz-option-card" 
                    data-recommendation="Full Body Rica Waxing Package" 
                    data-desc="Italian liposoluble Rica wax for super-smooth, touchable skin with zero irritation or redness." 
                    data-price="Rs. 4,000"
                >
                    <div style="font-size: 28px; margin-bottom: 8px;">🌸</div>
                    <strong style="color: #fff; display: block; font-size: 15px; margin-bottom: 4px;">Silky Body Grooming</strong>
                    <span style="font-size: 12px; color: #a69f94;">Hair-free, stubble-free confidence</span>
                </div>
            </div>

            <!-- Quiz Result Display Box -->
            <div id="quiz-result-box" style="display: none; background-color: #0c0c10; border: 1px solid #d4af37; border-radius: 16px; padding: 24px; text-align: center; margin-top: 20px;">
                <span class="section-eyebrow" style="color: #d4af37; margin-bottom: 4px;">Recommended For You</span>
                <h4 id="quiz-result-title" class="font-serif" style="font-size: 22px; color: #fff; margin-bottom: 8px;"></h4>
                <p id="quiz-result-desc" style="font-size: 14px; color: #a69f94; max-width: 600px; margin: 0 auto 16px;"></p>
                <div id="quiz-result-price" class="font-serif gold-gradient-text" style="font-size: 24px; font-weight: 700; margin-bottom: 18px;"></div>
                
                <a id="quiz-result-book-btn" href="#" target="_blank" rel="noopener noreferrer" class="gold-btn">
                    <?php echo jaynaan_icon('whatsapp'); ?>
                    <span>Book This Recommended Treatment</span>
                </a>
            </div>
        </div>
    </div>
</section>
