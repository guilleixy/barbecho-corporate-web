<!DOCTYPE html>
<html <?php language_attributes(); ?>>
    <head>
        <meta charset="<?php bloginfo('charset'); ?>">
        <meta name="viewport" content="width=device-width, initial-scale=1.0, minimum-scale=1.0">
        <?php wp_head(); ?>
    </head>
    <body <?php body_class(); ?>>
        <?php wp_body_open(); ?>
        <header class="header" role="banner">
            <div class="header__logo-wrap text-3xl">
                <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="header__logo">
                    barbecho
                </a>
            </div>
            <div class="header__navigation gap-xs" id="site-navigation">
                <nav role="navigation" aria-label="<?php esc_attr_e('Menú principal', 'barbecho-productions'); ?>">
                    <?php wp_nav_menu(['theme_location' => 'header', 'menu_class' => 'nav nav--header text-2xl']); ?>
                </nav>
            </div>
            <button type="button" class="nav-burger js-menu-toggle" aria-controls="site-navigation" aria-expanded="false" aria-label="<?php esc_attr_e('Abrir menú', 'barbecho-productions'); ?>">
                <span class="nav-burger__line"></span>
                <span class="nav-burger__line"></span>
                <span class="nav-burger__line"></span>
            </button>
        </header>
