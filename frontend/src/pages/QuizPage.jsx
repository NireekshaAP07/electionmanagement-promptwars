import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const QuizPage = () => {
  const { t } = useTranslation();

  const quizQuestions = [
    {
      id: 1,
      question: t('quiz1_q'),
      options: [t('quiz1_o1'), t('quiz1_o2'), t('quiz1_o3'), t('quiz1_o4')],
      answer: t('quiz1_a'),
      explanation: t('quiz1_exp')
    },
    {
      id: 2,
      question: t('quiz2_q'),
      options: [t('quiz2_o1'), t('quiz2_o2'), t('quiz2_o3'), t('quiz2_o4')],
      answer: t('quiz2_a'),
      explanation: t('quiz2_exp')
    },
    {
      id: 3,
      question: t('quiz3_q'),
      options: [t('quiz3_o1'), t('quiz3_o2'), t('quiz3_o3'), t('quiz3_o4')],
      answer: t('quiz3_a'),
      explanation: t('quiz3_exp')
    },
    {
      id: 4,
      question: t('quiz4_q'),
      options: [t('quiz4_o1'), t('quiz4_o2')],
      answer: t('quiz4_a'),
      explanation: t('quiz4_exp')
    }
  ];

  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [score, setScore] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [isAnswered, setIsAnswered] = useState(false);

  const handleAnswerSelect = (option) => {
    if (isAnswered) return;
    setSelectedAnswer(option);
  };

  const handleCheckAnswer = () => {
    if (!selectedAnswer) return;
    
    setIsAnswered(true);
    if (selectedAnswer === quizQuestions[currentQuestion].answer) {
      setScore(score + 1);
    }
  };

  const handleNextQuestion = () => {
    if (currentQuestion + 1 < quizQuestions.length) {
      setCurrentQuestion(currentQuestion + 1);
      setSelectedAnswer(null);
      setIsAnswered(false);
    } else {
      setShowResults(true);
    }
  };

  const restartQuiz = () => {
    setCurrentQuestion(0);
    setSelectedAnswer(null);
    setScore(0);
    setShowResults(false);
    setIsAnswered(false);
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-900 min-h-screen py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white sm:text-4xl">
            {t('quiz_title')}
          </h1>
          <p className="mt-3 text-xl text-gray-500 dark:text-gray-400">
            {t('quiz_desc')}
          </p>
        </div>

        <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden border border-gray-100 dark:border-gray-700">
          {showResults ? (
            <div className="p-10 text-center">
              <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">{t('quiz_completed')}</h2>
              <div className="flex justify-center items-center mb-6">
                <div className="w-32 h-32 rounded-full border-8 border-governmentBlue flex items-center justify-center">
                  <span className="text-4xl font-bold text-governmentBlue dark:text-blue-400">
                    {score}/{quizQuestions.length}
                  </span>
                </div>
              </div>
              <p className="text-lg text-gray-600 dark:text-gray-300 mb-8">
                {score === quizQuestions.length 
                  ? t('quiz_excellent')
                  : t('quiz_good')}
              </p>
              <button 
                onClick={restartQuiz}
                className="px-8 py-3 bg-governmentBlue text-white rounded-lg font-medium hover:bg-blue-800 transition-colors"
              >
                {t('quiz_restart')}
              </button>
            </div>
          ) : (
            <div className="p-8">
              <div className="flex justify-between items-center mb-6">
                <span className="text-sm font-medium text-gray-500 dark:text-gray-400">
                  {t('quiz_question_lbl')} {currentQuestion + 1} {t('quiz_of')} {quizQuestions.length}
                </span>
                <span className="text-sm font-medium text-governmentBlue dark:text-blue-400">
                  {t('quiz_score')}: {score}
                </span>
              </div>
              
              <div className="w-full bg-gray-200 rounded-full h-2.5 dark:bg-gray-700 mb-8">
                <div 
                  className="bg-governmentBlue h-2.5 rounded-full transition-all duration-300" 
                  style={{ width: `${((currentQuestion) / quizQuestions.length) * 100}%` }}
                ></div>
              </div>

              <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-8">
                {quizQuestions[currentQuestion].question}
              </h2>

              <div className="space-y-4 mb-8">
                {quizQuestions[currentQuestion].options.map((option, index) => {
                  let buttonClass = "w-full text-left p-4 rounded-xl border-2 transition-all ";
                  
                  if (!isAnswered) {
                    buttonClass += selectedAnswer === option 
                      ? "border-governmentBlue bg-blue-50 dark:bg-blue-900/20 text-governmentBlue dark:text-blue-300" 
                      : "border-gray-200 dark:border-gray-600 hover:border-governmentBlue dark:hover:border-blue-400 text-gray-700 dark:text-gray-200";
                  } else {
                    if (option === quizQuestions[currentQuestion].answer) {
                      buttonClass += "border-green-500 bg-green-50 dark:bg-green-900/20 text-green-700 dark:text-green-300"; // Correct answer
                    } else if (selectedAnswer === option) {
                      buttonClass += "border-red-500 bg-red-50 dark:bg-red-900/20 text-red-700 dark:text-red-300"; // Wrong selected answer
                    } else {
                      buttonClass += "border-gray-200 dark:border-gray-600 text-gray-500 dark:text-gray-500 opacity-50"; // Unselected wrong options
                    }
                  }

                  return (
                    <button
                      key={index}
                      onClick={() => handleAnswerSelect(option)}
                      disabled={isAnswered}
                      className={buttonClass}
                    >
                      {option}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className="mb-8 p-4 bg-blue-50 dark:bg-gray-700 rounded-lg border-l-4 border-governmentBlue">
                  <h4 className="font-bold text-gray-900 dark:text-white mb-1">{t('quiz_explanation')}:</h4>
                  <p className="text-gray-700 dark:text-gray-300">{quizQuestions[currentQuestion].explanation}</p>
                </div>
              )}

              <div className="flex justify-end">
                {!isAnswered ? (
                  <button
                    onClick={handleCheckAnswer}
                    disabled={!selectedAnswer}
                    className="px-6 py-3 bg-governmentBlue text-white rounded-lg font-medium hover:bg-blue-800 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
                  >
                    {t('quiz_check')}
                  </button>
                ) : (
                  <button
                    onClick={handleNextQuestion}
                    className="px-6 py-3 bg-governmentBlue text-white rounded-lg font-medium hover:bg-blue-800 transition-colors"
                  >
                    {currentQuestion + 1 === quizQuestions.length ? t('quiz_show_results') : t('quiz_next')}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default QuizPage;
