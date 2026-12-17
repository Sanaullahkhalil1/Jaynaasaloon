<?php
/**
 * The template for displaying all default WordPress pages
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();
?>

<main id="primary" class="site-main">

    <?php while (have_posts()) : the_post(); ?>

        <section class="page-banner">
            <div class="container">
                <h1 class="page-banner-title"><?php the_title(); ?></h1>
                <?php if (has_excerpt()) : ?>
                    <p class="page-banner-desc"><?php echo get_the_excerpt(); ?></p>
                <?php endif; ?>
            </div>
        </section>

        <section class="section-py" style="background-color: #09090c; min-height: 400px;">
            <div class="container" style="max-width: 900px;">
                <article id="post-<?php the_ID(); ?>" <?php post_class('entry-content'); ?> style="color: #c9c3b8; font-size: 16px; line-height: 1.8;">
                    <?php if (has_post_thumbnail()) : ?>
                        <div style="border-radius: 12px; overflow: hidden; margin-bottom: 30px; border: 1px solid #1f1d19;">
                            <?php the_post_thumbnail('large', ['style' => 'width: 100%; height: auto; display: block;']); ?>
                        </div>
                    <?php endif; ?>

                    <?php
                    the_content();

                    wp_link_pages([
                        'before' => '<div class="page-links">' . esc_html__('Pages:', 'jaynaan-beauty-saloon'),
                        'after'  => '</div>',
                    ]);
                    ?>
                </article>
            </div>
        </section>

    <?php endwhile; ?>

</main>

<?php
get_footer();
