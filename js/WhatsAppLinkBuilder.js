/**
 * SRP: Construcción segura de enlaces wa.me codificados.
 */
export class WhatsAppLinkBuilder {
  constructor(phoneNumber, brandName) {
    this.phoneNumber = phoneNumber;
    this.brandName = brandName;
  }

  buildUrl(message) {
    return `https://wa.me/${this.phoneNumber}?text=${encodeURIComponent(message)}`;
  }

  buildProductInquiry(title, price) {
    const msg = `Hola ${this.brandName}, vi la vista rápida de "${title}" (${price}) y me gustaría pedirlo.`;
    return this.buildUrl(msg);
  }

  buildCustomInquiry(topic) {
    const msg = `Hola ${this.brandName}, quiero consultar por: ${topic}.`;
    return { message: msg, url: this.buildUrl(msg) };
  }
}
