/**
 * SRP: Controlador del Modal de Vista Rápida (Quick View) sin checkout.
 */
export class QuickViewModal {
  constructor(modalId, products, linkBuilder) {
    this.modal = document.getElementById(modalId);
    this.products = products;
    this.linkBuilder = linkBuilder;

    this.elCategory = document.getElementById('qv-category');
    this.elTitle = document.getElementById('qv-title');
    this.elPrice = document.getElementById('qv-price');
    this.elDesc = document.getElementById('qv-desc');
    this.elDetails = document.getElementById('qv-details');
    this.elImage = document.getElementById('qv-image');
    this.elWaLink = document.getElementById('qv-wa-link');

    this._bindEvents();
  }

  _bindEvents() {
    if (!this.modal) return;
    this.modal.addEventListener('click', (e) => {
      if (e.target === this.modal) this.modal.close();
    });
  }

  open(productId) {
    const p = this.products[productId];
    if (!p || !this.modal) return;

    this.elCategory.textContent = p.category;
    this.elTitle.textContent = p.title;
    this.elPrice.textContent = p.price;
    this.elDesc.textContent = p.desc;
    this.elDetails.textContent = p.details;
    this.elImage.src = p.image;
    this.elImage.alt = p.title;
    this.elWaLink.href = this.linkBuilder.buildProductInquiry(p.title, p.price);

    this.modal.showModal();
  }
}
