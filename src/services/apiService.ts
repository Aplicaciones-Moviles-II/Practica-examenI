import axios from 'axios';
import { Place } from '../models/Place';

const API_BASE_URL = 'http://wafi.iit.cnr.it/openervm/api';

export interface SearchParams {
  location: string;
  category: string;
  keyword?: string;
  source?: string;
}

export const searchPlaces = async (params: SearchParams): Promise<Place[]> => {
  try {
    const response = await axios.get(`${API_BASE_URL}/getPlaces`, {
      params: {
        location: params.location,
        category: params.category,
        keyword: params.keyword || '',
        source: params.source || 'GooglePlaces',
      },
    });

    console.log('API Response:', response.data); // Para debug

    // La API puede devolver los datos directamente o dentro de response.data
    let data = response.data;
    
    // Si la respuesta tiene una propiedad 'places' o 'results', úsala
    if (data.places && Array.isArray(data.places)) {
      data = data.places;
    } else if (data.results && Array.isArray(data.results)) {
      data = data.results;
    }

    // Verificar que sea un array
    if (!Array.isArray(data)) {
      console.error('La respuesta no es un array:', data);
      return [];
    }

    // Transformar datos del API al modelo Place
    return data.map((item: any, index: number) => ({
      id: item.id || item.place_id || `place_${index}`,
      name: item.name || 'Sin nombre',
      description: item.description || item.formatted_address || 'Sin descripción',
      address: item.address || item.formatted_address || 'Dirección no disponible',
      phone: item.phone || item.formatted_phone_number,
      email: item.email,
      website: item.website || item.url,
      openingHours: item.opening_hours || item.openingHours,
      category: params.category,
      location: params.location,
      latitude: item.latitude || item.lat || item.geometry?.location?.lat,
      longitude: item.longitude || item.lng || item.geometry?.location?.lng,
    }));
  } catch (error) {
    console.error('Error al buscar lugares:', error);
    throw error;
  }
};