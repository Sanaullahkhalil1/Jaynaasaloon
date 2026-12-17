<?php
/**
 * Template Name: Contact & Salon Location
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
$phone_clean = jaynaan_sanitize_phone($info['phone']);
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Connect With Our Team</span>
            <h1 class="page-banner-title">Visit or Contact Us</h1>
            <p class="page-banner-desc">
                We are located in University Town, Peshawar. Reach out by phone, WhatsApp, or stop by our salon for a personal consultation.
            </p>
        </div>
    </section>

    <!-- Contact Grid -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container">
            <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(320px, 1fr)); gap: 40px;">
                
                <!-- Left: Contact Details & Opening Hours -->
                <div>
                    <span class="section-eyebrow">Salon Coordinates</span>
                    <h2 class="font-serif gold-gradient-text" style="font-size: 28px; margin-bottom: 24px;">
                        Jaynaan Beauty Saloon
                    </h2>

                    <div style="display: flex; flex-direction: column; gap: 20px; margin-bottom: 30px;">
                        <!-- Address -->
                        <div style="display: flex; gap: 14px; align-items: flex-start; background: #111116; border: 1px solid #1f1d19; padding: 18px; border-radius: 12px;">
                            <?php echo jaynaan_icon('map-pin', 'text-[#d4af37] w-5 h-5 flex-shrink-0 mt-1'); ?>
                            <div>
                                <strong style="color: #fff; font-size: 15px; display: block; margin-bottom: 4px;">Salon Address:</strong>
                                <p style="font-size: 13px; color: #a69f94; margin: 0; line-height: 1.6;">
                                    <?php echo esc_html($info['address']); ?>
                                </p>
                                <a href="<?php echo esc_url($info['google_maps_url']); ?>" target="_blank" rel="noopener noreferrer" style="display: inline-block; margin-top: 8px; font-size: 12px; color: #d4af37; font-weight: 600;">
                                    Get Directions on Google Maps &rarr;
                                </a>
                            </div>
                        </div>

                        <!-- Phone -->
                        <div style="display: flex; gap: 14px; align-items: flex-start; background: #111116; border: 1px solid #1f1d19; padding: 18px; border-radius: 12px;">
                            <?php echo jaynaan_icon('phone', 'text-[#d4af37] w-5 h-5 flex-shrink-0 mt-1'); ?>
                            <div>
                                <strong style="color: #fff; font-size: 15px; display: block; margin-bottom: 4px;">Direct Phone Lines:</strong>
                                <div style="font-size: 14px; color: #a69f94;">
                                    Primary: <a href="tel:<?php echo esc_attr($phone_clean); ?>" style="color: #d4af37; font-weight: 600;"><?php echo esc_html($info['phone_display']); ?></a>
                                </div>
                                <div style="font-size: 12px; color: #777; margin-top: 4px;">
                                    Alt Line 1: <?php echo esc_html($info['alt_phone1']); ?> | Alt Line 2: <?php echo esc_html($info['alt_phone2']); ?>
                                </div>
                            </div>
                        </div>

                        <!-- WhatsApp -->
                        <div style="display: flex; gap: 14px; align-items: flex-start; background: #111116; border: 1px solid #1f1d19; padding: 18px; border-radius: 12px;">
                            <?php echo jaynaan_icon('whatsapp', 'text-[#25D366] w-5 h-5 flex-shrink-0 mt-1'); ?>
                            <div>
                                <strong style="color: #fff; font-size: 15px; display: block; margin-bottom: 4px;">WhatsApp Direct:</strong>
                                <p style="font-size: 13px; color: #a69f94; margin: 0 0 8px;">
                                    Fastest response for bridal booking, deal inquiries, and location sharing.
                                </p>
                                <a href="https://wa.me/<?php echo esc_attr($info['whatsapp']); ?>" target="_blank" rel="noopener noreferrer" class="whatsapp-btn-sm">
                                    <?php echo jaynaan_icon('whatsapp'); ?>
                                    <span>Chat with Reception on WhatsApp</span>
                                </a>
                            </div>
                        </div>

                        <!-- Hours -->
                        <div style="display: flex; gap: 14px; align-items: flex-start; background: #111116; border: 1px solid #1f1d19; padding: 18px; border-radius: 12px;">
                            <?php echo jaynaan_icon('clock', 'text-[#d4af37] w-5 h-5 flex-shrink-0 mt-1'); ?>
                            <div>
                                <strong style="color: #fff; font-size: 15px; display: block; margin-bottom: 4px;">Operating Hours:</strong>
                                <div style="font-size: 13px; color: #a69f94;">
                                    Monday through Sunday: <strong style="color: #fff;">11:00 AM – 8:00 PM</strong>
                                </div>
                                <span style="font-size: 12px; color: #d4af37; display: block; margin-top: 4px;">✨ Open 7 Days a Week for Appointments & Walk-ins</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Direct Appointment Request Form -->
                <div>
                    <div style="background: #111116; border: 1px solid #d4af37; padding: 32px; border-radius: 16px;">
                        <span class="section-eyebrow">Online Reservation</span>
                        <h3 class="font-serif" style="color: #fff; font-size: 24px; margin-bottom: 10px;">
                            Send An Appointment Request
                        </h3>
                        <p style="font-size: 13px; color: #a69f94; margin-bottom: 24px;">
                            Your appointment request will be confirmed by the salon reception via WhatsApp or phone.
                        </p>

                        <form id="contact-page-appointment-form">
                            <div class="jaynaan-form-group">
                                <label class="jaynaan-label" for="cp-name">Full Name *</label>
                                <input type="text" id="cp-name" class="jaynaan-input" placeholder="e.g. Ayesha Khan" required>
                            </div>

                            <div class="jaynaan-form-group">
                                <label class="jaynaan-label" for="cp-phone">Phone / WhatsApp Number *</label>
                                <input type="tel" id="cp-phone" class="jaynaan-input" placeholder="e.g. 0309 1234567" required>
                            </div>

                            <div class="jaynaan-form-group">
                                <label class="jaynaan-label" for="cp-service">Desired Service or Deal *</label>
                                <input type="text" id="cp-service" class="jaynaan-input" placeholder="e.g. Deal 04 - Korean Glass Skin Facial" required>
                            </div>

                            <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 14px;">
                                <div class="jaynaan-form-group">
                                    <label class="jaynaan-label" for="cp-date">Preferred Date *</label>
                                    <input type="date" id="cp-date" class="jaynaan-input" required>
                                </div>
                                <div class="jaynaan-form-group">
                                    <label class="jaynaan-label" for="cp-time">Preferred Time</label>
                                    <select id="cp-time" class="jaynaan-select">
                                        <option value="11:30 AM">11:30 AM</option>
                                        <option value="1:00 PM">1:00 PM</option>
                                        <option value="3:00 PM">3:00 PM</option>
                                        <option value="5:00 PM">5:00 PM</option>
                                        <option value="6:30 PM">6:30 PM</option>
                                    </select>
                                </div>
                            </div>

                            <div class="jaynaan-form-group">
                                <label class="jaynaan-label" for="cp-notes">Notes or Questions (Optional)</label>
                                <textarea id="cp-notes" class="jaynaan-textarea" rows="3" placeholder="Tell us if you have any questions or allergies..."></textarea>
                            </div>

                            <button type="submit" class="gold-btn" style="width: 100%; padding: 14px; font-size: 15px;">
                                <?php echo jaynaan_icon('calendar'); ?>
                                <span>Submit & Confirm via WhatsApp</span>
                            </button>

                            <div id="cp-notice" style="margin-top: 16px;"></div>
                        </form>

                        <script>
                        document.addEventListener('DOMContentLoaded', function() {
                            var cpForm = document.getElementById('contact-page-appointment-form');
                            if (cpForm) {
                                cpForm.addEventListener('submit', function(e) {
                                    e.preventDefault();
                                    var name = document.getElementById('cp-name').value;
                                    var phone = document.getElementById('cp-phone').value;
                                    var service = document.getElementById('cp-service').value;
                                    var date = document.getElementById('cp-date').value;
                                    var time = document.getElementById('cp-time').value;
                                    var notes = document.getElementById('cp-notes').value;
                                    
                                    var msg = "*APPOINTMENT INQUIRY*\n\n" +
                                        "*Name:* " + name + "\n" +
                                        "*Phone:* " + phone + "\n" +
                                        "*Service:* " + service + "\n" +
                                        "*Date:* " + date + "\n" +
                                        "*Time:* " + time + "\n" +
                                        (notes ? "*Notes:* " + notes + "\n" : "") +
                                        "\n_Sent from Jaynaan Beauty Saloon Contact Page_";
                                    
                                    var waUrl = "https://wa.me/<?php echo esc_js($info['whatsapp']); ?>?text=" + encodeURIComponent(msg);
                                    
                                    var notice = document.getElementById('cp-notice');
                                    if (notice) {
                                        notice.innerHTML = '<div style="background:rgba(212,175,55,0.15); border:1px solid #d4af37; color:#f5ecd2; padding:12px; border-radius:8px; font-size:13px; text-align:center;">Your appointment request will be confirmed by the salon. Opening WhatsApp...</div>';
                                    }
                                    
                                    setTimeout(function() {
                                        window.open(waUrl, '_blank');
                                    }, 600);
                                });
                            }
                        });
                        </script>
                    </div>
                </div>

            </div>
        </div>
    </section>

    <!-- Google Map Embed Section -->
    <section style="height: 450px; width: 100%; border-bottom: 1px solid #1f1d19;">
        <iframe 
            title="Jaynaan Beauty Saloon Map" 
            src="<?php echo esc_url($info['embed_map_url']); ?>" 
            style="border:0; width:100%; height:100%; filter: invert(90%) hue-rotate(180deg) brightness(85%);" 
            allowfullscreen="" 
            loading="lazy" 
            referrerpolicy="no-referrer-when-downgrade"
        ></iframe>
    </section>

</main>

<?php
get_footer();
