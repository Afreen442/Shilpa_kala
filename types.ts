export interface Artist {
  id: string;
  name: string;
  bio: string;
  specialty: string;
  location: string;
  profileImageUrl: string;
  legacyStory: string;
}

export interface WIPStep {
  url: string;
  stage: string;
  description: string;
}

export interface Artwork {
  id: string;
  title: string;
  description: string;
  artistId: string;
  artistName: string;
  type: 'Stone Carving' | 'Wood Carving' | 'Temple Sculpture' | 'Modern Sculpture';
  material: string;
  style: string;
  mainImageUrl: string;
  wipImages: WIPStep[];
  priceInquiry: boolean;
  createdAt: any;
}

export interface HeritageStory {
  id: string;
  title: string;
  content: string;
  coverImageUrl: string;
  category: string;
}
