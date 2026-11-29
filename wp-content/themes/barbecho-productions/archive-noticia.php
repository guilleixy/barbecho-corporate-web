<?php get_header(); ?>

<main class="main" role="main">
    <?php get_template_part('template-parts/hero', null, [
        'title' => 'Novedades',
        'thumbnail_id' => null,
    ]); ?>

    <section class="news-archive-section">
        <?php if (have_posts()) : ?>
            <div class="news-archive-section__grid">
                <?php while (have_posts()) : the_post(); ?>
                    <?php get_template_part('template-parts/news-card'); ?>
                <?php endwhile; ?>
            </div>

            <?php the_posts_pagination(); ?>
        <?php else : ?>
            <p>No hay novedades disponibles.</p>
        <?php endif; ?>
    </section>
</main>

<?php get_footer(); ?>
