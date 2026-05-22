import { Artwork, Artist, HeritageStory } from '../types';

export const mockArtists: Artist[] = [
  {
    id: 'artist1',
    name: 'Master Shashi Bhushan',
    bio: 'A 5th generation stone carver from Belur, specializing in Hoysala temple architecture.',
    specialty: 'Stone Carving',
    location: 'Karnataka, India',
    profileImageUrl: 'https://picsum.photos/seed/artist1/400/400',
    legacyStory: 'The legacy of the Bhushan family dates back to the reign of King Vishnuvardhana...'
  },
  {
    id: 'artist2',
    name: 'Kalamandir Ramesh',
    bio: 'Exquisite wood carver known for reviving ancient chariot designs.',
    specialty: 'Wood Carving',
    location: 'Tamil Nadu, India',
    profileImageUrl: 'https://picsum.photos/seed/artist2/400/400',
    legacyStory: 'Ramesh began carving at the age of seven under the guidance of his grandfather...'
  }
];

export const mockArtworks: Artwork[] = [
  {
    id: 'artwork1',
    title: 'Dancing Ganesha',
    description: 'A masterpiece in black soapstone depicting the joyful dance of Lord Ganesha.',
    artistId: 'artist1',
    artistName: 'Master Shashi Bhushan',
    type: 'Stone Carving',
    material: 'Black Soapstone',
    style: 'Hoysala',
    mainImageUrl: 'https://picsum.photos/seed/sculpture1/800/1200',
    wipImages: [
      { url: 'https://picsum.photos/seed/wip1/800/600', stage: 'Raw Stone', description: 'The selection of perfectly textured soapstone.' },
      { url: 'https://picsum.photos/seed/wip2/800/600', stage: 'Outline', description: 'Sketching the divine proportions.' },
      { url: 'https://picsum.photos/seed/wip3/800/600', stage: 'Detailing', description: 'Carving the intricate ornaments.' }
    ],
    priceInquiry: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'artwork2',
    title: 'Nataraja Wooden Panel',
    description: 'Detailed teak wood carving of the Cosmic Dancer.',
    artistId: 'artist2',
    artistName: 'Kalamandir Ramesh',
    type: 'Wood Carving',
    material: 'Teak Wood',
    style: 'Chola Style',
    mainImageUrl: 'https://picsum.photos/seed/sculpture2/800/1200',
    wipImages: [],
    priceInquiry: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'artwork3',
    title: 'Silent Buddha',
    description: 'Serene white marble carving focusing on the meditative state.',
    artistId: 'artist1',
    artistName: 'Master Shashi Bhushan',
    type: 'Stone Carving',
    material: 'White Marble',
    style: 'Sarnath Style',
    mainImageUrl: 'https://picsum.photos/seed/sculpture3/800/1200',
    wipImages: [],
    priceInquiry: true,
    createdAt: new Date().toISOString()
  },
  {
    id: 'artwork4',
    title: 'Vishnu on Sheshnag',
    description: 'Intricate wood carving for temple vahanas.',
    artistId: 'artist2',
    artistName: 'Kalamandir Ramesh',
    type: 'Wood Carving',
    material: 'Sandalwood',
    style: 'Mysuru Style',
    mainImageUrl: 'https://picsum.photos/seed/sculpture4/800/1200',
    wipImages: [],
    priceInquiry: true,
    createdAt: new Date().toISOString()
  }
];

export const mockStories: HeritageStory[] = [
  {
    id: 'story1',
    title: 'The Divine Geometry of Hoysala',
    content: 'The Hoysala style is renowned for its star-shaped podiums and intricate soapstone carvings...',
    coverImageUrl: 'https://picsum.photos/seed/heritage1/1200/600',
    category: 'Architecture'
  }
];
