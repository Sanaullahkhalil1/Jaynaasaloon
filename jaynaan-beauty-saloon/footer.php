<?php
/**
 * Jaynaan Beauty Saloon - Footer Template
 *
 * @package Jaynaan_Beauty_Saloon
 */

$info = jaynaan_get_salon_info();
$phone_clean = jaynaan_sanitize_phone($info['phone']);
?>
    <footer id="colophon" class="site-footer">
        <div class="container">
            <div class="footer-top">
                <!-- Col 1: Salon Identity & Contact -->
                <div>
                    <div class="brand-title gold-gradient-text" style="font-size: 24px; margin-bottom: 4px;"><?php echo esc_html($info['name']); ?></div>
                    <div style="font-family: var(--font-script); color: #d4af37; font-size: 22px; margin-bottom: 16px;"><?php echo esc_html($info['slogan']); ?></div>
                    <p style="font-size: 14px; color: #a69f94; line-height: 1.6; margin-bottom: 20px;">
                        Peshawar’s premier sanctuary for luxury bridal transformations, modern hair aesthetics, and advanced clinical facials in University Town.
                    </p>
                    
                    <div class="footer-contact-item">
                        <?php echo jaynaan_icon('map-pin'); ?>
                        <span><?php echo esc_html($info['address']); ?></span>
                    </div>
                    <div class="footer-contact-item">
                        <?php echo jaynaan_icon('phone'); ?>
                        <div>
                            <a href="tel:<?php echo esc_attr($phone_clean); ?>" style="color:#d4af37; font-weight:600;"><?php echo esc_html($info['phone_display']); ?></a>
                            <span style="color:#666; margin: 0 6px;">|</span>
                            <span style="font-size:12px; color:#888;">Alt: <?php echo esc_html($info['alt_phone1']); ?></span>
                        </div>
                    </div>
                    
                    <!-- Social Profiles -->
                    <div class="social-icons-row">
                        <?php if (!empty($info['instagram'])) : ?>
                            <a href="<?php echo esc_url($info['instagram']); ?>" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="Instagram">
                                <?php echo jaynaan_icon('instagram'); ?>
                            </a>
                        <?php endif; ?>
                        <?php if (!empty($info['facebook'])) : ?>
                            <a href="<?php echo esc_url($info['facebook']); ?>" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="Facebook">
                                <?php echo jaynaan_icon('facebook'); ?>
                            </a>
                        <?php endif; ?>
                        <a href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" target="_blank" rel="noopener noreferrer" class="social-icon-btn" aria-label="WhatsApp" style="color:#25D366;">
                            <?php echo jaynaan_icon('whatsapp'); ?>
                        </a>
                    </div>
                </div>

                <!-- Col 2: Quick Links -->
                <div>
                    <h4 class="footer-col-title">Explore</h4>
                    <ul class="footer-links">
                        <li><a href="<?php echo esc_url(home_url('/')); ?>">Home</a></li>
                        <li><a href="<?php echo esc_url(home_url('/about/')); ?>">About Our Salon</a></li>
                        <li><a href="<?php echo esc_url(home_url('/services/')); ?>">All Services & Rates</a></li>
                        <li><a href="<?php echo esc_url(home_url('/deals/')); ?>">Special Deals & Combos</a></li>
                        <li><a href="<?php echo esc_url(home_url('/gallery/')); ?>">Client Gallery</a></li>
                        <li><a href="<?php echo esc_url(home_url('/contact/')); ?>">Contact & Location</a></li>
                        <li><a href="<?php echo esc_url(home_url('/book-appointment/')); ?>" style="color:#d4af37; font-weight:600;">Book Appointment</a></li>
                    </ul>
                </div>

                <!-- Col 3: Services -->
                <div>
                    <h4 class="footer-col-title">Signature Services</h4>
                    <ul class="footer-links">
                        <li><a href="<?php echo esc_url(home_url('/hair/')); ?>">Hair Keratin & Rebonding</a></li>
                        <li><a href="<?php echo esc_url(home_url('/hair/')); ?>">Balayage & Highlights</a></li>
                        <li><a href="<?php echo esc_url(home_url('/makeup/')); ?>">Barat & Valima Bridal</a></li>
                        <li><a href="<?php echo esc_url(home_url('/makeup/')); ?>">Signature Party Makeup</a></li>
                        <li><a href="<?php echo esc_url(home_url('/facial/')); ?>">Korean Glass Skin Facial</a></li>
                        <li><a href="<?php echo esc_url(home_url('/facial/')); ?>">Hydra Facial Therapy</a></li>
                        <li><a href="<?php echo esc_url(home_url('/waxing/')); ?>">Italian Rica Waxing</a></li>
                    </ul>
                </div>

                <!-- Col 4: Hours & Directions -->
                <div>
                    <h4 class="footer-col-title">Salon Hours</h4>
                    <div style="font-size: 13px; color: #a69f94; margin-bottom: 16px; line-height: 1.8;">
                        <div style="display:flex; justify-content:space-between; border-bottom:1px solid #1a1815; padding:4px 0;">
                            <span>Monday – Sunday:</span>
                            <strong style="color:#fff;">11:00 AM – 8:00 PM</strong>
                        </div>
                        <div style="margin-top: 10px; color:#c5a059;">
                            ✨ Open 7 Days a Week
                        </div>
                    </div>

                    <a href="<?php echo esc_url($info['google_maps_url']); ?>" target="_blank" rel="noopener noreferrer" class="gold-outline-btn" style="width: 100%; justify-content: center; font-size: 13px; padding: 10px 16px;">
                        <?php echo jaynaan_icon('map-pin'); ?>
                        <span>Get Directions (Google Maps)</span>
                    </a>
                </div>
            </div>

            <!-- Footer Bottom Strip -->
            <div class="footer-bottom">
                <div class="container">
                    <div>
                        &copy; <?php echo esc_html($info['name']); ?>. All right Sani Web Solution
                    </div>
                    <div style="font-size: 12px; color: #666;">
                        University Town, Peshawar, Khyber Pakhtunkhwa, Pakistan
                    </div>
                </div>
            </div>
        </div>
    </footer>

    <!-- Reusable Appointment Booking Modal -->
    <div id="appointment-modal" class="modal-overlay" role="dialog" aria-modal="true" aria-labelledby="modal-heading">
        <div class="modal-content">
            <button type="button" class="modal-close-btn modal-close-trigger" aria-label="Close">&times;</button>
            <div style="text-align: center; margin-bottom: 24px;">
                <span class="section-eyebrow">Direct Appointment Request</span>
                <h3 id="modal-heading" class="font-serif gold-gradient-text" style="font-size: 24px;">Book Your Pampering Session</h3>
                <p style="font-size: 13px; color: #a69f94; margin-top: 6px;">Your appointment request will be confirmed by the salon.</p>
            </div>

            <form id="jaynaan-appointment-form">
                <input type="hidden" id="modal-service-category" name="category" value="General">

                <div class="jaynaan-form-group">
                    <label class="jaynaan-label" for="form-name">Full Name *</label>
                    <input type="text" id="form-name" class="jaynaan-input" placeholder="e.g. Fatima Khan" required>
                </div>

                <div class="jaynaan-form-group">
                    <label class="jaynaan-label" for="form-phone">Phone Number (WhatsApp) *</label>
                    <input type="tel" id="form-phone" class="jaynaan-input" placeholder="e.g. 0300 1234567" required>
                </div>

                <div class="jaynaan-form-group">
                    <label class="jaynaan-label" for="modal-service-name">Selected Service / Deal *</label>
                    <input type="text" id="modal-service-name" class="jaynaan-input" placeholder="e.g. Korean Glass Skin Facial" value="General Beauty Consultation">
                </div>

                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                    <div class="jaynaan-form-group">
                        <label class="jaynaan-label" for="form-date">Preferred Date *</label>
                        <input type="date" id="form-date" class="jaynaan-input" required>
                    </div>
                    <div class="jaynaan-form-group">
                        <label class="jaynaan-label" for="form-time">Preferred Time</label>
                        <select id="form-time" class="jaynaan-select">
                            <option value="11:30 AM">11:30 AM</option>
                            <option value="1:00 PM">1:00 PM</option>
                            <option value="3:00 PM">3:00 PM</option>
                            <option value="5:00 PM">5:00 PM</option>
                            <option value="6:30 PM">6:30 PM</option>
                        </select>
                    </div>
                </div>

                <div class="jaynaan-form-group">
                    <label class="jaynaan-label" for="form-notes">Special Requests / Notes (Optional)</label>
                    <textarea id="form-notes" class="jaynaan-textarea" rows="2" placeholder="Bridal date, hair length, sensitive skin concerns..."></textarea>
                </div>

                <button type="submit" class="gold-btn" style="width: 100%; padding: 14px; font-size: 15px; margin-top: 8px;">
                    <?php echo jaynaan_icon('calendar'); ?>
                    <span>Request Appointment via WhatsApp</span>
                </button>

                <div id="form-response-notice"></div>
            </form>
        </div>
    </div>

    <!-- Reusable Gallery Lightbox -->
    <div id="gallery-lightbox" class="lightbox-overlay" role="dialog" aria-modal="true">
        <button type="button" id="lightbox-close" class="modal-close-btn" style="top: 24px; right: 24px; background: rgba(0,0,0,0.8);">&times;</button>
        <div class="lightbox-img-container">
            <img id="lightbox-img" src="" alt="Enlarged salon showcase">
            <div id="lightbox-caption" class="lightbox-caption"></div>
        </div>
    </div>

    <!-- Back to Top Floating Button -->
    <button type="button" id="wp-back-to-top" class="wp-back-to-top-btn" aria-label="Back to Top" title="Back to Top" style="display:none; position:fixed; bottom:24px; right:24px; z-index:99; width:46px; height:46px; border-radius:50%; background:rgba(18,18,25,0.92); border:1px solid rgba(212,175,55,0.5); color:#d4af37; cursor:pointer; align-items:center; justify-content:center; box-shadow:0 4px 20px rgba(0,0,0,0.6), 0 0 12px rgba(212,175,55,0.25); transition:all 0.3s ease; backdrop-filter:blur(8px);">
        <?php echo jaynaan_icon('arrow-up', 'w-5 h-5'); ?>
    </button>
    <script>
    (function(){
        var btn = document.getElementById('wp-back-to-top');
        if(!btn) return;
        window.addEventListener('scroll', function(){
            if(window.pageYOffset > 300) {
                btn.style.display = 'flex';
            } else {
                btn.style.display = 'none';
            }
        }, {passive:true});
        btn.addEventListener('click', function(){
            window.scrollTo({top:0, behavior:'smooth'});
        });
    })();
    </script>

</div><!-- #page -->

<?php wp_footer(); ?>
</body>
</html>
