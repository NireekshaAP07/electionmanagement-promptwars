import React, { useState } from 'react';
import { UserPlus, FileSignature, Mic, Vote, Calculator, Trophy, ChevronDown, ChevronUp } from 'lucide-react';
import { useTranslation } from 'react-i18next';

const LifecycleSteps = () => {
  const { t } = useTranslation();
  const [expandedStep, setExpandedStep] = useState(null);

  const steps = [
    {
      id: 1,
      title: t('step1_title'),
      icon: <UserPlus className="text-blue-500" size={32} />,
      summary: t('step1_summary'),
      details: t('step1_details')
    },
    {
      id: 2,
      title: t('step2_title'),
      icon: <FileSignature className="text-purple-500" size={32} />,
      summary: t('step2_summary'),
      details: t('step2_details')
    },
    {
      id: 3,
      title: t('step3_title'),
      icon: <Mic className="text-pink-500" size={32} />,
      summary: t('step3_summary'),
      details: t('step3_details')
    },
    {
      id: 4,
      title: t('step4_title'),
      icon: <Vote className="text-governmentBlue" size={32} />,
      summary: t('step4_summary'),
      details: t('step4_details')
    },
    {
      id: 5,
      title: t('step5_title'),
      icon: <Calculator className="text-orange-500" size={32} />,
      summary: t('step5_summary'),
      details: t('step5_details')
    },
    {
      id: 6,
      title: t('step6_title'),
      icon: <Trophy className="text-green-500" size={32} />,
      summary: t('step6_summary'),
      details: t('step6_details')
    }
  ];

  const toggleStep = (id) => {
    if (expandedStep === id) setExpandedStep(null);
    else setExpandedStep(id);
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {steps.map((step) => (
        <div key={step.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-100 dark:border-gray-700 p-6 flex flex-col transition-all hover:shadow-lg">
          <div className="flex items-center justify-between mb-4">
            <div className="bg-gray-50 dark:bg-gray-700 p-3 rounded-full">
              {step.icon}
            </div>
            <span className="text-2xl font-bold text-gray-200 dark:text-gray-600">0{step.id}</span>
          </div>
          <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">{step.title}</h3>
          <p className="text-gray-600 dark:text-gray-400 mb-4 flex-grow">{step.summary}</p>
          
          <button 
            onClick={() => toggleStep(step.id)}
            className="flex items-center text-governmentBlue dark:text-blue-400 font-medium hover:text-blue-800 dark:hover:text-blue-300 transition-colors mt-auto"
          >
            {expandedStep === step.id ? t('show_less') : t('learn_more')}
            {expandedStep === step.id ? <ChevronUp size={16} className="ml-1" /> : <ChevronDown size={16} className="ml-1" />}
          </button>
          
          {expandedStep === step.id && (
            <div className="mt-4 pt-4 border-t border-gray-100 dark:border-gray-700 text-sm text-gray-600 dark:text-gray-300">
              {step.details}
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default LifecycleSteps;
