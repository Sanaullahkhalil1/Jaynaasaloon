<?php
/**
 * Template Name: Book Appointment Page
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
$deals = jaynaan_get_deals();
?>

<main id="primary" class="site-main">

    <!-- Page Banner -->
    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Priority Reservations</span>
            <h1 class="page-banner-title">Book Your Salon Experience</h1>
            <p class="page-banner-desc">
                Reserve your slot with our senior makeup artists, colorists, and skin therapists in University Town, Peshawar.
            </p>
        </div>
    </section>

    <!-- Booking Form Container -->
    <section class="section-py" style="background-color: #09090c; border-bottom: 1px solid #1f1d19;">
        <div class="container" style="max-width: 760px;">
            <div style="background: #111116; border: 1px solid #d4af37; border-radius: 16px; padding: 40px 32px; box-shadow: 0 20px 50px rgba(0,0,0,0.8);">
                <div style="text-align: center; margin-bottom: 30px;">
                    <span class="section-eyebrow">Direct Appointment Request</span>
                    <h2 class="font-serif gold-gradient-text" style="font-size: 30px; margin-bottom: 8px;">
                        Select Date & Service
                    </h2>
                    <p style="font-size: 14px; color: #a69f94;">
                        Your appointment request will be confirmed by the salon.
                    </p>
                </div>

                <form id="dedicated-booking-form">
                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="jaynaan-form-group">
                            <label class="jaynaan-label" for="bk-name">Full Name *</label>
                            <input type="text" id="bk-name" class="jaynaan-input" placeholder="e.g. Fatima Tariq" required>
                        </div>

                        <div class="jaynaan-form-group">
                            <label class="jaynaan-label" for="bk-phone">Phone Number (WhatsApp) *</label>
                            <input type="tel" id="bk-phone" class="jaynaan-input" placeholder="e.g. 0309 1234567" required>
                        </div>
                    </div>

                    <div class="jaynaan-form-group">
                        <label class="jaynaan-label" for="bk-service">Choose Service or Deal *</label>
                        <select id="bk-service" class="jaynaan-select" required>
                            <option value="">-- Select from our Popular Services & Deals --</option>
                            <optgroup label="Promotional Deals">
                                <?php foreach ($deals as $d) : ?>
                                    <option value="<?php echo esc_attr($d['title'] . ' (' . $d['code'] . ' - Rs. ' . number_format($d['price']) . ')'); ?>">
                                        <?php echo esc_html($d['code'] . ': ' . $d['title'] . ' - Rs. ' . number_format($d['price'])); ?>
                                    </option>
                                <?php endforeach; ?>
                            </optgroup>
                            <optgroup label="Bridal & Makeup">
                                <option value="Royal Barat Bridal Suite (Rs. 15,999)">Royal Barat Bridal Suite (Rs. 15,999)</option>
                                <option value="Valima Dream Elegance (Rs. 14,999)">Valima Dream Elegance (Rs. 14,999)</option>
                                <option value="Nikkah & Engagement Softness (Rs. 9,999)">Nikkah & Engagement Softness (Rs. 9,999)</option>
                                <option value="Signature Model / Glamour Makeup (Rs. 3,499)">Signature Model / Glamour Makeup (Rs. 3,499)</option>
                            </optgroup>
                            <optgroup label="Hair Treatments">
                                <option value="Keratin / Rebonding / Extenso (From Rs. 4,999)">Keratin / Rebonding / Extenso (From Rs. 4,999)</option>
                                <option value="Balayage / Highlights Couture (From Rs. 4,499)">Balayage / Highlights Couture (From Rs. 4,499)</option>
                                <option value="Hair Botox Nanoplastia (From Rs. 7,999)">Hair Botox Nanoplastia (From Rs. 7,999)</option>
                            </optgroup>
                            <optgroup label="Waxing & Body">
                                <option value="Full Body Rica Wax (Rs. 4,000)">Full Body Rica Wax (Rs. 4,000)</option>
                                <option value="Full Body Sugar Wax (Rs. 2,500)">Full Body Sugar Wax (Rs. 2,500)</option>
                            </optgroup>
                            <option value="General Beauty Consultation">General In-Salon Consultation</option>
                        </select>
                    </div>

                    <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 16px;">
                        <div class="jaynaan-form-group">
                            <label class="jaynaan-label" for="bk-date">Preferred Date *</label>
                            <input type="date" id="bk-date" class="jaynaan-input" required>
                        </div>

                        <div class="jaynaan-form-group">
                            <label class="jaynaan-label" for="bk-time">Preferred Time Slot *</label>
                            <select id="bk-time" class="jaynaan-select" required>
                                <option value="11:30 AM">11:30 AM (Morning Slot)</option>
                                <option value="1:00 PM">1:00 PM (Afternoon Slot)</option>
                                <option value="3:00 PM">3:00 PM (Mid-Day Slot)</option>
                                <option value="5:00 PM">5:00 PM (Evening Slot)</option>
                                <option value="6:30 PM">6:30 PM (Night Slot)</option>
                            </select>
                        </div>
                    </div>

                    <div class="jaynaan-form-group">
                        <label class="jaynaan-label" for="bk-notes">Special Requests / Notes (Optional)</label>
                        <textarea id="bk-notes" class="jaynaan-textarea" rows="3" placeholder="Let us know if you need private bridal room, have sensitive skin, or wish to add companions..."></textarea>
                    </div>

                    <button type="submit" class="gold-btn" style="width: 100%; padding: 16px; font-size: 16px; margin-top: 10px;">
                        <?php echo jaynaan_icon('calendar'); ?>
                        <span>Submit Booking via WhatsApp</span>
                    </button>

                    <div id="bk-notice" style="margin-top: 16px;"></div>
                </form>

                <div style="margin-top: 30px; padding-top: 20px; border-top: 1px solid #1f1d19; text-align: center; font-size: 13px; color: #a69f94;">
                    Prefer phone booking? Call reception directly: 
                    <a href="tel:<?php echo esc_attr(jaynaan_sanitize_phone($info['phone'])); ?>" style="color: #d4af37; font-weight: 700; margin-left: 6px;">
                        <?php echo esc_html($info['phone_display']); ?>
                    </a>
                </div>
            </div>
        </div>
    </section>

    <script>
    document.addEventListener('DOMContentLoaded', function() {
        var bkForm = document.getElementById('dedicated-booking-form');
        if (bkForm) {
            // Set default date to tomorrow
            var tomorrow = new Date();
            tomorrow.setDate(tomorrow.getDate() + 1);
            var tomorrowStr = tomorrow.toISOString().split('T')[0];
            var dateInput = document.getElementById('bk-date');
            if (dateInput) {
                dateInput.min = new Date().toISOString().split('T')[0];
                dateInput.value = tomorrowStr;
            }

            bkForm.addEventListener('submit', function(e) {
                e.preventDefault();
                var name = document.getElementById('bk-name').value;
                var phone = document.getElementById('bk-phone').value;
                var service = document.getElementById('bk-service').value;
                var date = document.getElementById('bk-date').value;
                var time = document.getElementById('bk-time').value;
                var notes = document.getElementById('bk-notes').value;

                var text = "*NEW APPOINTMENT BOOKING*\n\n" +
                    "*Client:* " + name + "\n" +
                    "*Phone:* " + phone + "\n" +
                    "*Service:* " + service + "\n" +
                    "*Preferred Date:* " + date + "\n" +
                    "*Preferred Time Slot:* " + time + "\n" +
                    (notes ? "*Special Notes:* " + notes + "\n" : "") +
                    "\n_Booking request submitted via Jaynaan Beauty Saloon Website_";

                var waUrl = "https://wa.me/<?php echo esc_js($info['whatsapp']); ?>?text=" + encodeURIComponent(text);

                var notice = document.getElementById('bk-notice');
                if (notice) {
                    notice.innerHTML = '<div style="background:rgba(212,175,55,0.15); border:1px solid #d4af37; color:#f5ecd2; padding:14px; border-radius:10px; font-size:14px; text-align:center;">' +
                        '<strong style="display:block; color:#d4af37; margin-bottom:4px;">Request Received!</strong>' +
                        'Your appointment request will be confirmed by the salon. Opening WhatsApp to connect with salon reception...</div>';
                }

                setTimeout(function() {
                    window.open(waUrl, '_blank');
                }, 700);
            });
        }
    });
    </script>

</main>

<?php
get_footer();
