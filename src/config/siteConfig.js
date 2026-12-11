export const SITE_CONFIG = {
  institution: {
    shortName: 'CETPRO "San José Obrero"',
    fullName: 'Centro de Educación Técnico-Productiva "San José Obrero"',
    dre: 'DRE Ica',
    ugel: 'UGEL Ica',
    modality: 'Educación Técnico-Productiva',
    director: 'Mag. TRUDY M. SAAVEDRA NEYRA',
    localCode: '213657',
    modularCode: '1671239',
    creationRdr: 'R.D.R. N.º 0679-1989',
    conversionRdr: 'R.D.R. N.º 7809-2014',
    anniversaryDate: '14 de junio',
    patronDate: '1 de mayo (San José Obrero)',
    address:
      'Colinas de Fonavi La Angostura Q 2 (Q, 11004), distrito de Subtanjalla, provincia de Ica, región Ica',
    shortAddress: 'Colinas de Fonavi La Angostura Q 2 (Q, 11004), Subtanjalla - Ica',
    schedule: 'Lunes a viernes: turno tarde / noche (según especialidad)',
  },

  contact: {
    whatsappNumber: '978588176',
    whatsappDisplay: '+51 978 588 176',
    whatsappDefaultMessage:
      'Hola, deseo información sobre las matrículas en el CETPRO San José Obrero',

    phoneDisplay: '+51 978 588 176',
    phoneHref: 'tel:+51978588176',

    institutionalEmail: 'sanjoseobreroica@gmail.com',
    emailHref: 'mailto:sanjoseobreroica@gmail.com',

    facebookUrl: 'https://www.facebook.com/profile.php?id=100057174021380',

    location: {
      lat: -14.036688,
      lng: -75.748063,
      mapsAddressLabel: 'Q, 11004',
      plusCode: 'X772+8P Ica',
      reference: 'Junto a la Loza Deportiva Fonavi Las Colinas — La Angostura, Subtanjalla',
    },

    googleMapsHybridEmbedUrl:
      'https://maps.google.com/maps?q=-14.036688,-75.748063&hl=es&z=18&t=h&output=embed',
    googleMapsRoadmapEmbedUrl:
      'https://maps.google.com/maps?q=-14.036688,-75.748063&hl=es&z=18&t=m&output=embed',
    googleMapsDirectUrl:
      'https://www.google.com/maps/search/?api=1&query=-14.036688,-75.748063',
    googleMapsDirectionsUrl:
      'https://www.google.com/maps/dir/?api=1&destination=-14.036688,-75.748063',
  },

  mailProvider: {
    preferred: 'formspree',
    formspreeEndpoint: 'https://formspree.io/f/[TU_ID_FORMSPREE]',
    emailjs: {
      serviceId: '[TU_EMAILJS_SERVICE_ID]',
      templateId: '[TU_EMAILJS_TEMPLATE_ID]',
      publicKey: '[TU_EMAILJS_PUBLIC_KEY]',
    },
  },
};

export function getWhatsAppUrl(customMessage) {
  const message = encodeURIComponent(
    customMessage || SITE_CONFIG.contact.whatsappDefaultMessage
  );
  const rawNumber = SITE_CONFIG.contact.whatsappNumber;
  const isPlaceholder = !rawNumber || rawNumber.includes('[') || rawNumber.includes('X');
  const cleanPhone = isPlaceholder
    ? '51978588176'
    : `51${rawNumber.replace(/\D/g, '').replace(/^51/, '')}`;

  return `https://wa.me/${cleanPhone}?text=${message}`;
}
