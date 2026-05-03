import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { Moon, Sun, Menu, X } from 'lucide-react';
import LanguageToggle from './LanguageToggle';

const Header = ({ darkMode, toggleDarkMode }) => {
  const { t } = useTranslation();
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  return (
    <header className="bg-white dark:bg-gray-800 shadow-sm border-b-4 border-governmentBlue">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="flex-shrink-0 flex items-center">
              <span className="font-bold text-2xl text-governmentBlue dark:text-blue-400">KarVote</span>
            </Link>
          </div>
          
          <div className="hidden md:flex md:items-center md:space-x-8">
            <Link to="/" className="text-gray-700 dark:text-gray-300 hover:text-governmentBlue dark:hover:text-blue-400 font-medium">{t('home')}</Link>
            <Link to="/guide" className="text-gray-700 dark:text-gray-300 hover:text-governmentBlue dark:hover:text-blue-400 font-medium">{t('voter_guide')}</Link>
            <Link to="/timeline" className="text-gray-700 dark:text-gray-300 hover:text-governmentBlue dark:hover:text-blue-400 font-medium">{t('deadlines')}</Link>
            <Link to="/faq" className="text-gray-700 dark:text-gray-300 hover:text-governmentBlue dark:hover:text-blue-400 font-medium">{t('faq')}</Link>
            <Link to="/quiz" className="text-gray-700 dark:text-gray-300 hover:text-governmentBlue dark:hover:text-blue-400 font-medium">{t('quiz')}</Link>
            
            <div className="flex items-center space-x-4 ml-4 pl-4 border-l border-gray-200 dark:border-gray-700">
              <LanguageToggle />
              <button
                onClick={toggleDarkMode}
                className="p-2 rounded-full text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 focus:outline-none"
              >
                {darkMode ? <Sun size={20} /> : <Moon size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="p-2 rounded-md text-gray-400 hover:text-gray-500 hover:bg-gray-100 focus:outline-none focus:bg-gray-100 focus:text-gray-500"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>

      {isMenuOpen && (
        <div className="md:hidden">
          <div className="pt-2 pb-3 space-y-1">
            <Link to="/" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">{t('home')}</Link>
            <Link to="/guide" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">{t('voter_guide')}</Link>
            <Link to="/timeline" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">{t('deadlines')}</Link>
            <Link to="/faq" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">{t('faq')}</Link>
            <Link to="/quiz" className="block pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-gray-600 hover:bg-gray-50 hover:border-gray-300 hover:text-gray-800">{t('quiz')}</Link>
          </div>
        </div>
      )}
    </header>
  );
};

export default Header;
