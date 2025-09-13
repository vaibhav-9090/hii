
export type College = {
  id: number;
  name: string;
  type: 'Government' | 'Private';
  location: string;
  imageId: string; // Corresponds to an ID in placeholder-images.json
  courses: string[];
  annualFees: string;
  cutoff: string;
  facilities: string[];
  rating: number; // out of 5
};

export const colleges: College[] = [
  {
    id: 1,
    name: 'Govt. College of Engineering & Technology',
    type: 'Government',
    location: 'Jammu',
    imageId: 'college-1',
    courses: ['B.Tech (CSE)', 'B.Tech (ECE)', 'B.Tech (Civil)'],
    annualFees: '₹40,000 - ₹55,000',
    cutoff: '88%ile in JEE Mains',
    facilities: ['Hostel', 'Library', 'Labs', 'Sports Ground'],
    rating: 4.2,
  },
  {
    id: 2,
    name: 'Modern Institute of Science',
    type: 'Private',
    location: 'Srinagar',
    imageId: 'college-2',
    courses: ['B.Sc (Physics)', 'B.A (History)', 'B.Com'],
    annualFees: '₹75,000 - ₹90,000',
    cutoff: '65% in 12th Board',
    facilities: ['Wi-Fi Campus', 'Library', 'Canteen', 'Auditorium'],
    rating: 4.5,
  },
  {
    id: 3,
    name: 'Valley Professional College',
    type: 'Government',
    location: 'Kashmir',
    imageId: 'college-3',
    courses: ['BBA', 'BCA', 'Mass Communication'],
    annualFees: '₹35,000 - ₹50,000',
    cutoff: 'Merit-based',
    facilities: ['Library', 'Computer Labs', 'Student Union'],
    rating: 4.0,
  },
  {
    id: 4,
    name: 'Himalayan Arts University',
    type: 'Private',
    location: 'Leh',
    imageId: 'college-1',
    courses: ['BFA (Fine Arts)', 'B.A (Music)', 'B.A (English Lit.)'],
    annualFees: '₹1,20,000 - ₹1,50,000',
    cutoff: 'Portfolio Review',
    facilities: ['Art Studios', 'Music Rooms', 'Wi-Fi Campus', 'Cafeteria'],
    rating: 4.8,
  },
  {
    id: 5,
    name: 'Trikuta Science College',
    type: 'Government',
    location: 'Jammu',
    imageId: 'college-2',
    courses: ['B.Sc (Chemistry)', 'B.Sc (Botany)', 'B.Sc (Zoology)'],
    annualFees: '₹25,000 - ₹35,000',
    cutoff: '70% in 12th Board (Science)',
    facilities: ['Labs', 'Library', 'Botanical Garden'],
    rating: 3.9,
  },
  {
    id: 6,
    name: 'Chenab Technical Institute',
    type: 'Private',
    location: 'Doda',
    imageId: 'college-3',
    courses: ['Diploma (Civil)', 'Diploma (Mechanical)', 'ITI Courses'],
    annualFees: '₹60,000 - ₹80,000',
    cutoff: '50% in 10th Board',
    facilities: ['Workshops', 'Library', 'Hostel'],
    rating: 3.7,
  },
];
