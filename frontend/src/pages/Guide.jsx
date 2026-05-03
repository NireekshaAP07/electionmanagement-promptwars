import React from 'react';
import { useTranslation } from 'react-i18next';
import ChatAssistant from '../components/ChatAssistant';
import ScenarioButtons from '../components/ScenarioButtons';

const Guide = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {t('voter_guide')}
          </h1>
          <p className="mt-3 max-w-2xl mx-auto text-xl text-gray-500 dark:text-gray-400 sm:mt-4">
            {t('guide_desc')}
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <ChatAssistant />
          </div>
          <div className="lg:col-span-1">
            <ScenarioButtons />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Guide;
