export const bookOffer = {
  title: '70 Frases que te Impedem de ter Dinheiro',
  subtitle: 'Aprenda a identificar as crenças limitantes sobre dinheiro e como se livrar delas.',
  priceCents: 5390,
  physical: true,
  ebookIncluded: false,
  freeShipping: true,
  shippingRegion: 'Brasil',
  carrier: 'Correios',
  appMonths: 3,
  guaranteeDays: 7,
  meetingDay: 'sábado',
  meetingTime: '19h',
  checkoutUrl: '',
  testimonialsApprovedWithoutTranscript: false,
  trackingEnabled: false,
  groupUrl: 'https://chat.whatsapp.com/IPvcK8LkJeW2zt7NSHAebq',
  supportUrl: 'https://wa.me/5519992085327',
  contactEmail: 'contato@figtree-ia.com',
} as const;
export const bookPrice = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' }).format(bookOffer.priceCents / 100);
// Integration points only. Do not install a provider or dispatch a purchase event
// on page view; a future approved integration must verify payment first.
export const bookTrackingPoints = { checkout: 'book70.checkout', verifiedPurchase: 'book70.purchase.verified' } as const;
