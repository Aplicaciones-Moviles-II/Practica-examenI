export interface Place {
  id: string;
  name: string;
  description: string;
  address: string;
  phone?: string;
  email?: string;
  website?: string;
  openingHours?: string;
  category: string;
  location: string;
  latitude?: number;
  longitude?: number;
}