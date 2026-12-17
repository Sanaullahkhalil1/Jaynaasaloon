<?php
/**
 * The template for displaying 404 pages (not found)
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();

$info = jaynaan_get_salon_info();
?>

<main id="primary" class="site-main">

    <section class="section-py" style="background-color: #09090c; min-height: 60vh; display: flex; align-items: center;">
        <div class="container" style="text-align: center; max-width: 600px;">
            <div class="font-serif gold-gradient-text" style="font-size: 80px; font-weight: 700; line-height: 1;">404</div>
            <h1 class="font-serif" style="color: #fff; font-size: 28px; margin: 16px 0 12px;">Page Not Found</h1>
            <p style="color: #a69f94; font-size: 15px; margin-bottom: 28px;">
                The page you are looking for might have been removed, had its name changed, or is temporarily unavailable.
            </p>

            <div style="display: flex; justify-content: center; gap: 14px; flex-wrap: wrap;">
                <a href="<?php echo esc_url(home_url('/')); ?>" class="gold-btn">
                    <span>Return to Home</span>
                </a>
                <a href="<?php echo esc_url(home_url('/services/')); ?>" class="gold-outline-btn">
                    <span>View Services Menu</span>
                </a>
            </div>
        </div>
    </section>

</main>

<?php
get_footer();
