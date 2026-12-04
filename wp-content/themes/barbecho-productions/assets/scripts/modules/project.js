export const initProject = () => {
  const button = document.querySelector('.js-trailer-button');

  if (!button) {
    return;
  }

  button.addEventListener('click', () => {
    const container = button.closest('.js-trailer');
    const iframe = document.createElement('iframe');

    iframe.className = 'project-trailer__iframe';
    iframe.src = button.dataset.embedUrl;
    iframe.title = button.dataset.title || '';
    iframe.allow = 'autoplay; fullscreen; picture-in-picture; encrypted-media';
    iframe.allowFullscreen = true;

    container.replaceChildren(iframe);
    iframe.focus();
  }, { once: true });
}
