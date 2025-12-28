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
  owner_id: string | null;
  status: 'available' | 'rented' | 'maintenance' | 'unavailable';
  condominium_fee: number;
  iptu_annual: number;
  accepts_pets: boolean;
  furnished: boolean;
  parking_spaces: number;
};

export type Favorite = {
  id: string;
  user_id: string;
  property_id: string;
  created_at: string;
};

export type Message = {
  id: string;
  sender_id: string;
  recipient_id: string;
  property_id: string | null;
  subject: string;
  message: string;
  read: boolean;
  read_at: string | null;
  created_at: string;
};

export type Contract = {
  id: string;
  property_id: string;
  owner_id: string;
  tenant_id: string;
  start_date: string;
  end_date: string;
  monthly_rent: number;
  deposit_amount: number;
  status: 'pending' | 'active' | 'expired' | 'cancelled';
  contract_url: string | null;
  terms: Record<string, any>;
  created_at: string;
  updated_at: string;
};
