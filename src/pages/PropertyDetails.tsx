import { useState } from 'react';
import { Property } from '../lib/supabase';
import { supabase } from '../lib/supabase';
import { useAuth } from '../lib/auth';
import { useI18n } from '../lib/i18n';
import {
  Bed,
  Bath,
  Maximize,
  MapPin,
  Euro,
  Calendar,
  Check,
  X,
  PawPrint,
  Car,
  Sofa,
  Building2,
} from 'lucide-react';

interface PropertyDetailsProps {
  property: Property;
  onClose: () => void;
}

export default function PropertyDetails({ property, onClose }: PropertyDetailsProps) {
  const { user, profile } = useAuth();
  const { t, formatCurrency } = useI18n();
  const [visitForm, setVisitForm] = useState({
    name: profile?.full_name || '',
    phone: profile?.phone || '',
    email: user?.email || '',
    date: '',
    time: '',
    notes: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);

  const handleScheduleVisit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const scheduledDate = new Date(`${visitForm.date}T${visitForm.time}`);

      const { error } = await supabase.from('visits').insert({
        property_id: property.id,
        visitor_id: user?.id || null,
        visitor_name: visitForm.name,
        visitor_phone: visitForm.phone,
        visitor_email: visitForm.email,
        scheduled_date: scheduledDate.toISOString(),
        notes: visitForm.notes,
        status: 'pending',
      });

      if (error) throw error;

      setSuccess(true);
      setTimeout(() => {
        onClose();
      }, 2000);
    } catch (error) {
      console.error('Error scheduling visit:', error);
      alert(t('visit.error') || 'Error scheduling visit');
    } finally {
      setSubmitting(false);
    }
  };

  const formatPrice = (price: number, type: string) => {
    const formatted = formatCurrency(price);
    return type === 'rent' ? `${formatted}${t('property.month')}` : formatted;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 z-50 overflow-y-auto">
      <div className="min-h-screen px-4 py-8">
        <div className="max-w-6xl mx-auto bg-white rounded-2xl shadow-2xl">
          <div className="relative h-96">
            <img
              src={property.image_url}
              alt={property.title}
              className="w-full h-full object-cover rounded-t-2xl"
            />
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-white hover:bg-gray-100 p-2 rounded-full shadow-lg transition-all"
            >
              <X className="w-6 h-6 text-gray-700" />
            </button>
          </div>

          <div className="p-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-6">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                      {property.type === 'sale' ? t('hero.sale') : t('hero.rent')}
                    </span>
                    {property.featured && (
                      <span className="bg-gradient-to-r from-green-500 to-emerald-600 text-white px-4 py-1 rounded-full text-sm font-semibold">
                        {t('featured.title')}
                      </span>
                    )}
                  </div>

                  <h1 className="text-3xl font-bold text-gray-900 mb-3">{property.title}</h1>

                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{property.address}</span>
                  </div>

                  <p className="text-4xl font-bold text-blue-600 mb-6">
                    {formatPrice(property.price, property.type)}
                  </p>
                </div>

                <div className="grid grid-cols-3 gap-4 py-6 border-y border-gray-200">
                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Bed className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.bedrooms}</p>
                      <p className="text-sm text-gray-600">{t('property.bedrooms')}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Bath className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.bathrooms}</p>
                      <p className="text-sm text-gray-600">{t('property.bathrooms')}</p>
                    </div>
                  </div>

                  <div className="flex items-center space-x-3">
                    <div className="p-3 bg-blue-100 rounded-lg">
                      <Maximize className="w-6 h-6 text-blue-600" />
                    </div>
                    <div>
                      <p className="text-2xl font-bold text-gray-900">{property.area_sqm}</p>
                      <p className="text-sm text-gray-600">m²</p>
                    </div>
                  </div>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('property.description')}</h2>
                  <p className="text-gray-700 leading-relaxed">{property.description}</p>
                </div>

                <div>
                  <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('property.features')}</h2>
                  <div className="grid grid-cols-2 gap-4">
                    {property.features.map((feature, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <Check className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                    {property.accepts_pets && (
                      <div className="flex items-center space-x-2">
                        <PawPrint className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{t('property.acceptsPets')}</span>
                      </div>
                    )}
                    {property.furnished && (
                      <div className="flex items-center space-x-2">
                        <Sofa className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{t('property.furnished')}</span>
                      </div>
                    )}
                    {property.parking_spaces > 0 && (
                      <div className="flex items-center space-x-2">
                        <Car className="w-5 h-5 text-green-600" />
                        <span className="text-gray-700">{property.parking_spaces} {t('property.parking')}</span>
                      </div>
                    )}
                  </div>
                </div>

                {(property.condominium_fee > 0 || property.iptu_annual > 0) && (
                  <div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-4">{t('property.additionalCosts')}</h2>
                    <div className="bg-gray-50 rounded-lg p-4 space-y-2">
                      {property.condominium_fee > 0 && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Building2 className="w-5 h-5 text-gray-600" />
                            <span className="text-gray-700">{t('property.condominium')}</span>
                          </div>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(property.condominium_fee)}{t('property.month')}
                          </span>
                        </div>
                      )}
                      {property.iptu_annual > 0 && (
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-2">
                            <Euro className="w-5 h-5 text-gray-600" />
                            <span className="text-gray-700">{t('property.yearlyTax')}</span>
                          </div>
                          <span className="font-semibold text-gray-900">
                            {formatCurrency(property.iptu_annual)}
                          </span>
                        </div>
                      )}
                    </div>
                  </div>
                )}
              </div>

              <div className="lg:col-span-1">
                <div className="bg-gray-50 rounded-2xl p-6 sticky top-4">
                  <h3 className="text-xl font-bold text-gray-900 mb-4">{t('visit.scheduleTitle')}</h3>

                  {success ? (
                    <div className="text-center py-8">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <Check className="w-8 h-8 text-green-600" />
                      </div>
                      <p className="text-lg font-semibold text-gray-900 mb-2">{t('visit.success')}</p>
                      <p className="text-sm text-gray-600">{t('visit.successMessage')}</p>
                    </div>
                  ) : (
                    <form onSubmit={handleScheduleVisit} className="space-y-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('visit.name')}
                        </label>
                        <input
                          type="text"
                          required
                          value={visitForm.name}
                          onChange={(e) => setVisitForm({ ...visitForm, name: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('visit.phone')}
                        </label>
                        <input
                          type="tel"
                          required
                          value={visitForm.phone}
                          onChange={(e) => setVisitForm({ ...visitForm, phone: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('visit.email')}
                        </label>
                        <input
                          type="email"
                          required
                          value={visitForm.email}
                          onChange={(e) => setVisitForm({ ...visitForm, email: e.target.value })}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                        />
                      </div>

                      <div className="grid grid-cols-2 gap-3">
                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {t('visit.date')}
                          </label>
                          <input
                            type="date"
                            required
                            value={visitForm.date}
                            onChange={(e) => setVisitForm({ ...visitForm, date: e.target.value })}
                            min={new Date().toISOString().split('T')[0]}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-sm font-medium text-gray-700 mb-1">
                            {t('visit.time')}
                          </label>
                          <input
                            type="time"
                            required
                            value={visitForm.time}
                            onChange={(e) => setVisitForm({ ...visitForm, time: e.target.value })}
                            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">
                          {t('visit.notes')}
                        </label>
                        <textarea
                          value={visitForm.notes}
                          onChange={(e) => setVisitForm({ ...visitForm, notes: e.target.value })}
                          rows={3}
                          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none resize-none"
                          placeholder={t('visit.notesPlaceholder')}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-semibold flex items-center justify-center space-x-2 transition-all disabled:opacity-50"
                      >
                        <Calendar className="w-5 h-5" />
                        <span>{submitting ? t('visit.scheduling') : t('visit.scheduleButton')}</span>
                      </button>
                    </form>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
