import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Navigation
      home: 'Home',
      bookDarshan: 'Book Darshan',
      liveDashboard: 'Live Dashboard',
      parking: 'Parking',
      accessibility: 'Accessibility',
      contact: 'Contact',
      
      // Hero Section
      heroTitle: 'TirthaYatra Sugam:',
      heroSubtitle: 'Your Guide to a Seamless Spiritual Journey',
      heroDescription: 'Experience divine peace with smart booking, real-time updates, and seamless pilgrimage management for Somnath, Dwarka, and other sacred destinations.',
      bookDarshanPass: 'Book Darshan Pass',
      viewLiveDashboard: 'View Live Dashboard',
      
      // Features
      featuresTitle: 'Smart Features for Your Sacred Journey',
      featuresSubtitle: 'Experience the perfect blend of tradition and technology for a peaceful pilgrimage',
      preBookSlots: 'Pre-book Darshan Slots',
      liveWaitTimes: 'Live Wait Times',
      smartParkingInfo: 'Smart Parking Info',
      realTimeAlerts: 'Real-time Alerts',
      
      // Common
      selectTemple: 'Choose Temple',
      selectDate: 'Select Date',
      contactName: 'Contact Name',
      mobileNumber: 'Mobile Number',
      submit: 'Submit',
      book: 'Book',
      available: 'Available',
      full: 'Full',
      limited: 'Limited',
    }
  },
  hi: {
    translation: {
      // Navigation
      home: 'होम',
      bookDarshan: 'दर्शन बुक करें',
      liveDashboard: 'लाइव डैशबोर्ड',
      parking: 'पार्किंग',
      accessibility: 'सुविधा',
      contact: 'संपर्क',
      
      // Hero Section
      heroTitle: 'तीर्थयात्रा सुगम:',
      heroSubtitle: 'आपकी निर्बाध आध्यात्मिक यात्रा का मार्गदर्शक',
      heroDescription: 'सोमनाथ, द्वारका और अन्य पवित्र स्थलों के लिए स्मार्ट बुकिंग, रियल-टाइम अपडेट और निर्बाध तीर्थयात्रा प्रबंधन के साथ दिव्य शांति का अनुभव करें।',
      bookDarshanPass: 'दर्शन पास बुक करें',
      viewLiveDashboard: 'लाइव डैशबोर्ड देखें',
      
      // Features
      featuresTitle: 'आपकी पवित्र यात्रा के लिए स्मार्ट सुविधाएं',
      featuresSubtitle: 'शांतिपूर्ण तीर्थयात्रा के लिए परंपरा और प्रौद्योगिकी का उत्तम मिश्रण अनुभव करें',
      preBookSlots: 'दर्शन स्लॉट पहले से बुक करें',
      liveWaitTimes: 'लाइव प्रतीक्षा समय',
      smartParkingInfo: 'स्मार्ट पार्किंग जानकारी',
      realTimeAlerts: 'रियल-टाइम अलर्ट',
      
      // Common
      selectTemple: 'मंदिर चुनें',
      selectDate: 'दिनांक चुनें',
      contactName: 'संपर्क नाम',
      mobileNumber: 'मोबाइल नंबर',
      submit: 'जमा करें',
      book: 'बुक करें',
      available: 'उपलब्ध',
      full: 'भरा हुआ',
      limited: 'सीमित',
    }
  },
  gu: {
    translation: {
      // Navigation
      home: 'હોમ',
      bookDarshan: 'દર્શન બુક કરો',
      liveDashboard: 'લાઈવ ડેશબોર્ડ',
      parking: 'પાર્કિંગ',
      accessibility: 'સુવિધા',
      contact: 'સંપર્ક',
      
      // Hero Section
      heroTitle: 'તીર્થયાત્રા સુગમ:',
      heroSubtitle: 'તમારી સરળ આધ્યાત્મિક યાત્રાનો માર્ગદર્શક',
      heroDescription: 'સોમનાથ, દ્વારકા અને અન્ય પવિત્ર સ્થળો માટે સ્માર્ટ બુકિંગ, રિયલ-ટાઇમ અપડેટ્સ અને સરળ તીર્થયાત્રા વ્યવસ્થાપન સાથે દિવ્ય શાંતિનો અનુભવ કરો।',
      bookDarshanPass: 'દર્શન પાસ બુક કરો',
      viewLiveDashboard: 'લાઈવ ડેશબોર્ડ જુઓ',
      
      // Features
      featuresTitle: 'તમારી પવિત્ર યાત્રા માટે સ્માર્ટ સુવિધાઓ',
      featuresSubtitle: 'શાંતિપૂર્ણ તીર્થયાત્રા માટે પરંપરા અને ટેકનોલોજીનું સંપૂર્ણ મિશ્રણ અનુભવો',
      preBookSlots: 'દર્શન સ્લોટ પહેલેથી બુક કરો',
      liveWaitTimes: 'લાઈવ રાહ જોવાનો સમય',
      smartParkingInfo: 'સ્માર્ટ પાર્કિંગ માહિતી',
      realTimeAlerts: 'રિયલ-ટાઇમ અલર્ટ',
      
      // Common
      selectTemple: 'મંદિર પસંદ કરો',
      selectDate: 'તારીખ પસંદ કરો',
      contactName: 'સંપર્ક નામ',
      mobileNumber: 'મોબાઇલ નંબર',
      submit: 'સબમિટ કરો',
      book: 'બુક કરો',
      available: 'ઉપલબ્ધ',
      full: 'ભરેલું',
      limited: 'મર્યાદિત',
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
