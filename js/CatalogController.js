/**
 * SRP + DRY: Controlador de filtrado del catálogo y salto desde rubros Bento.
 */
export class CatalogController {
  constructor(chipSelector, cardSelector, catalogSectionId) {
    this.chips = document.querySelectorAll(chipSelector);
    this.cards = document.querySelectorAll(cardSelector);
    this.catalogSection = document.getElementById(catalogSectionId);
    this._bindEvents();
  }

  _bindEvents() {
    this.chips.forEach((btn) => {
      btn.addEventListener('click', () => {
        this.filter(btn.getAttribute('data-filter'));
      });
    });
  }

  filter(category) {
    this.chips.forEach((c) => {
      const active = c.getAttribute('data-filter') === category;
      c.setAttribute('aria-pressed', active ? 'true' : 'false');
      c.classList.toggle('bg-light-primary', active);
      c.classList.toggle('text-light-on-primary', active);
      c.classList.toggle('bg-light-surface-container-lowest', !active);
      c.classList.toggle('text-light-on-surface', !active);
      c.classList.toggle('border', !active);
      c.classList.toggle('border-light-outline-variant', !active);
    });

    this.cards.forEach((card) => {
      const match = category === 'all' || card.getAttribute('data-category') === category;
      card.classList.toggle('hidden', !match);
    });
  }

  jumpTo(category) {
    this.filter(category);
    if (this.catalogSection) {
      this.catalogSection.scrollIntoView({ behavior: 'smooth' });
    }
  }
}
