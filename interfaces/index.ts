// interfaces/index.ts
export interface PropertyProps {
  name: string;
  address: {
    state: string;
    city: string;
    country: string;
  };
  rating: number;
  category: string[];
  price: number;
  offers: {
    bed: string;
    shower: string;
    occupants: string;
  };
  image: string;
  discount: string;
}
export interface Property {
  id: number;
  title: string;
  description: string;
  price: number;
  location: string;
  images: string[];
  rating: number;
}

export interface Review {
  user: string;
  rating: number;
  comment: string;
}
