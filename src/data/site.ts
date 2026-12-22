/** Source unique des informations client. Statut de chaque donnée : docs/CONTENT.md */
export const site = {
  name: 'Massilia Green House',
  title: 'Chambres et suites à la Pointe Rouge, Marseille',
  description:
    'Cinq chambres et trois suites climatisées autour d’un jardin, à 300 m de la plage de la Pointe Rouge et aux portes des Calanques de Marseille.',
  phone: { display: '04 91 72 18 14', href: 'tel:+33491721814' },
  address: { street: '31 traverse Prat', postalCode: '13008', city: 'Marseille' },
  stay: { checkIn: '16 h', checkInIso: '16:00', checkOut: '10 h', checkOutIso: '10:00' },
  maps: {
    embedUrl: 'https://www.google.com/maps?q=31+traverse+Prat+13008+Marseille&output=embed',
    url: 'https://www.google.com/maps/search/?api=1&query=31+traverse+Prat+13008+Marseille',
  },
  videoId: 'D6Dv571ydcA',
  diveCenter: { name: 'Massilia Plongée', url: 'https://massiliaplongee.fr' },
  /**
   * Adresse du moteur de réservation (synchronisé avec Booking, paiement Stripe).
   * null = pas encore choisi : la page Réserver affiche l'estimation et renvoie au téléphone.
   */
  bookingUrl: null as string | null,
  legal: {
    // DEEP SUB exploite l'hébergement et la restauration (Massilia Plongée = la plongée)
    company: 'DEEP SUB',
    siret: '', // TODO(client): SIRET, forme juridique et capital de DEEP SUB
    publisher: 'Anne Lerebourg',
    host: '', // TODO(client): hébergeur à choisir avant la mise en ligne
  },
};
