import axios from 'axios';
import { API_BASE_URL } from '../../../../../config/constants';
import { FetchCuisinesData, CuisineDto, RestaurantDto } from './types';

export async function fetchCuisines() {
  try {
    const res = await axios.get(`${API_BASE_URL}/cuisines`);
    const data = res?.data as any;
    if (__DEV__) {
      console.log('cuisines response keys:', data && Object.keys(data));
    }
    if (Array.isArray(data)) return data as FetchCuisinesData;
    if (Array.isArray(data?.cuisines)) return data.cuisines as FetchCuisinesData;
    if (Array.isArray(data?.data)) return data.data as FetchCuisinesData;
    if (Array.isArray(data?.data?.cuisines)) return data.data.cuisines as FetchCuisinesData;
    if (Array.isArray(data?.result?.cuisines)) return data.result.cuisines as FetchCuisinesData;
    if (data && typeof data === 'object') {
      const cuisines: CuisineDto[] = Object.keys(data).map((key: string) => {
        const entry = data[key] || {};
        const openList = Array.isArray(entry.open) ? entry.open : [];
        const closeList = Array.isArray(entry.close) ? entry.close : [];
        const toRestaurant = (r: any, isOpen: boolean): RestaurantDto => ({
          id: r.id,
          name: r.restaurantName,
          description: r.shortDesc,
          isOpen,
          image: r.imageUrl,
          currency: r.currency,
          deliveryCost: r.deliveryCost,
          rating: r.rating,
          minOrder: r.minOrder,
          deliveryTime: r.deliveryTime,
          speciality: r.speciality,
        });
        const restaurants: RestaurantDto[] = [
          ...openList.map((r: any) => toRestaurant(r, true)),
          ...closeList.map((r: any) => toRestaurant(r, false)),
        ];
        const cuisineImage: string | undefined =
          openList?.[0]?.imageUrl || closeList?.[0]?.imageUrl || undefined;
        return {
          id: key,
          name: key.charAt(0).toUpperCase() + key.slice(1),
          image: cuisineImage,
          restaurants,
        } as CuisineDto;
      });
      return cuisines as FetchCuisinesData;
    }
    throw new Error('Unexpected cuisines response shape');
  } catch (err: any) {
    const message = err?.response?.data?.message || err?.message || 'Failed to fetch cuisines';
    if (__DEV__) {
      console.warn('fetchCuisines error:', message);
    }
    throw new Error(message);
  }
}
