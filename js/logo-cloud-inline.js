/**
 * Boodoo Logo Cloud Inline — Zero-dependency script.
 * Ensures seamless infinite tracks on any screen width and dispatches boodoo:logo-inline-click.
 */

class LogoCloudInline {
  constructor(element) {
    this.el = element;
    this.el.querySelectorAll('.boodoo-logo-inline__track').forEach((track) => {
      const originalHtml = track.innerHTML;
      const minWidth = Math.max(window.innerWidth * 2, 2400);
      while (track.scrollWidth < minWidth) {
        track.insertAdjacentHTML('beforeend', originalHtml);
      }
    });

    this._onClick = (e) => {
      const item = e.target.closest('.boodoo-logo-inline__item');
      if (!item) return;
      this.el.dispatchEvent(
        new CustomEvent('boodoo:logo-inline-click', {
          bubbles: true,
          detail: { name: item.textContent.trim() },
        })
      );
    };
    this.el.addEventListener('click', this._onClick);
  }

  dispose() {
    this.el.removeEventListener('click', this._onClick);
  }
}

function initLogoCloudInlines(root = document) {
  return Array.from(root.querySelectorAll('[data-boodoo="logo-cloud-inline"]'), (n) => new LogoCloudInline(n));
}

if (typeof window !== 'undefined') {
  window.LogoCloudInline = LogoCloudInline;
  window.initLogoCloudInlines = initLogoCloudInlines;
}

if (typeof document !== 'undefined') {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => initLogoCloudInlines());
  } else {
    initLogoCloudInlines();
  }
}
