        <footer class="footer" role="contentinfo">
            <div class="footer__socials text-4xl">
                <?php
                wp_nav_menu([
                    'menu' => 'Redes sociales',
                    'menu_class' => 'nav nav--socials',
                    'fallback_cb' => false,
                ]);
                ?>
            </div>
            <div class="footer__content">
                <div class="footer__content__links text-4xl">
                    <?php
                    wp_nav_menu([
                        'theme_location' => 'footer',
                        'menu_class' => 'nav nav--footer',
                        'fallback_cb' => false,
                    ]);
                    ?>
                </div>
                <div class="footer__content__contact text-4xl">
                    <ul>
                        <li>
                            C. de Miguel Servet, 34, Casco Antiguo, 50008 Zaragoza
                        </li>
                        <li>
                            635 51 44 15
                        </li>
                    </ul>
                </div>
            </div>
            <div class="footer__title">
                <p class="footer__title__header">barbecho</p>
                <p class="footer__title__text text-4xl">productions</p>
            </div>
            <div class="footer__legal">
                ©2026 Todos los derechos reservados
            </div>
        </footer>
        <?php wp_footer(); ?>
    </body>
</html>
