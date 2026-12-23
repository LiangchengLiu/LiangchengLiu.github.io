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

  previews.forEach((preview) => {
    preview.addEventListener('click', () => {
      image.src = preview.src;
      image.alt = preview.alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('click', () => viewer.close());
  viewer.addEventListener('wheel', () => viewer.close(), { passive: true });
});
