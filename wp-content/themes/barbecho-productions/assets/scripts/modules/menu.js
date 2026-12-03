const $ = window.jQuery

const BREAKPOINT_NAV = 1000;

/**
 * Mobile navigation (burger menu)
 */

const setMenu = (open) => {
  const label = open ? 'Cerrar menú' : 'Abrir menú';
  $('.js-menu-toggle')
    .toggleClass('open', open)
    .attr({ 'aria-expanded': open, 'aria-label': label });
  $('.header__navigation').toggleClass('open', open);
  $('body').toggleClass('menu-open', open);
};

const isOpen = () => $('body').hasClass('menu-open');

export const initMenu = () => {
  $('.js-menu-toggle').on('click', (event) => {
    event.preventDefault();
    setMenu(!isOpen());
  });

  $('.header__navigation a').on('click', () => setMenu(false));

  $(document).on('keydown', (event) => {
    if (event.key === 'Escape' && isOpen()) setMenu(false);
  });

  $(window).on('resize', () => {
    if (window.innerWidth > BREAKPOINT_NAV && isOpen()) setMenu(false);
  });
}
