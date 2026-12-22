import type { ImageMetadata } from 'astro';
import almond from '../assets/images/chambre-amandier.webp';
import village from '../assets/images/chambre-village.webp';
import villageDesk from '../assets/images/chambre-village-bureau.webp';
import shower from '../assets/images/salle-de-bain-douche.webp';
import marble from '../assets/images/suite-marbre.webp';
import clay from '../assets/images/suite-terre-cuite.webp';
import lounge from '../assets/images/suite-salon.webp';
import bath from '../assets/images/salle-de-bain-baignoire.webp';

export interface Photo {
  src: ImageMetadata;
  alt: string;
}

export interface Room {
  id: 'chambre' | 'suite';
  name: string;
  /** Nombre de chambres de ce type */
  count: number;
  maxGuests: number;
  /** Prix par nuit pour la chambre, taxe de séjour incluse (en euros) */
  price: number;
  area: string;
  summary: string;
  details: string[];
  photos: [Photo, ...Photo[]];
}

export const rooms: Room[] = [
  {
    id: 'chambre',
    name: 'Chambre pour deux',
    count: 5,
    maxGuests: 2,
    price: 130,
    area: 'Environ 20 m²',
    summary: 'Un grand lit ou deux lits simples, un bureau et une salle de bain rien que pour vous.',
    details: ['Lit double ou deux lits simples', 'Salle de bain privative avec douche', 'Bureau et télévision'],
    // TODO(client): confirmer quelle photo correspond à quel type de chambre
    photos: [
      { src: almond, alt: 'Chambre à deux lits devant une fresque bleue d’amandier en fleurs' },
      { src: village, alt: 'Chambre à deux lits devant une fresque de village provençal aux tons terracotta' },
      { src: villageDesk, alt: 'Bureau, télévision murale et rideaux rouges de la chambre' },
      { src: shower, alt: 'Salle de bain avec douche, WC suspendu et vasque sur plan en bois' },
    ],
  },
  {
    id: 'suite',
    name: 'Suite pour quatre',
    count: 3,
    maxGuests: 4,
    price: 180,
    area: 'Environ 48 m²',
    summary: 'De la place pour une famille ou des amis, avec un coin salon pour se retrouver.',
    details: ['Jusqu’à quatre couchages', 'Coin salon avec canapé', 'Salle de bain privative'],
    photos: [
      { src: marble, alt: 'Suite avec deux lits et une fresque effet marbre bleu nuit et or' },
      { src: clay, alt: 'Deux lits sous des formes peintes couleur terre cuite' },
      { src: lounge, alt: 'Coin salon de la suite avec canapé, bureau et télévision' },
      { src: bath, alt: 'Salle de bain avec baignoire et vasque sur plan en bois' },
    ],
  },
];

export const roomEquipment = [
  'Climatisation',
  'Wi-Fi gratuit',
  'Télévision à écran plat',
  'Bouilloire, café, thé et tisane',
  'Sèche-cheveux',
  'Serviettes et produits de toilette',
];

export const totalGuests = rooms.reduce((sum, room) => sum + room.count * room.maxGuests, 0);
