<?php
get_header();
?>
<main class="main" role="main">
    <?php while (have_posts()) : the_post(); ?>
        <?php
        $trailer_url = bp_get_video_embed_url(get_field('trailer'));
        $title = get_the_title();
        ?>
        <article <?php post_class('project'); ?>>
            <header class="project__header">
                <div class="project__header-inner">
                    <div class="project__categories"></div>
                    <h1 class="project__title"><?php echo esc_html($title); ?></h1>
                </div>
            </header>

            <?php if (has_post_thumbnail() || $trailer_url) : ?>
                <div class="project-trailer js-trailer">
                    <?php if (has_post_thumbnail()) : ?>
                        <?php the_post_thumbnail('full', ['class' => 'project-trailer__image']); ?>
                    <?php endif; ?>

                    <?php if ($trailer_url) : ?>
                        <button
                            class="project-trailer__button js-trailer-button"
                            type="button"
                            data-embed-url="<?php echo esc_url($trailer_url); ?>"
                            data-title="<?php echo esc_attr(sprintf(__('Tráiler de %s', 'barbecho'), $title)); ?>"
                            aria-label="<?php echo esc_attr(sprintf(__('Ver tráiler de %s', 'barbecho'), $title)); ?>"
                        >
                            <?php get_template_part('template-parts/trailer-clapper'); ?>
                        </button>
                    <?php endif; ?>
                </div>
            <?php endif; ?>
        </article>

        <?php
        global $post;
        $related_projects = get_field('related-projects') ?: [];
        ?>
        <?php if ($related_projects) : ?>
            <section class="project-related">
                <h2 class="project-related__title text-5xl with-leading-slash"><?php esc_html_e('Otros proyectos', 'barbecho'); ?></h2>

                <div class="project-related__grid">
                    <?php foreach ($related_projects as $post) : setup_postdata($post); ?>
                        <?php get_template_part('template-parts/project-card'); ?>
                    <?php endforeach; ?>
                </div>
            </section>
            <?php wp_reset_postdata(); ?>
        <?php endif; ?>
    <?php endwhile; ?>
</main>
<?php get_footer(); ?>
