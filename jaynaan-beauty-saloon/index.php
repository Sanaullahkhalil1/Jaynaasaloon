<?php
/**
 * The main template file
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();
?>

<main id="primary" class="site-main">

    <section class="page-banner">
        <div class="container">
            <span class="section-eyebrow">Salon Journal & Updates</span>
            <h1 class="page-banner-title">Beauty Insights & News</h1>
            <p class="page-banner-desc">Latest tips on bridal prep, hair health, and skin treatments from Jaynaan Beauty Saloon.</p>
        </div>
    </section>

    <section class="section-py" style="background-color: #09090c;">
        <div class="container">
            <?php if (have_posts()) : ?>
                <div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(300px, 1fr)); gap: 24px;">
                    <?php while (have_posts()) : the_post(); ?>
                        <article id="post-<?php the_ID(); ?>" class="salon-card gold-card-hover">
                            <?php if (has_post_thumbnail()) : ?>
                                <div class="card-img-wrapper">
                                    <?php the_post_thumbnail('medium_large'); ?>
                                </div>
                            <?php endif; ?>
                            <div class="card-body">
                                <span style="font-size: 11px; color: #d4af37; text-transform: uppercase; font-weight: 600; display: block; margin-bottom: 4px;">
                                    <?php echo esc_html(get_the_date()); ?>
                                </span>
                                <h2 class="card-title" style="font-size: 18px;">
                                    <a href="<?php the_permalink(); ?>" style="color: inherit; text-decoration: none;"><?php the_title(); ?></a>
                                </h2>
                                <p class="card-desc"><?php echo wp_trim_words(get_the_excerpt(), 20); ?></p>
                                <a href="<?php the_permalink(); ?>" class="gold-outline-btn" style="font-size: 12px; padding: 6px 14px; margin-top: 10px;">
                                    <span>Read Article</span>
                                    <?php echo jaynaan_icon('arrow-right'); ?>
                                </a>
                            </div>
                        </article>
                    <?php endwhile; ?>
                </div>

                <div style="margin-top: 40px; text-align: center;">
                    <?php the_posts_pagination(); ?>
                </div>
            <?php else : ?>
                <div style="text-align: center; color: #a69f94; padding: 60px 0;">
                    <p>No blog posts found.</p>
                </div>
            <?php endif; ?>
        </div>
    </section>

</main>

<?php
get_footer();
