import { CONFIG } from './config.js';
import { WhatsAppLinkBuilder } from './WhatsAppLinkBuilder.js';
import { QuickViewModal } from './QuickViewModal.js';
import { CatalogController } from './CatalogController.js';
import { CustomInquiryController } from './CustomInquiryController.js';

/**
 * DIP: Composición e inyección de dependencias de Artesanías Tuky.
 */
document.addEventListener('DOMContentLoaded', () => {
  const linkBuilder = new WhatsAppLinkBuilder(CONFIG.whatsappNumber, CONFIG.brandName);
  const quickView = new QuickViewModal('quick-view-modal', CONFIG.products, linkBuilder);
  const catalog = new CatalogController('.filter-chip', '.product-card', 'catalogo');
  const customInquiry = new CustomInquiryController('.custom-topic-btn', 'custom-wa-preview', 'custom-wa-link', linkBuilder);

  window.openQuickView = (id) => quickView.open(id);
  window.jumpToCategory = (category) => catalog.jumpTo(category);
  window.selectCustomTopic = (btn, topic) => customInquiry.select(btn, topic);
});
