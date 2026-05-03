import React, { useState } from 'react';
import { ChevronDown, ChevronUp, AlertCircle, HelpCircle, MapPin, CreditCard } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const ScenarioButtons = () => {
  const { t } = useTranslation();
  const [openScenario, setOpenScenario] = useState(null);

  const scenarios = [
    {
      id: 1,
      title: t('scen1_title'),
      icon: <HelpCircle className="text-blue-500" size={24} />,
      content: t('scen1_content')
    },
    {
      id: 2,
      title: t('scen2_title'),
      icon: <AlertCircle className="text-red-500" size={24} />,
      content: t('scen2_content')
    },
    {
      id: 3,
      title: t('scen3_title'),
      icon: <MapPin className="text-green-500" size={24} />,
      content: t('scen3_content')
    },
    {
      id: 4,
      title: t('scen4_title'),
      icon: <CreditCard className="text-purple-500" size={24} />,
      content: t('scen4_content')
    }
  ];

  const toggleScenario = (id) => {
    if (openScenario === id) {
      setOpenScenario(null);
    } else {
      setOpenScenario(id);
    }
  };

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-6">
      <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4 border-b pb-2 dark:border-gray-700">{t('common_scenarios')}</h3>
      <div className="space-y-3">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="border border-gray-200 dark:border-gray-700 rounded-lg overflow-hidden">
            <button
              onClick={() => toggleScenario(scenario.id)}
              className="w-full flex items-center justify-between p-4 bg-gray-50 dark:bg-gray-700 hover:bg-gray-100 dark:hover:bg-gray-600 transition-colors focus:outline-none"
            >
              <div className="flex items-center space-x-3">
                {scenario.icon}
                <span className="font-medium text-gray-800 dark:text-gray-200 text-left">{scenario.title}</span>
              </div>
              {openScenario === scenario.id ? (
                <ChevronUp className="text-gray-500 dark:text-gray-400" size={20} />
              ) : (
                <ChevronDown className="text-gray-500 dark:text-gray-400" size={20} />
              )}
            </button>
            {openScenario === scenario.id && (
              <div className="p-4 bg-white dark:bg-gray-800 text-gray-600 dark:text-gray-300 border-t border-gray-200 dark:border-gray-700 text-sm leading-relaxed">
                {scenario.content}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
};

export default ScenarioButtons;
