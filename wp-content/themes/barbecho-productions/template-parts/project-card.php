<article class="project-card">
    <a class="project-card__link" href="<?php the_permalink(); ?>">
        <h3 class="project-card__title text-md with-leading-slash"><?php the_title(); ?></h3>

        <div class="project-card__thumbnail">
            <?php if (has_post_thumbnail()) : ?>
                <?php the_post_thumbnail('large'); ?>
            <?php endif; ?>
        </div>
    </a>
</article>
