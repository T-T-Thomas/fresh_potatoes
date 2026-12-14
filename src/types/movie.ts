export interface AudienceRating {
  id: number;
  rating: string;
}

export interface Genre {
  id: number;
  name: string;
}

export interface User {
  name: string;
}

export interface Review {
  id: number;
  movieId: number;
  description: string;
  rating: number;
  isPublished: boolean;
  createdBy: string;
  createdDate: string;
  user: User | null;
}

export interface Movie {
  id: number;
  title: string;
  summary: string;
  runTime: number;
  genre: Genre;
  audienceRating: AudienceRating;
  releaseDate: string;
  imageUrl: string | null;
  averageRating?: number | null;
  reviews?: Review[] | null;
}