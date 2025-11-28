import { Property } from '../lib/supabase';
import PropertyCard from './PropertyCard';
import PropertyMap from './PropertyMap';
import { useI18n } from '../lib/i18n';

interface PropertyListProps {
  properties: Property[];
  loading: boolean;
  onPropertyClick: (property: Property) => void;
  showMap?: boolean;
}

export default function PropertyList({ properties, loading, onPropertyClick, showMap = false }: PropertyListProps) {
  const { t } = useI18n();
  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {[...Array(8)].map((_, i) => (
            <div key={i} className="bg-white rounded-2xl shadow-lg overflow-hidden animate-pulse">
              <div className="h-64 bg-gray-300"></div>
              <div className="p-6">
                <div className="h-6 bg-gray-300 rounded mb-4"></div>
                <div className="h-4 bg-gray-300 rounded mb-3"></div>
                <div className="h-4 bg-gray-300 rounded mb-4 w-3/4"></div>
                <div className="flex gap-4 mb-4">
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                  <div className="h-4 bg-gray-300 rounded w-16"></div>
                </div>
                <div className="h-8 bg-gray-300 rounded"></div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (properties.length === 0) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <div className="text-6xl mb-4">🏠</div>
          <h3 className="text-2xl font-bold text-gray-900 mb-2">
            {t('list.noProperties')}
          </h3>
          <p className="text-gray-600">
            {t('list.tryFilters')}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="mb-6">
        <p className="text-gray-600 text-lg">
          <span className="font-semibold text-gray-900">{properties.length}</span> {t('list.found')}
        </p>
      </div>

      {showMap && (
        <PropertyMap properties={properties} onPropertyClick={onPropertyClick} />
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={property} onClick={() => onPropertyClick(property)} />
        ))}
      </div>
    </div>
  );
}
