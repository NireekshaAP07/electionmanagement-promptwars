import React from 'react';
import { useTranslation } from 'react-i18next';
import { ExternalLink } from 'lucide-react';

const Footer = () => {
  const { t } = useTranslation();

  return (
    <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-auto">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start space-x-6 md:order-2">
            <a href="https://eci.gov.in" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-governmentBlue dark:hover:text-blue-400 flex items-center">
              <span>{t('footer_eci')}</span>
              <ExternalLink size={14} className="ml-1" />
            </a>
            <a href="https://nvsp.in" target="_blank" rel="noopener noreferrer" className="text-gray-500 dark:text-gray-400 hover:text-governmentBlue dark:hover:text-blue-400 flex items-center">
              <span>{t('footer_nvsp')}</span>
              <ExternalLink size={14} className="ml-1" />
            </a>
          </div>
          <div className="mt-8 md:mt-0 md:order-1">
            <p className="text-center text-sm text-gray-500 dark:text-gray-400">
              &copy; {new Date().getFullYear()} {t('app_title')}. {t('footer_rights')}
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
