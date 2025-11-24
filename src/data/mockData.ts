export interface Establishment {
  id: string;
  name: string;
  type: 'hopital' | 'clinique' | 'pharmacie' | 'laboratoire';
  address: string;
  phone: string;
  latitude: number;
  longitude: number;
  image: string;
  rating: number;
  openingHours: string;
  services: string[];
  professionals: Professional[];
}

export interface Professional {
  id: string;
  name: string;
  specialty: string;
  image: string;
}

export const establishments: Establishment[] = [
  {
    id: '1',
    name: 'Hôpital National Donka',
    type: 'hopital',
    address: 'Donka, Conakry',
    phone: '+224 624 12 34 56',
    latitude: 9.5092,
    longitude: -13.7122,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
    rating: 4.5,
    openingHours: '24h/24',
    services: ['Urgences', 'Chirurgie', 'Maternité', 'Cardiologie'],
    professionals: [
      {
        id: 'p1',
        name: 'Dr. Mamadou Diallo',
        specialty: 'Cardiologue',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop'
      },
      {
        id: 'p2',
        name: 'Dr. Fatoumata Bah',
        specialty: 'Pédiatre',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop'
      }
    ]
  },
  {
    id: '2',
    name: 'Clinique Pasteur',
    type: 'clinique',
    address: 'Hamdallaye, Conakry',
    phone: '+224 624 23 45 67',
    latitude: 9.5350,
    longitude: -13.6778,
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1f?w=800&h=600&fit=crop',
    rating: 4.3,
    openingHours: '7h - 20h',
    services: ['Consultation', 'Radiologie', 'Laboratoire'],
    professionals: [
      {
        id: 'p3',
        name: 'Dr. Ibrahima Camara',
        specialty: 'Médecin généraliste',
        image: 'https://images.unsplash.com/photo-1622253692010-333f2da6031d?w=400&h=400&fit=crop'
      }
    ]
  },
  {
    id: '3',
    name: 'Pharmacie Centrale',
    type: 'pharmacie',
    address: 'Centre-ville, Conakry',
    phone: '+224 624 34 56 78',
    latitude: 9.5092,
    longitude: -13.7122,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=600&fit=crop',
    rating: 4.7,
    openingHours: '8h - 22h',
    services: ['Médicaments', 'Produits pharmaceutiques'],
    professionals: [
      {
        id: 'p4',
        name: 'M. Amadou Touré',
        specialty: 'Pharmacien',
        image: 'https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop'
      }
    ]
  },
  {
    id: '4',
    name: 'Laboratoire d\'Analyses Médicales Alpha',
    type: 'laboratoire',
    address: 'Ratoma, Conakry',
    phone: '+224 624 45 67 89',
    latitude: 9.5500,
    longitude: -13.6500,
    image: 'https://images.unsplash.com/photo-1576678927484-cc907957088c?w=800&h=600&fit=crop',
    rating: 4.6,
    openingHours: '7h - 18h',
    services: ['Analyses sanguines', 'Bactériologie', 'Parasitologie'],
    professionals: [
      {
        id: 'p5',
        name: 'Dr. Mariama Diallo',
        specialty: 'Biologiste',
        image: 'https://images.unsplash.com/photo-1594824476968-48dfc9d0d1b1?w=400&h=400&fit=crop'
      }
    ]
  },
  {
    id: '5',
    name: 'Hôpital Ignace Deen',
    type: 'hopital',
    address: 'Kaloum, Conakry',
    phone: '+224 624 56 78 90',
    latitude: 9.5092,
    longitude: -13.7122,
    image: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=800&h=600&fit=crop',
    rating: 4.4,
    openingHours: '24h/24',
    services: ['Urgences', 'Médecine interne', 'Pédiatrie'],
    professionals: [
      {
        id: 'p6',
        name: 'Dr. Ousmane Barry',
        specialty: 'Chirurgien',
        image: 'https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop'
      }
    ]
  },
  {
    id: '6',
    name: 'Pharmacie de la Santé',
    type: 'pharmacie',
    address: 'Matam, Conakry',
    phone: '+224 624 67 89 01',
    latitude: 9.5200,
    longitude: -13.7000,
    image: 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?w=800&h=600&fit=crop',
    rating: 4.5,
    openingHours: '8h - 21h',
    services: ['Médicaments', 'Produits de santé'],
    professionals: [
      {
        id: 'p7',
        name: 'Mme. Aissatou Diallo',
        specialty: 'Pharmacienne',
        image: 'https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop'
      }
    ]
  }
];

export const typeLabels: Record<string, string> = {
  hopital: 'Hôpital',
  clinique: 'Clinique',
  pharmacie: 'Pharmacie',
  laboratoire: 'Laboratoire'
};

export const typeColors: Record<string, string> = {
  hopital: '#98FF98',
  clinique: '#ADD8E6',
  pharmacie: '#E6E6FA',
  laboratoire: '#F5F5F5'
};
