import React from 'react';
import { useTranslation } from 'react-i18next';
import Timeline from '../components/Timeline';
import LifecycleSteps from '../components/LifecycleSteps';

const TimelinePage = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Election Lifecycle Section */}
        <div className="mb-20">
          <div className="text-center mb-12">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              {t('election_lifecycle')}
            </h1>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
              {t('lifecycle_desc')}
            </p>
          </div>
          <LifecycleSteps />
        </div>

        {/* Timeline Section */}
        <div>
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
              {t('deadlines')}
            </h2>
            <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400">
              {t('deadlines_desc')}
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <Timeline />
          </div>
        </div>

      </div>
    </div>
  );
};

export default TimelinePage;
