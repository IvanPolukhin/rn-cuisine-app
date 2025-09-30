export interface RestaurantDto {
  id: string;
  name: string;
  isOpen: boolean;
  description?: string;
  image?: string;
  currency?: string;
  deliveryCost?: number;
  rating?: number;
  minOrder?: number;
  deliveryTime?: string;
  speciality?: string;
}

export interface CuisineDto {
  id: string;
  name: 'Chinese' | 'Italian' | 'Indian' | string;
  image?: string;
  restaurants: RestaurantDto[];
}

export type FetchCuisinesData = CuisineDto[];
