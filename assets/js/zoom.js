// Initialize medium zoom.
$(document).ready(function() {
  medium_zoom = mediumZoom('[data-zoomable]:not(.preview)', {
    background: getComputedStyle(document.documentElement)
        .getPropertyValue('--global-bg-color') + 'ee',  // + 'ee' for trasparency.
  });

  const previews = document.querySelectorAll('img.preview[data-zoomable]');
  if (!previews.length) return;

  // Use the original file and size it independently of its pixel dimensions.
  const viewer = document.createElement('dialog');
  viewer.className = 'publication-zoom';
  const image = new Image();
  image.className = 'rounded z-depth-1';
  viewer.append(image);
  document.body.append(viewer);

  let activePreview;

  function sizeImage() {
    const { width, height } = activePreview.getBoundingClientRect();
    const viewport = document.documentElement;
    const preferredWidth = Math.max(viewport.clientWidth * 0.8, width * 1.5);
    const fitWidth = Math.min(viewport.clientWidth * 0.98, viewport.clientHeight * 0.96 * width / height);

    // On very short screens, allow scrolling rather than shrinking the preview.
    image.style.width = Math.max(width * 1.08, Math.min(preferredWidth, fitWidth)) + 'px';
  }

  previews.forEach((preview) => {
    preview.addEventListener('click', () => {
      activePreview = preview;
      preview.classList.add('preview-open');
      image.src = preview.src;
      image.alt = preview.alt;
      sizeImage();
      viewer.showModal();
      window.addEventListener('resize', sizeImage);
    });
  });
  viewer.addEventListener('close', () => {
    window.removeEventListener('resize', sizeImage);
    activePreview.classList.remove('preview-open');
  });
  viewer.addEventListener('click', () => viewer.close());
  viewer.addEventListener('wheel', () => {
    if (viewer.scrollHeight <= viewer.clientHeight) viewer.close();
  }, { passive: true });
});
