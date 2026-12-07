import type { Art } from './Img';

/** Ask the site's map viewer to open a picture full screen. */
export function openViewer(a: Art, caption?: string) {
  window.dispatchEvent(new CustomEvent('cw-view', { detail: { a, caption } }));
}
