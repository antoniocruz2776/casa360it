import { Property } from '../lib/supabase';
import PropertyCard from './PropertyCard';
import { useI18n } from '../lib/i18n';

interface FeaturedPropertiesProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export default function FeaturedProperties({ properties, onPropertyClick }: FeaturedPropertiesProps) {
  const { t } = useI18n();

  if (properties.length === 0) return null;

  return (
    <div className="bg-gradient-to-br from-gray-50 to-gray-100 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-gray-900 mb-4">
            {t('featured.title')}
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            {t('featured.subtitle')}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} onClick={() => onPropertyClick(property)} />
          ))}
        </div>
      </div>
    </div>
  );
}
