import { MapPin } from 'lucide-react';
import { Property } from '../lib/supabase';
import { useI18n } from '../lib/i18n';

interface PropertyMapProps {
  properties: Property[];
  onPropertyClick: (property: Property) => void;
}

export default function PropertyMap({ properties, onPropertyClick }: PropertyMapProps) {
  const { t, formatCurrency } = useI18n();

  const getUniqueLocations = () => {
    const locationMap = new Map<string, Property[]>();

    properties.forEach((property) => {
      const key = property.location;
      if (!locationMap.has(key)) {
        locationMap.set(key, []);
      }
      locationMap.get(key)?.push(property);
    });

    return Array.from(locationMap.entries());
  };

  const locations = getUniqueLocations();

  return (
    <div className="bg-gradient-to-br from-gray-50 to-blue-50 rounded-2xl p-8 mb-8 shadow-lg">
      <div className="flex items-center gap-3 mb-6">
        <MapPin className="w-6 h-6 text-blue-600" />
        <h3 className="text-2xl font-bold text-gray-900">{t('filters.mapView')}</h3>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {locations.map(([location, props]) => (
          <div
            key={location}
            className="bg-white rounded-xl p-5 shadow-md hover:shadow-xl transition-all cursor-pointer border-2 border-transparent hover:border-blue-500"
          >
            <div className="flex items-start gap-3 mb-3">
              <div className="bg-blue-100 p-2 rounded-lg">
                <MapPin className="w-5 h-5 text-blue-600" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-gray-900 text-lg">{location}</h4>
                <p className="text-sm text-gray-600">
                  {props.length} {props.length === 1 ? t('filters.property') : t('filters.properties')}
                </p>
              </div>
            </div>

            <div className="space-y-2 max-h-48 overflow-y-auto">
              {props.slice(0, 5).map((property) => (
                <button
                  key={property.id}
                  onClick={() => onPropertyClick(property)}
                  className="w-full text-left p-3 bg-gray-50 hover:bg-blue-50 rounded-lg transition-all group"
                >
                  <div className="flex items-center justify-between">
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-gray-900 truncate group-hover:text-blue-600">
                        {property.title}
                      </p>
                      <p className="text-sm text-gray-600 truncate">{property.address}</p>
                    </div>
                    <div className="ml-3 text-right">
                      <p className="font-bold text-blue-600 text-sm">
                        {formatCurrency(property.price)}
                      </p>
                      <p className="text-xs text-gray-500">
                        {property.type === 'sale' ? t('hero.sale') : t('hero.rent')}
                      </p>
                    </div>
                  </div>
                </button>
              ))}
              {props.length > 5 && (
                <p className="text-sm text-gray-500 text-center py-2">
                  +{props.length - 5} {t('filters.moreProperties')}
                </p>
              )}
            </div>
          </div>
        ))}
      </div>

      {locations.length === 0 && (
        <div className="text-center py-12">
          <MapPin className="w-16 h-16 text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">{t('list.noProperties')}</p>
        </div>
      )}
    </div>
  );
}
