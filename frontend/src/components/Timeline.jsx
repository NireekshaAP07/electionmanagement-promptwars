import React from 'react';
import { useTranslation } from 'react-i18next';
import { CalendarDays, Flag, Vote, CheckSquare, Award } from 'lucide-react';

const Timeline = () => {
  const { t } = useTranslation();

  const events = [
    {
      id: 1,
      title: t('tl1_title'),
      date: t('tl1_date'),
      description: t('tl1_desc'),
      icon: <CheckSquare className="text-white" size={20} />,
      color: "bg-blue-500",
      completed: true,
    },
    {
      id: 2,
      title: t('tl2_title'),
      date: t('tl2_date'),
      description: t('tl2_desc'),
      icon: <CalendarDays className="text-white" size={20} />,
      color: "bg-indigo-500",
      completed: false,
    },
    {
      id: 3,
      title: t('tl3_title'),
      date: t('tl3_date'),
      description: t('tl3_desc'),
      icon: <Flag className="text-white" size={20} />,
      color: "bg-yellow-500",
      completed: false,
    },
    {
      id: 4,
      title: t('tl4_title'),
      date: t('tl4_date'),
      description: t('tl4_desc'),
      icon: <Vote className="text-white" size={20} />,
      color: "bg-governmentBlue",
      completed: false,
    },
    {
      id: 5,
      title: t('tl5_title'),
      date: t('tl5_date'),
      description: t('tl5_desc'),
      icon: <Award className="text-white" size={20} />,
      color: "bg-green-500",
      completed: false,
    }
  ];

  return (
    <div className="relative border-l-4 border-gray-200 dark:border-gray-700 ml-3 md:ml-6 mt-8">
      {events.map((event, index) => (
        <div key={event.id} className="mb-10 ml-6">
          <span className={`absolute flex items-center justify-center w-10 h-10 rounded-full -left-5 ring-4 ring-white dark:ring-gray-900 ${event.color}`}>
            {event.icon}
          </span>
          <div className="bg-white dark:bg-gray-800 p-5 rounded-lg shadow-sm border border-gray-100 dark:border-gray-700 hover:shadow-md transition-shadow">
            <h3 className="flex items-center mb-1 text-lg font-semibold text-gray-900 dark:text-white">
              {event.title}
              {event.completed && (
                <span className="bg-blue-100 text-blue-800 text-xs font-medium mr-2 px-2.5 py-0.5 rounded dark:bg-blue-900 dark:text-blue-300 ml-3">
                  {t('ongoing')}
                </span>
              )}
            </h3>
            <time className="block mb-2 text-sm font-normal leading-none text-gray-400 dark:text-gray-500">
              {event.date}
            </time>
            <p className="mb-4 text-base font-normal text-gray-500 dark:text-gray-400">
              {event.description}
            </p>
          </div>
        </div>
      ))}
    </div>
  );
};

export default Timeline;
