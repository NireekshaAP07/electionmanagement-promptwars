import React from 'react';
import { useTranslation } from 'react-i18next';

const LanguageToggle = () => {
  const { i18n } = useTranslation();

  const toggleLanguage = () => {
    const isEnglish = i18n.resolvedLanguage === 'en' || i18n.language.startsWith('en');
    const newLang = isEnglish ? 'kn' : 'en';
    i18n.changeLanguage(newLang);
  };

  const isEnglish = i18n.resolvedLanguage === 'en' || (i18n.language && i18n.language.startsWith('en'));

  return (
    <button
      onClick={toggleLanguage}
      className="flex items-center px-3 py-1 border border-gray-300 dark:border-gray-600 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-governmentBlue"
    >
      <span className="mr-2">🌐</span>
      {isEnglish ? 'ಕನ್ನಡ' : 'English'}
    </button>
  );
};

export default LanguageToggle;
