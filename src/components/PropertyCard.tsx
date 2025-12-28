import { Bed, Bath, Maximize, MapPin, Heart } from 'lucide-react';
import { Property } from '../lib/supabase';
import { useI18n } from '../lib/i18n';
import { useFavorites } from '../lib/useFavorites';

interface PropertyCardProps {
  property: Property;
  onClick?: () => void;
}

export default function PropertyCard({ property, onClick }: PropertyCardProps) {
  const { t, formatCurrency } = useI18n();
  const { isFavorite, toggleFavorite } = useFavorites();

  const formatPrice = (price: number, type: string) => {
    const formatted = formatCurrency(price);
    return type === 'rent' ? `${formatted}${t('property.month')}` : formatted;
  };

  const getCategoryLabel = (category: string) => {
    const labels: Record<string, string> = {
      apartment: t('filters.apartments'),
      villa: t('filters.villas'),
      house: t('filters.houses'),
      commercial: t('filters.commercial'),
    };
    return labels[category] || category;
  };

  const handleFavoriteClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleFavorite(property.id);
  };

  const favorite = isFavorite(property.id);

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden cursor-pointer transform hover:-translate-y-1"
    >
      <div className="relative h-64 overflow-hidden">
        <img
          src={property.image_url}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        <div className="absolute top-4 left-4 flex gap-2">
          <span className="bg-blue-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
            {property.type === 'sale' ? t('hero.sale') : t('hero.rent')}
          </span>
          {property.featured && (
            <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
              {t('featured.title')}
            </span>
          )}
        </div>
        <div className="absolute top-4 right-4 flex flex-col gap-2">
          <button
            onClick={handleFavoriteClick}
            className={`p-2.5 rounded-full shadow-lg transition-all duration-200 ${
              favorite
                ? 'bg-red-500 text-white hover:bg-red-600'
                : 'bg-white/90 backdrop-blur-sm text-gray-600 hover:bg-white hover:text-red-500'
            }`}
            title={favorite ? t('favorites.remove') : t('favorites.add')}
          >
            <Heart className={`w-5 h-5 ${favorite ? 'fill-current' : ''}`} />
          </button>
          <span className="bg-white/90 backdrop-blur-sm text-gray-800 px-4 py-2 rounded-full text-sm font-medium shadow-lg">
            {getCategoryLabel(property.property_category)}
          </span>
        </div>
      </div>

      <div className="p-6">
        <div className="flex items-start justify-between mb-3">
          <h3 className="text-xl font-bold text-gray-900 line-clamp-1 flex-1">
            {property.title}
          </h3>
        </div>

        <div className="flex items-center text-gray-600 mb-4">
          <MapPin className="w-4 h-4 mr-2 flex-shrink-0" />
          <span className="text-sm line-clamp-1">{property.location}</span>
        </div>

        <p className="text-gray-600 text-sm line-clamp-2 mb-4 leading-relaxed">
          {property.description}
        </p>

        <div className="flex items-center justify-between mb-4 pb-4 border-b border-gray-200">
          <div className="flex items-center gap-4 text-gray-700">
            <div className="flex items-center">
              <Bed className="w-5 h-5 mr-1.5 text-gray-400" />
              <span className="text-sm font-medium">{property.bedrooms}</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-5 h-5 mr-1.5 text-gray-400" />
              <span className="text-sm font-medium">{property.bathrooms}</span>
            </div>
            <div className="flex items-center">
              <Maximize className="w-5 h-5 mr-1.5 text-gray-400" />
              <span className="text-sm font-medium">{property.area_sqm} m²</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-3xl font-bold text-blue-600">
              {formatPrice(property.price, property.type)}
            </p>
          </div>
          <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-200 shadow-md hover:shadow-lg">
            {t('property.details')}
          </button>
        </div>
      </div>
    </div>
  );
}
