import { useState } from 'react';
import { Property } from './lib/supabase';
import { AuthProvider, useAuth } from './lib/auth';
import { I18nProvider } from './lib/i18n';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import OwnerDashboard from './pages/OwnerDashboard';
import TenantDashboard from './pages/TenantDashboard';
import PropertyDetails from './pages/PropertyDetails';
import Favorites from './pages/Favorites';

function AppContent() {
  const [currentPage, setCurrentPage] = useState('home');
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  const handlePropertyClick = (property: Property) => {
    setSelectedProperty(property);
  };

  const handleClosePropertyDetails = () => {
    setSelectedProperty(null);
  };

  const renderPage = () => {
    if (!user && (currentPage === 'owner-dashboard' || currentPage === 'tenant-dashboard' || currentPage === 'messages' || currentPage === 'contracts' || currentPage === 'favorites')) {
      return <Login onNavigate={setCurrentPage} />;
    }

    switch (currentPage) {
      case 'login':
        return <Login onNavigate={setCurrentPage} />;
      case 'register':
        return <Register onNavigate={setCurrentPage} />;
      case 'owner-dashboard':
        return <OwnerDashboard />;
      case 'tenant-dashboard':
        return <TenantDashboard />;
      case 'favorites':
        return <Favorites onPropertyClick={handlePropertyClick} />;
      case 'home':
      default:
        return <Home onPropertyClick={handlePropertyClick} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {currentPage !== 'login' && currentPage !== 'register' && (
        <Navbar onNavigate={setCurrentPage} currentPage={currentPage} />
      )}
      {renderPage()}
      {selectedProperty && (
        <PropertyDetails property={selectedProperty} onClose={handleClosePropertyDetails} />
      )}
    </div>
  );
}

function App() {
  return (
    <I18nProvider>
      <AuthProvider>
        <AppContent />
      </AuthProvider>
    </I18nProvider>
  );
}

export default App;
