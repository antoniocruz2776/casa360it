import { Search } from 'lucide-react';
import { useI18n } from '../lib/i18n';

interface HeroProps {
  onSearch: (searchTerm: string) => void;
  onTypeChange: (type: 'all' | 'sale' | 'rent') => void;
  selectedType: 'all' | 'sale' | 'rent';
}

export default function Hero({ onSearch, onTypeChange, selectedType }: HeroProps) {
  const { t } = useI18n();
  return (
    <div className="relative bg-gradient-to-br from-slate-900 via-slate-800 to-gray-900 text-white">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-slate-700 via-transparent to-transparent opacity-50"></div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 sm:py-32">
        <div className="text-center mb-12">
          <div className="mb-12 bg-white/95 backdrop-blur-sm rounded-3xl p-8 inline-block shadow-2xl transform transition-all duration-300 hover:scale-105 hover:shadow-blue-500/50">
            <img
              src="/Professional_modern_logo_for_GoCasa360_Italian_p-1763108448074.png"
              alt="GoCasa360"
              className="h-32 sm:h-44 md:h-56 mx-auto"
            />
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold mb-6 tracking-tight">
            {t('hero.title')}<br />
            <span className="text-blue-400">{t('hero.subtitle')}</span>
          </h1>
          <p className="text-xl sm:text-2xl text-gray-200 max-w-3xl mx-auto font-light">
            {t('hero.description')}
          </p>
        </div>

        <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-2xl p-6 sm:p-8">
          <div className="flex flex-col sm:flex-row gap-4 mb-6">
            <button
              onClick={() => onTypeChange('all')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                selectedType === 'all'
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('hero.all')}
            </button>
            <button
              onClick={() => onTypeChange('sale')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                selectedType === 'sale'
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('hero.sale')}
            </button>
            <button
              onClick={() => onTypeChange('rent')}
              className={`flex-1 py-3 px-6 rounded-xl font-semibold transition-all duration-200 ${
                selectedType === 'rent'
                  ? 'bg-blue-600 text-white shadow-lg scale-105'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {t('hero.rent')}
            </button>
          </div>

          <div className="relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-6 h-6" />
            <input
              type="text"
              placeholder={t('hero.search')}
              onChange={(e) => onSearch(e.target.value)}
              className="w-full pl-14 pr-6 py-4 text-lg text-gray-900 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:ring-4 focus:ring-blue-200 transition-all outline-none"
            />
          </div>
        </div>
      </div>
    </div>
  );
}
