<article class="news-card">
    <a class="news-card__link" href="<?php the_permalink(); ?>">
        <div>
            <?php if (has_post_thumbnail()) : ?>
                <div class="news-card__thumbnail">
                    <?php the_post_thumbnail('large'); ?>
                </div>
            <?php endif; ?>
            <time class="news-card__date text-sm" datetime="<?php echo esc_attr(get_the_date('c')); ?>">
                <?php echo esc_html(get_the_date('d/m/Y')); ?>
            </time>

            <h2 class="news-card__title text-2xl"><?php the_title(); ?></h2>
        </div>
        <div class="news-card__cta text-lg">
            Leer más
        </div>
    </a>
</article>
