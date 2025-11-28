import { useState, useEffect } from 'react';
import { supabase, Property } from '../lib/supabase';
import Hero from '../components/Hero';
import Filters from '../components/Filters';
import FeaturedProperties from '../components/FeaturedProperties';
import PropertyList from '../components/PropertyList';

interface HomeProps {
  onPropertyClick: (property: Property) => void;
}

export default function Home({ onPropertyClick }: HomeProps) {
  const [properties, setProperties] = useState<Property[]>([]);
  const [filteredProperties, setFilteredProperties] = useState<Property[]>([]);
  const [featuredProperties, setFeaturedProperties] = useState<Property[]>([]);
  const [loading, setLoading] = useState(true);
  const [selectedType, setSelectedType] = useState<'all' | 'sale' | 'rent'>('all');
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [locationFilter, setLocationFilter] = useState('');
  const [showMap, setShowMap] = useState(false);

  useEffect(() => {
    fetchProperties();
  }, []);

  useEffect(() => {
    filterProperties();
  }, [properties, selectedType, selectedCategory, searchTerm, locationFilter]);

  const fetchProperties = async () => {
    setLoading(true);
    try {
      const { data, error } = await supabase
        .from('properties')
        .select('*')
        .eq('available', true)
        .order('created_at', { ascending: false });

      if (error) throw error;

      setProperties(data || []);
      setFeaturedProperties((data || []).filter((p) => p.featured));
    } catch (error) {
      console.error('Error fetching properties:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterProperties = () => {
    let filtered = [...properties];

    if (selectedType !== 'all') {
      filtered = filtered.filter((p) => p.type === selectedType);
    }

    if (selectedCategory !== 'all') {
      filtered = filtered.filter((p) => p.property_category === selectedCategory);
    }

    if (searchTerm) {
      const search = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.title.toLowerCase().includes(search) ||
          p.location.toLowerCase().includes(search) ||
          p.address.toLowerCase().includes(search) ||
          p.description.toLowerCase().includes(search) ||
          p.property_category.toLowerCase().includes(search)
      );
    }

    if (locationFilter) {
      const location = locationFilter.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          p.location.toLowerCase().includes(location) ||
          p.address.toLowerCase().includes(location)
      );
    }

    setFilteredProperties(filtered);
  };

  return (
    <div className="min-h-screen bg-white">
      <Hero
        onSearch={setSearchTerm}
        onTypeChange={setSelectedType}
        selectedType={selectedType}
      />

      <FeaturedProperties properties={featuredProperties} onPropertyClick={onPropertyClick} />

      <Filters
        selectedCategory={selectedCategory}
        onCategoryChange={setSelectedCategory}
        locationFilter={locationFilter}
        onLocationFilterChange={setLocationFilter}
        showMap={showMap}
        onToggleMap={() => setShowMap(!showMap)}
      />

      <PropertyList
        properties={filteredProperties}
        loading={loading}
        onPropertyClick={onPropertyClick}
        showMap={showMap}
      />
    </div>
  );
}
