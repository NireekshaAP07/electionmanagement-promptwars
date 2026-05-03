import React from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle, Info, Calendar } from 'lucide-react';

const Home = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen">
      {/* Hero Section */}
      <div className="bg-governmentBlue text-white pt-20 pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-6">
            {t('hero_title')}
          </h1>
          <p className="mt-4 text-xl md:text-2xl text-blue-100 max-w-3xl mx-auto mb-10">
            {t('hero_desc')}
          </p>
          <div className="flex justify-center gap-4 flex-col sm:flex-row">
            <Link
              to="/guide"
              className="inline-flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-governmentBlue bg-white hover:bg-gray-50 md:py-4 md:text-lg md:px-10 transition-colors shadow-lg hover:shadow-xl"
            >
              {t('start_journey')}
              <ArrowRight className="ml-2" size={20} />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto py-16 px-4 sm:px-6 lg:px-8 -mt-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border-t-4 border-blue-500 transform transition duration-500 hover:scale-105">
            <div className="bg-blue-100 dark:bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center mb-6 text-blue-600 dark:text-blue-400">
              <Info size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{t('feat_ai_title')}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('feat_ai_desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border-t-4 border-green-500 transform transition duration-500 hover:scale-105">
            <div className="bg-green-100 dark:bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center mb-6 text-green-600 dark:text-green-400">
              <CheckCircle size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{t('feat_reg_title')}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('feat_reg_desc')}
            </p>
          </div>

          <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border-t-4 border-purple-500 transform transition duration-500 hover:scale-105">
            <div className="bg-purple-100 dark:bg-gray-700 w-12 h-12 rounded-full flex items-center justify-center mb-6 text-purple-600 dark:text-purple-400">
              <Calendar size={24} />
            </div>
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">{t('feat_deadlines_title')}</h3>
            <p className="text-gray-600 dark:text-gray-300">
              {t('feat_deadlines_desc')}
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
