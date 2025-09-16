// Função para disparar evento de lead no Facebook Pixel
export const trackFacebookLead = (eventName: string = 'Lead') => {
  if (typeof window !== 'undefined' && (window as any).fbq) {
    (window as any).fbq('track', eventName);
  }
};

// Função para disparar evento de lead no Google Analytics
export const trackGoogleLead = (eventName: string = 'generate_lead', eventData: any = {}) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      event_category: 'engagement',
      event_label: 'lead_generation',
      ...eventData
    });
  }
};

// Função para disparar evento de conversão no Google Ads
export const trackGoogleAdsConversion = (eventName: string, eventData: any = {}) => {
  if (typeof window !== 'undefined' && (window as any).gtag) {
    (window as any).gtag('event', eventName, {
      send_to: 'AW-17392000453',
      event_category: 'conversion',
      ...eventData
    });
  }
};

// Função para rastrear clique no WhatsApp
export const trackWhatsAppClick = (source: string = 'unknown') => {
  trackFacebookLead('Contact');
  trackGoogleLead('contact', { method: 'whatsapp', source });
  trackGoogleAdsConversion('whatsapp_click', {
    event_label: source,
    value: 1
  });
  
  console.log(`WhatsApp click tracked from: ${source}`);
};

// Função para rastrear clique em CTA
export const trackCTAClick = (source: string = 'unknown', ctaType: string = 'generic') => {
  trackFacebookLead('Lead');
  trackGoogleLead('generate_lead', { source, cta_type: ctaType });
  trackGoogleAdsConversion('cta_click', {
    event_label: `${ctaType}_${source}`,
    value: 1
  });
  
  console.log(`CTA click tracked: ${ctaType} from ${source}`);
};

// Função para rastrear envio de formulário
export const trackFormSubmit = (formId: string = 'unknown') => {
  trackFacebookLead('Lead');
  trackGoogleLead('generate_lead', { method: 'form', form_id: formId });
  trackGoogleAdsConversion('form_submit', {
    event_label: formId,
    value: 5
  });
  
  console.log(`Form submission tracked: ${formId}`);
};

// Função combinada para disparar ambos os eventos
export const trackLead = (source: string = 'unknown', leadType: string = 'generic') => {
  trackFacebookLead('Lead');
  trackGoogleLead('generate_lead', { source, lead_type: leadType });
  trackGoogleAdsConversion('conversion', {
    event_label: `${leadType}_${source}`,
    value: 3
  });
  
  console.log(`Lead tracked: ${leadType} from ${source}`);
};

// Declaração de tipos para TypeScript
declare global {
  interface Window {
    fbq: any;
    gtag: any;
  }
}