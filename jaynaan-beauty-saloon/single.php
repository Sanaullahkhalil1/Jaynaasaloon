<?php
/**
 * The template for displaying all single posts
 *
 * @package Jaynaan_Beauty_Saloon
 */

get_header();
?>

<main id="primary" class="site-main">

    <?php while (have_posts()) : the_post(); ?>

        <section class="page-banner">
            <div class="container">
                <span class="section-eyebrow">
                    <?php echo esc_html(get_the_date()); ?> • By <?php the_author(); ?>
                </span>
                <h1 class="page-banner-title"><?php the_title(); ?></h1>
            </div>
        </section>

        <section class="section-py" style="background-color: #09090c;">
            <div class="container" style="max-width: 860px;">
                <article id="post-<?php the_ID(); ?>" <?php post_class('entry-content'); ?> style="color: #c9c3b8; font-size: 16px; line-height: 1.8;">
                    <?php if (has_post_thumbnail()) : ?>
                        <div style="border-radius: 14px; overflow: hidden; margin-bottom: 32px; border: 1px solid #1f1d19;">
                            <?php the_post_thumbnail('large', ['style' => 'width: 100%; height: auto; display: block;']); ?>
                        </div>
                    <?php endif; ?>

                    <?php the_content(); ?>

                    <div style="margin-top: 40px; padding-top: 20px; border-top: 1px solid #1f1d19; display: flex; justify-content: space-between; flex-wrap: wrap; gap: 10px;">
                        <div style="font-size: 14px; color: #888;">
                            Categories: <?php the_category(', '); ?>
                        </div>
                        <div style="font-size: 14px; color: #888;">
                            <?php the_tags('Tags: ', ', '); ?>
                        </div>
                    </div>

                    <?php
                    // If comments are open or we have at least one comment, load up the comment template.
                    if (comments_open() || get_comments_number()) :
                        comments_template();
                    endif;
                    ?>
                </article>
            </div>
        </section>

    <?php endwhile; ?>

</main>

<?php
get_footer();
