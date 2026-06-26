import axios from 'axios';
import { hotels, destinations, reviews } from '../data/mockData.js';

export const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://127.0.0.1:8000/api'
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('hb_token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export async function getFeaturedHotels() {
  try {
    const { data } = await api.get('/hotels/featured');
    return data.hotels;
  } catch {
    return hotels;
  }
}

export async function searchHotels(params = {}) {
  try {
    const { data } = await api.get('/hotels', { params });
    return data.hotels;
  } catch {
    return hotels.filter((hotel) => {
      const destination = params.destination?.toLowerCase();
      return !destination || `${hotel.name} ${hotel.city} ${hotel.country}`.toLowerCase().includes(destination);
    });
  }
}

export async function getHotel(id) {
  try {
    const { data } = await api.get(`/hotels/${id}`);
    return data;
  } catch {
    const hotel = hotels.find((item) => item.id === id) || hotels[0];
    return { hotel, reviews };
  }
}

export async function getDestinations() {
  try {
    const { data } = await api.get('/destinations');
    return data.destinations;
  } catch {
    return destinations;
  }
}
