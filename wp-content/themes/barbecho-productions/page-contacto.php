<?php get_header(); ?>

<main class="contact" role="main">
    <?php get_template_part('template-parts/hero', null, [
        'title' => 'Contacto',
        'thumbnail_id' => null,
    ]); ?>
    <section class="contact__stage js-contact-stage">
        <address class="contact__info">
            <p>
                C. de Miguel Servet,<br>
                34, Casco Antiguo,<br>
                50008 Zaragoza
            </p>
            <p>
                <a href="mailto:barbechoproductions@gmail.com">barbechoproductions@gmail.com</a><br>
                <a href="tel:+34635514415">635 51 44 15</a>
            </p>
        </address>

        <div class="clapper js-clapper">
            <div class="clapper__stick js-clapper-stick"></div>
            <form class="clapper__board" method="post">
                <h2 class="clapper__heading">Envíanos un mensaje</h2>
                <label class="clapper__field">
                    <span class="clapper__label">Correo</span>
                    <input class="clapper__input" type="email" name="correo" autocomplete="email" required>
                </label>
                <label class="clapper__field">
                    <span class="clapper__label">Asunto</span>
                    <input class="clapper__input" type="text" name="asunto" required>
                </label>
                <label class="clapper__field clapper__field--message">
                    <span class="clapper__label">Mensaje</span>
                    <textarea class="clapper__input" name="mensaje" rows="3" required></textarea>
                </label>
                <button class="btn btn--inverse clapper__submit" type="submit">Enviar</button>
            </form>
        </div>
    </section>
</main>

<?php get_footer(); ?>
