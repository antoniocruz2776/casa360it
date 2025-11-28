import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

export type Property = {
  id: string;
  title: string;
  description: string;
  price: number;
  type: 'sale' | 'rent';
  property_category: 'apartment' | 'villa' | 'house' | 'commercial';
  bedrooms: number;
  bathrooms: number;
  area_sqm: number;
  location: string;
  address: string;
  latitude: number | null;
  longitude: number | null;
  image_url: string;
  images: string[];
  features: string[];
  featured: boolean;
  available: boolean;
  created_at: string;
  updated_at: string;
};
