/**
 * SRP: Controlador de consultas personalizadas por WhatsApp.
 */
export class CustomInquiryController {
  constructor(buttonSelector, previewId, linkId, linkBuilder) {
    this.buttons = document.querySelectorAll(buttonSelector);
    this.previewEl = document.getElementById(previewId);
    this.linkEl = document.getElementById(linkId);
    this.linkBuilder = linkBuilder;
  }

  select(btn, topic) {
    this.buttons.forEach((b) => {
      b.setAttribute('aria-pressed', 'false');
      b.classList.remove('bg-light-primary', 'text-light-on-primary');
      b.classList.add('bg-light-surface-container', 'text-light-on-surface', 'border', 'border-light-outline-variant');
    });

    btn.setAttribute('aria-pressed', 'true');
    btn.classList.remove('bg-light-surface-container', 'text-light-on-surface', 'border', 'border-light-outline-variant');
    btn.classList.add('bg-light-primary', 'text-light-on-primary');

    const { message, url } = this.linkBuilder.buildCustomInquiry(topic);
    if (this.previewEl) this.previewEl.textContent = `"${message}"`;
    if (this.linkEl) this.linkEl.href = url;
  }
}
