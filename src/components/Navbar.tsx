import { Home, User, LogOut, Menu, X, MessageSquare, FileText, Settings, Globe, Heart } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../lib/auth';
import { useI18n } from '../lib/i18n';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

export default function Navbar({ onNavigate, currentPage }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { user, profile, signOut } = useAuth();
  const { t, language, setLanguage } = useI18n();

  const handleSignOut = async () => {
    try {
      await signOut();
      onNavigate('home');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const getUserTypeLabel = () => {
    if (profile?.user_type === 'owner') return t('userType.owner');
    if (profile?.user_type === 'tenant') return t('userType.tenant');
    return t('userType.both');
  };

  const menuItems = user ? [
    { id: 'home', label: t('nav.home'), icon: Home },
    { id: 'favorites', label: t('favorites.title'), icon: Heart },
    { id: profile?.user_type === 'owner' || profile?.user_type === 'both' ? 'owner-dashboard' : 'tenant-dashboard',
      label: t('nav.dashboard'), icon: Settings },
    { id: 'messages', label: t('nav.messages'), icon: MessageSquare },
    { id: 'contracts', label: t('nav.contracts'), icon: FileText },
  ] : [];

  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <button
            onClick={() => onNavigate('home')}
            className="flex items-center space-x-3 hover:opacity-80 transition-opacity"
          >
            <img
              src="/Professional_modern_logo_for_GoCasa360_Italian_p-1763108448074.png"
              alt="GoCasa360"
              className="h-10"
            />
          </button>

          {user && (
            <>
              <div className="hidden md:flex items-center space-x-6">
                {menuItems.map((item) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={item.id}
                      onClick={() => onNavigate(item.id)}
                      className={`flex items-center space-x-2 px-4 py-2 rounded-lg transition-all ${
                        currentPage === item.id
                          ? 'bg-blue-600 text-white'
                          : 'text-gray-700 hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                    </button>
                  );
                })}

                <div className="flex items-center space-x-4 border-l pl-6">
                  <div className="flex items-center space-x-2">
                    <Globe className="w-5 h-5 text-gray-600" />
                    <select
                      value={language}
                      onChange={(e) => setLanguage(e.target.value as 'it' | 'en' | 'de')}
                      className="px-3 py-1 text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 rounded-lg transition-all border border-gray-300 cursor-pointer"
                    >
                      <option value="it">🇮🇹 IT</option>
                      <option value="en">🇬🇧 EN</option>
                      <option value="de">🇩🇪 DE</option>
                    </select>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-medium text-gray-900">{profile?.full_name}</p>
                    <p className="text-xs text-gray-500">{getUserTypeLabel()}</p>
                  </div>
                  <button
                    onClick={handleSignOut}
                    className="p-2 text-gray-700 hover:bg-red-50 hover:text-red-600 rounded-lg transition-all"
                    title={t('nav.logout')}
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              </div>

              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="md:hidden p-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </>
          )}

          {!user && (
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 mr-2">
                <Globe className="w-5 h-5 text-gray-600" />
                <select
                  value={language}
                  onChange={(e) => setLanguage(e.target.value as 'it' | 'en' | 'de')}
                  className="px-3 py-1 text-sm font-medium text-gray-700 bg-white hover:bg-gray-100 rounded-lg transition-all border border-gray-300 cursor-pointer"
                >
                  <option value="it">🇮🇹 IT</option>
                  <option value="en">🇬🇧 EN</option>
                  <option value="de">🇩🇪 DE</option>
                </select>
              </div>
              <button
                onClick={() => onNavigate('login')}
                className="text-blue-600 hover:text-blue-700 font-semibold"
              >
                {t('nav.login')}
              </button>
              <button
                onClick={() => onNavigate('register')}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold transition-all"
              >
                {t('nav.register')}
              </button>
            </div>
          )}
        </div>

        {isMenuOpen && user && (
          <div className="md:hidden py-4 space-y-2 border-t">
            {menuItems.map((item) => {
              const Icon = item.icon;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onNavigate(item.id);
                    setIsMenuOpen(false);
                  }}
                  className={`flex items-center space-x-2 w-full px-4 py-2 rounded-lg transition-all ${
                    currentPage === item.id
                      ? 'bg-blue-600 text-white'
                      : 'text-gray-700 hover:bg-gray-100'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="font-medium">{item.label}</span>
                </button>
              );
            })}
            <button
              onClick={handleSignOut}
              className="flex items-center space-x-2 w-full px-4 py-2 text-red-600 hover:bg-red-50 rounded-lg transition-all"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">{t('nav.logout')}</span>
            </button>
          </div>
        )}
      </div>
    </nav>
  );
}
