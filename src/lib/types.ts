export type WorkerProfile = {
  id: string;
  name: string;
  avatarUrl: string;
  location: string;
  minRate: number;
  maxRate: number;
  bio: string;
  skills: string[];
  specialties: string[];
  experience: string;
  averageRating: number;
  totalReviews: number;
  verificationStatus: boolean;
  licenses: string[];
  portfolio: { url: string; caption: string; hint: string }[];
  reviews: {
    id: string;
    author: string;
    rating: number;
    comment: string;
    date: string;
  }[];
  availability: 'Full-time' | 'Part-time' | 'Weekends only';
};

export type Testimonial = {
    id: string;
    name: string;
    location: string;
    avatarUrl: string;
    rating: number;
    quote: string;
}

export type SubService = {
  name: string;
  skill: string;
};

export type ServiceCategory = {
  name: string;
  slug: string;
  imageUrl: string;
  hint: string;
  subServices: SubService[];
};
