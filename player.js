(() => {
  const movie = document.getElementById('movie');
  const watch = document.getElementById('watch');
  watch.addEventListener('click', event => {
    if (event.ctrlKey || event.altKey || event.metaKey || event.shiftKey || event.button !== 0) return;
    if (movie.paused) movie.play().catch(() => { /* Native controls stay available. */ });
  });
  document.addEventListener('visibilitychange', () => {
    if (document.hidden && !document.pictureInPictureElement) movie.pause();
  });
  if ('IntersectionObserver' in window) {
    new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting && movie.currentTime > 0 && !document.pictureInPictureElement) movie.pause();
    }).observe(movie);
  }
})();
