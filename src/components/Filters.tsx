import { SlidersHorizontal, MapPin, Map } from 'lucide-react';
import { useI18n } from '../lib/i18n';

interface FiltersProps {
  selectedCategory: string;
  onCategoryChange: (category: string) => void;
  locationFilter: string;
  onLocationFilterChange: (location: string) => void;
  showMap: boolean;
  onToggleMap: () => void;
}

export default function Filters({
  selectedCategory,
  onCategoryChange,
  locationFilter,
  onLocationFilterChange,
  showMap,
  onToggleMap
}: FiltersProps) {
  const { t } = useI18n();

  const categories = [
    { id: 'all', label: t('filters.all'), icon: '🏠' },
    { id: 'apartment', label: t('filters.apartments'), icon: '🏢' },
    { id: 'villa', label: t('filters.villas'), icon: '🏰' },
    { id: 'house', label: t('filters.houses'), icon: '🏡' },
    { id: 'commercial', label: t('filters.commercial'), icon: '🏪' },
  ];

  return (
    <div className="bg-white border-b border-gray-200 sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <div className="flex items-center justify-between mb-4 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="w-5 h-5 text-gray-600" />
            <h2 className="text-lg font-semibold text-gray-900">{t('filters.title')}</h2>
          </div>

          <div className="flex items-center gap-3 flex-1 max-w-md">
            <div className="relative flex-1">
              <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                value={locationFilter}
                onChange={(e) => onLocationFilterChange(e.target.value)}
                placeholder={t('filters.locationPlaceholder')}
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
            </div>
            <button
              onClick={onToggleMap}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${
                showMap
                  ? 'bg-blue-600 text-white shadow-lg'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
              title={t('filters.toggleMap')}
            >
              <Map className="w-5 h-5" />
              <span className="hidden sm:inline">{t('filters.map')}</span>
            </button>
          </div>
        </div>

        <div className="flex flex-wrap gap-3">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => onCategoryChange(category.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl font-medium transition-all duration-200 ${
                selectedCategory === category.id
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200 hover:scale-105'
              }`}
            >
              <span className="text-xl">{category.icon}</span>
              <span>{category.label}</span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
