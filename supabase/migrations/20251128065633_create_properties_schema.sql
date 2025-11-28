/*
  # Create Properties Schema for GoCasa360

  ## New Tables
  
  ### `properties`
  - `id` (uuid, primary key) - Unique identifier for each property
  - `title` (text) - Property title
  - `description` (text) - Detailed property description
  - `price` (numeric) - Property price in EUR
  - `type` (text) - Property type: 'sale' or 'rent'
  - `property_category` (text) - Category: 'apartment', 'villa', 'house', 'commercial'
  - `bedrooms` (integer) - Number of bedrooms
  - `bathrooms` (integer) - Number of bathrooms
  - `area_sqm` (numeric) - Property area in square meters
  - `location` (text) - City/location name
  - `address` (text) - Full address
  - `latitude` (numeric, nullable) - GPS latitude
  - `longitude` (numeric, nullable) - GPS longitude
  - `image_url` (text) - Main property image URL
  - `images` (jsonb) - Array of additional image URLs
  - `features` (jsonb) - Array of property features
  - `featured` (boolean) - Whether property is featured
  - `available` (boolean) - Availability status
  - `created_at` (timestamptz) - Creation timestamp
  - `updated_at` (timestamptz) - Last update timestamp

  ## Security
  - Enable RLS on `properties` table
  - Add policy for public read access to available properties
*/

CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text NOT NULL,
  price numeric NOT NULL,
  type text NOT NULL CHECK (type IN ('sale', 'rent')),
  property_category text NOT NULL CHECK (property_category IN ('apartment', 'villa', 'house', 'commercial')),
  bedrooms integer DEFAULT 0,
  bathrooms integer DEFAULT 0,
  area_sqm numeric NOT NULL,
  location text NOT NULL,
  address text NOT NULL,
  latitude numeric,
  longitude numeric,
  image_url text NOT NULL,
  images jsonb DEFAULT '[]'::jsonb,
  features jsonb DEFAULT '[]'::jsonb,
  featured boolean DEFAULT false,
  available boolean DEFAULT true,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can view available properties"
  ON properties
  FOR SELECT
  USING (available = true);

CREATE INDEX IF NOT EXISTS idx_properties_type ON properties(type);
CREATE INDEX IF NOT EXISTS idx_properties_category ON properties(property_category);
CREATE INDEX IF NOT EXISTS idx_properties_location ON properties(location);
CREATE INDEX IF NOT EXISTS idx_properties_featured ON properties(featured);
CREATE INDEX IF NOT EXISTS idx_properties_price ON properties(price);
