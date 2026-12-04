export const SITE_CONFIG = {
  brandName: 'Krebo',
  brandSuffix: 'Solutions',
  brandTagline: {
    id: 'Solusi Teknologi Terpadu — Web, Mobile, Jaringan, Server, AI Agent, IoT & Bisnis',
    en: 'Integrated Tech Solutions — Web, Mobile, Network, Server, AI Agents, IoT & Business',
  },
  location: 'Indonesia (Remote & On-Site)',
  whatsappDisplay: '+62 851 3630 0808',
  whatsappNumber: '6285136300808',
  defaultWaGreeting: {
    id: 'Halo! Saya tertarik berkonsultasi mengenai pembuatan sistem/proyek teknologi (Website, Mobile, Jaringan, Server, AI Agent, IoT, atau Bisnis).',
    en: 'Hello! I would like to consult about building a technology project (Website, Mobile, Network, Server, AI Agent, IoT, or Business System).',
  },
} as const;

export function buildWhatsAppUrl(customMessage?: string): string {
  const msg = customMessage?.trim() || SITE_CONFIG.defaultWaGreeting.id;
  return `https://wa.me/${SITE_CONFIG.whatsappNumber}?text=${encodeURIComponent(msg)}`;
}
