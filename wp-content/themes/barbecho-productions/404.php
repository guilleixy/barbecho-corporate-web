<?php
get_header();
?>
<main class="error-404">
    <h1 class="error-404__title">404</h1>
    <div class="error-404__quote">
        <div class="error-404__clapper" aria-hidden="true">
            <div class="error-404__clapper-stick"></div>
            <div class="error-404__clapper-board"></div>
        </div>
        <p>Toto, tengo la sensación de que ya no estamos en Kansas.</p>
    </div>
    <p class="error-404__back">
        <?php esc_html_e('Página no encontrada.', 'barbecho'); ?>
        <a class="error-404__link" href="<?php echo esc_url(home_url('/')); ?>"><?php esc_html_e('Volver al inicio', 'barbecho'); ?></a>
    </p>
</main>
<?php get_footer(); ?>
