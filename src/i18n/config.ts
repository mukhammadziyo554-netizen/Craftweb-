import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Add your English translations here
      hero: {
        headline: 'Engineering Digital Authority.',
        subtext: 'We design, develop and scale high-performance digital platforms.',
        cta: 'Start Your Project',
        work: 'View Our Work',
      },
      // ...other sections
    },
  },
  ru: {
    translation: {
      hero: {
        headline: 'Инжиниринг цифрового авторитета.',
        subtext: 'Мы проектируем, разрабатываем и масштабируем высокопроизводительные цифровые платформы.',
        cta: 'Начать проект',
        work: 'Наши работы',
      },
    },
  },
  uz: {
    translation: {
      hero: {
        headline: 'Raqamli Avtoritet Muhandisligi.',
        subtext: 'Biz yuqori samarali raqamli platformalarni loyihalash, ishlab chiqish va kengaytirish bilan shug‘ullanamiz.',
        cta: 'Loyihani boshlash',
        work: 'Ishlarimiz',
      },
    },
  },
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
