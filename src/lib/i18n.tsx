import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

export type Language = 'it' | 'en' | 'de';

interface Translations {
  [key: string]: {
    it: string;
    en: string;
    de: string;
  };
}

const translations: Translations = {
  'nav.home': { it: 'Home', en: 'Home', de: 'Startseite' },
  'nav.dashboard': { it: 'Dashboard', en: 'Dashboard', de: 'Dashboard' },
  'nav.messages': { it: 'Messaggi', en: 'Messages', de: 'Nachrichten' },
  'nav.contracts': { it: 'Contratti', en: 'Contracts', de: 'Verträge' },
  'nav.login': { it: 'Accedi', en: 'Login', de: 'Anmelden' },
  'nav.register': { it: 'Registrati', en: 'Sign Up', de: 'Registrieren' },
  'nav.logout': { it: 'Esci', en: 'Logout', de: 'Abmelden' },

  'hero.title': { it: 'La Tua Casa dei Sogni', en: 'Your Dream Home', de: 'Ihr Traumhaus' },
  'hero.subtitle': { it: 'Ti Aspetta', en: 'Awaits You', de: 'Wartet auf Sie' },
  'hero.description': { it: 'Trova la proprietà perfetta in tutta Italia', en: 'Find the perfect property throughout Italy', de: 'Finden Sie die perfekte Immobilie in ganz Italien' },
  'hero.search': { it: 'Cerca per città, zona o tipo di proprietà...', en: 'Search by city, area or property type...', de: 'Suche nach Stadt, Gebiet oder Immobilientyp...' },
  'hero.all': { it: 'Tutti', en: 'All', de: 'Alle' },
  'hero.sale': { it: 'Vendita', en: 'Sale', de: 'Verkauf' },
  'hero.rent': { it: 'Affitto', en: 'Rent', de: 'Miete' },

  'filters.title': { it: 'Filtra per categoria', en: 'Filter by category', de: 'Nach Kategorie filtern' },
  'filters.all': { it: 'Tutti', en: 'All', de: 'Alle' },
  'filters.apartments': { it: 'Appartamenti', en: 'Apartments', de: 'Wohnungen' },
  'filters.villas': { it: 'Ville', en: 'Villas', de: 'Villen' },
  'filters.houses': { it: 'Case', en: 'Houses', de: 'Häuser' },
  'filters.commercial': { it: 'Commerciale', en: 'Commercial', de: 'Gewerbe' },
  'filters.locationPlaceholder': { it: 'Cerca per città, regione o CAP...', en: 'Search by city, region or postal code...', de: 'Suche nach Stadt, Region oder PLZ...' },
  'filters.map': { it: 'Mappa', en: 'Map', de: 'Karte' },
  'filters.toggleMap': { it: 'Mostra/Nascondi Mappa', en: 'Show/Hide Map', de: 'Karte anzeigen/verbergen' },
  'filters.mapView': { it: 'Vista Mappa per Località', en: 'Map View by Location', de: 'Kartenansicht nach Standort' },
  'filters.property': { it: 'proprietà', en: 'property', de: 'Immobilie' },
  'filters.properties': { it: 'proprietà', en: 'properties', de: 'Immobilien' },
  'filters.moreProperties': { it: 'altre proprietà', en: 'more properties', de: 'weitere Immobilien' },

  'featured.title': { it: 'Proprietà in Evidenza', en: 'Featured Properties', de: 'Hervorgehobene Immobilien' },
  'featured.subtitle': { it: 'Le migliori offerte selezionate per te', en: 'The best offers selected for you', de: 'Die besten Angebote für Sie ausgewählt' },

  'property.bedrooms': { it: 'Camere', en: 'Bedrooms', de: 'Schlafzimmer' },
  'property.bathrooms': { it: 'Bagni', en: 'Bathrooms', de: 'Badezimmer' },
  'property.details': { it: 'Dettagli', en: 'Details', de: 'Details' },
  'property.month': { it: '/mese', en: '/month', de: '/Monat' },
  'property.features': { it: 'Caratteristiche', en: 'Features', de: 'Eigenschaften' },
  'property.description': { it: 'Descrizione', en: 'Description', de: 'Beschreibung' },
  'property.additionalCosts': { it: 'Costi Aggiuntivi', en: 'Additional Costs', de: 'Zusätzliche Kosten' },
  'property.condominium': { it: 'Condominio', en: 'Condominium Fee', de: 'Hausgeld' },
  'property.yearlyTax': { it: 'Tasse Annuali', en: 'Yearly Property Tax', de: 'Jährliche Grundsteuer' },
  'property.acceptsPets': { it: 'Accetta Animali', en: 'Pets Allowed', de: 'Haustiere erlaubt' },
  'property.furnished': { it: 'Arredato', en: 'Furnished', de: 'Möbliert' },
  'property.parkingSpaces': { it: 'Posti Auto', en: 'Parking Spaces', de: 'Parkplätze' },
  'property.parking': { it: 'Parcheggio', en: 'Parking', de: 'Parkplatz' },

  'list.found': { it: 'proprietà trovate', en: 'properties found', de: 'Immobilien gefunden' },
  'list.noProperties': { it: 'Nessuna proprietà trovata', en: 'No properties found', de: 'Keine Immobilien gefunden' },
  'list.tryFilters': { it: 'Prova a modificare i tuoi filtri di ricerca', en: 'Try modifying your search filters', de: 'Versuchen Sie, Ihre Suchfilter zu ändern' },

  'auth.welcome': { it: 'Bentornato!', en: 'Welcome back!', de: 'Willkommen zurück!' },
  'auth.welcomeSubtitle': { it: 'Accedi al tuo account GoCasa360', en: 'Sign in to your GoCasa360 account', de: 'Melden Sie sich bei Ihrem GoCasa360-Konto an' },
  'auth.email': { it: 'Email', en: 'Email', de: 'E-Mail' },
  'auth.password': { it: 'Password', en: 'Password', de: 'Passwort' },
  'auth.loginButton': { it: 'Accedi', en: 'Sign In', de: 'Anmelden' },
  'auth.loggingIn': { it: 'Accesso in corso...', en: 'Signing in...', de: 'Anmeldung läuft...' },
  'auth.noAccount': { it: 'Non hai un account?', en: "Don't have an account?", de: 'Noch kein Konto?' },
  'auth.signUp': { it: 'Registrati', en: 'Sign up', de: 'Registrieren' },
  'auth.hasAccount': { it: 'Hai già un account?', en: 'Already have an account?', de: 'Haben Sie bereits ein Konto?' },

  'register.title': { it: 'Crea il tuo account', en: 'Create your account', de: 'Erstellen Sie Ihr Konto' },
  'register.subtitle': { it: 'Inizia a gestire i tuoi immobili in modo semplice', en: 'Start managing your properties easily', de: 'Beginnen Sie einfach mit der Verwaltung Ihrer Immobilien' },
  'register.accountType': { it: 'Tipo di account', en: 'Account type', de: 'Kontotyp' },
  'register.tenant': { it: 'Inquilino', en: 'Tenant', de: 'Mieter' },
  'register.tenantDesc': { it: 'Cerco casa', en: 'Looking for property', de: 'Suche Immobilie' },
  'register.owner': { it: 'Proprietario', en: 'Owner', de: 'Eigentümer' },
  'register.ownerDesc': { it: 'Ho immobili', en: 'Have properties', de: 'Habe Immobilien' },
  'register.both': { it: 'Entrambi', en: 'Both', de: 'Beides' },
  'register.bothDesc': { it: 'Entrambe le opzioni', en: 'Both options', de: 'Beide Optionen' },
  'register.fullName': { it: 'Nome completo', en: 'Full name', de: 'Vollständiger Name' },
  'register.taxId': { it: 'Codice Fiscale / Tax ID', en: 'Tax ID / Codice Fiscale', de: 'Steuer-ID / Codice Fiscale' },
  'register.phone': { it: 'Telefono', en: 'Phone', de: 'Telefon' },
  'register.passwordHint': { it: 'Minimo 6 caratteri', en: 'Minimum 6 characters', de: 'Mindestens 6 Zeichen' },
  'register.createButton': { it: 'Crea account', en: 'Create account', de: 'Konto erstellen' },
  'register.creating': { it: 'Creazione in corso...', en: 'Creating account...', de: 'Konto wird erstellt...' },

  'visit.scheduleTitle': { it: 'Prenota una Visita', en: 'Schedule a Visit', de: 'Besichtigung vereinbaren' },
  'visit.name': { it: 'Nome completo', en: 'Full name', de: 'Vollständiger Name' },
  'visit.phone': { it: 'Telefono', en: 'Phone', de: 'Telefon' },
  'visit.email': { it: 'Email', en: 'Email', de: 'E-Mail' },
  'visit.date': { it: 'Data', en: 'Date', de: 'Datum' },
  'visit.time': { it: 'Ora', en: 'Time', de: 'Uhrzeit' },
  'visit.notes': { it: 'Note', en: 'Notes', de: 'Notizen' },
  'visit.notesPlaceholder': { it: 'Informazioni aggiuntive...', en: 'Additional information...', de: 'Zusätzliche Informationen...' },
  'visit.scheduleButton': { it: 'Prenota Visita', en: 'Schedule Visit', de: 'Besichtigung vereinbaren' },
  'visit.scheduling': { it: 'Prenotazione in corso...', en: 'Scheduling...', de: 'Wird vereinbart...' },
  'visit.success': { it: 'Visita Prenotata!', en: 'Visit Scheduled!', de: 'Besichtigung vereinbart!' },
  'visit.successMessage': { it: 'Ti contatteremo presto', en: 'We will contact you soon', de: 'Wir werden Sie bald kontaktieren' },

  'owner.dashboard': { it: 'Dashboard Proprietario', en: 'Owner Dashboard', de: 'Eigentümer-Dashboard' },
  'owner.subtitle': { it: 'Gestisci i tuoi immobili e contratti', en: 'Manage your properties and contracts', de: 'Verwalten Sie Ihre Immobilien und Verträge' },
  'owner.totalProperties': { it: 'Totale Immobili', en: 'Total Properties', de: 'Gesamte Immobilien' },
  'owner.rentedProperties': { it: 'Immobili Affittati', en: 'Rented Properties', de: 'Vermietete Immobilien' },
  'owner.monthlyIncome': { it: 'Reddito Mensile', en: 'Monthly Income', de: 'Monatliches Einkommen' },
  'owner.pendingPayments': { it: 'Pagamenti in Sospeso', en: 'Pending Payments', de: 'Ausstehende Zahlungen' },
  'owner.myProperties': { it: 'I Miei Immobili', en: 'My Properties', de: 'Meine Immobilien' },
  'owner.addProperty': { it: 'Aggiungi', en: 'Add', de: 'Hinzufügen' },
  'owner.noProperties': { it: 'Nessun immobile registrato', en: 'No properties registered', de: 'Keine Immobilien registriert' },
  'owner.activeContracts': { it: 'Contratti Attivi', en: 'Active Contracts', de: 'Aktive Verträge' },
  'owner.noContracts': { it: 'Nessun contratto attivo', en: 'No active contracts', de: 'Keine aktiven Verträge' },
  'owner.tenant': { it: 'Inquilino', en: 'Tenant', de: 'Mieter' },
  'owner.start': { it: 'Inizio', en: 'Start', de: 'Beginn' },
  'owner.end': { it: 'Fine', en: 'End', de: 'Ende' },
  'owner.rented': { it: 'Affittato', en: 'Rented', de: 'Vermietet' },
  'owner.available': { it: 'Disponibile', en: 'Available', de: 'Verfügbar' },
  'owner.maintenance': { it: 'Manutenzione', en: 'Maintenance', de: 'Wartung' },

  'tenant.dashboard': { it: 'Dashboard Inquilino', en: 'Tenant Dashboard', de: 'Mieter-Dashboard' },
  'tenant.subtitle': { it: 'Gestisci il tuo contratto e pagamenti', en: 'Manage your contract and payments', de: 'Verwalten Sie Ihren Vertrag und Zahlungen' },
  'tenant.myProperty': { it: 'Il Mio Immobile', en: 'My Property', de: 'Meine Immobilie' },
  'tenant.monthlyRent': { it: 'Affitto Mensile', en: 'Monthly Rent', de: 'Monatliche Miete' },
  'tenant.openRequests': { it: 'Richieste Aperte', en: 'Open Requests', de: 'Offene Anfragen' },
  'tenant.noContract': { it: 'Nessun contratto attivo', en: 'No active contract', de: 'Kein aktiver Vertrag' },
  'tenant.noContractDesc': { it: 'Non hai ancora un contratto di locazione attivo', en: 'You do not have an active lease contract yet', de: 'Sie haben noch keinen aktiven Mietvertrag' },
  'tenant.searchProperties': { it: 'Cerca Immobili', en: 'Search Properties', de: 'Immobilien suchen' },
  'tenant.propertyDetails': { it: 'Dettagli Immobile', en: 'Property Details', de: 'Immobiliendetails' },
  'tenant.startDate': { it: 'Data di inizio', en: 'Start date', de: 'Startdatum' },
  'tenant.endDate': { it: 'Data di fine', en: 'End date', de: 'Enddatum' },
  'tenant.deposit': { it: 'Deposito', en: 'Deposit', de: 'Kaution' },
  'tenant.nextPayment': { it: 'Prossimo Pagamento', en: 'Next Payment', de: 'Nächste Zahlung' },
  'tenant.dueDate': { it: 'Scadenza', en: 'Due date', de: 'Fälligkeitsdatum' },
  'tenant.payNow': { it: 'Paga Ora', en: 'Pay Now', de: 'Jetzt bezahlen' },
  'tenant.noPending': { it: 'Nessun pagamento in sospeso', en: 'No pending payments', de: 'Keine ausstehenden Zahlungen' },
  'tenant.maintenanceTitle': { it: 'Manutenzione', en: 'Maintenance', de: 'Wartung' },
  'tenant.newRequest': { it: 'Nuova Richiesta', en: 'New Request', de: 'Neue Anfrage' },
  'tenant.noRequests': { it: 'Nessuna richiesta registrata', en: 'No requests registered', de: 'Keine Anfragen registriert' },
  'tenant.paymentHistory': { it: 'Storico Pagamenti', en: 'Payment History', de: 'Zahlungshistorie' },
  'tenant.month': { it: 'Mese', en: 'Month', de: 'Monat' },
  'tenant.amount': { it: 'Importo', en: 'Amount', de: 'Betrag' },
  'tenant.status': { it: 'Stato', en: 'Status', de: 'Status' },
  'tenant.paid': { it: 'Pagato', en: 'Paid', de: 'Bezahlt' },
  'tenant.pending': { it: 'In Sospeso', en: 'Pending', de: 'Ausstehend' },
  'tenant.overdue': { it: 'Scaduto', en: 'Overdue', de: 'Überfällig' },
  'tenant.open': { it: 'Aperto', en: 'Open', de: 'Offen' },
  'tenant.inProgress': { it: 'In corso', en: 'In Progress', de: 'In Bearbeitung' },
  'tenant.resolved': { it: 'Risolto', en: 'Resolved', de: 'Gelöst' },

  'userType.owner': { it: 'Proprietario', en: 'Owner', de: 'Eigentümer' },
  'userType.tenant': { it: 'Inquilino', en: 'Tenant', de: 'Mieter' },
  'userType.both': { it: 'Proprietario/Inquilino', en: 'Owner/Tenant', de: 'Eigentümer/Mieter' },

  'favorites.title': { it: 'I Miei Preferiti', en: 'My Favorites', de: 'Meine Favoriten' },
  'favorites.add': { it: 'Aggiungi ai preferiti', en: 'Add to favorites', de: 'Zu Favoriten hinzufügen' },
  'favorites.remove': { it: 'Rimuovi dai preferiti', en: 'Remove from favorites', de: 'Von Favoriten entfernen' },
  'favorites.empty': { it: 'Nessun preferito salvato', en: 'No favorites saved', de: 'Keine Favoriten gespeichert' },
  'favorites.emptyDesc': { it: 'Inizia ad aggiungere proprietà ai tuoi preferiti', en: 'Start adding properties to your favorites', de: 'Beginnen Sie, Immobilien zu Ihren Favoriten hinzuzufügen' },
  'favorites.count': { it: 'preferiti', en: 'favorites', de: 'Favoriten' },

  'messages.title': { it: 'Messaggi', en: 'Messages', de: 'Nachrichten' },
  'messages.inbox': { it: 'Posta in arrivo', en: 'Inbox', de: 'Posteingang' },
  'messages.sent': { it: 'Inviati', en: 'Sent', de: 'Gesendet' },
  'messages.compose': { it: 'Nuovo Messaggio', en: 'New Message', de: 'Neue Nachricht' },
  'messages.send': { it: 'Invia', en: 'Send', de: 'Senden' },
  'messages.to': { it: 'A', en: 'To', de: 'An' },
  'messages.subject': { it: 'Oggetto', en: 'Subject', de: 'Betreff' },
  'messages.message': { it: 'Messaggio', en: 'Message', de: 'Nachricht' },
  'messages.noMessages': { it: 'Nessun messaggio', en: 'No messages', de: 'Keine Nachrichten' },
  'messages.unread': { it: 'non letti', en: 'unread', de: 'ungelesen' },
};

interface I18nContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
  formatCurrency: (amount: number) => string;
  formatDate: (date: string) => string;
}

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>(() => {
    const stored = localStorage.getItem('language');
    return (stored as Language) || 'it';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key: string): string => {
    return translations[key]?.[language] || key;
  };

  const formatCurrency = (amount: number): string => {
    const localeMap = { it: 'it-IT', en: 'en-US', de: 'de-DE' };
    return new Intl.NumberFormat(localeMap[language], {
      style: 'currency',
      currency: 'EUR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const formatDate = (date: string): string => {
    const localeMap = { it: 'it-IT', en: 'en-US', de: 'de-DE' };
    return new Date(date).toLocaleDateString(localeMap[language]);
  };

  return (
    <I18nContext.Provider value={{ language, setLanguage, t, formatCurrency, formatDate }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within I18nProvider');
  }
  return context;
}
