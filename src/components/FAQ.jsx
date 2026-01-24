import React, { useState } from 'react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: 'Is MasterJs really free?',
      answer: 'Yes! MasterJs is completely free. We believe quality JavaScript education should be accessible to everyone.',
    },
    {
      question: 'Do I need prior programming experience?',
      answer: 'While some programming basics are helpful, our curriculum starts from the fundamentals and progressively builds up to advanced concepts.',
    },
    {
      question: 'How is my progress tracked?',
      answer: 'Your progress is automatically saved in your browser. When you complete topics and solve challenges, they\'re marked as complete in your profile.',
    },
    {
      question: 'Can I practice coding directly on the platform?',
      answer: 'Absolutely! Each topic includes an interactive code editor where you can write and execute JavaScript code in real-time.',
    },
    {
      question: 'How often is the content updated?',
      answer: 'We regularly update our content to reflect the latest JavaScript features and best practices. ES6+ features are our focus.',
    },
    {
      question: 'Can I use MasterJs on mobile devices?',
      answer: 'Yes! MasterJs is fully responsive and works great on tablets and smartphones, though we recommend desktop for the best coding experience.',
    },
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="py-20 bg-gray-50 dark:bg-gray-800/50">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
            Frequently Asked Questions
          </h2>
          <p className="mt-4 text-xl text-gray-600 dark:text-gray-400">
            Everything you need to know about MasterJs
          </p>
        </div>

        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 overflow-hidden transition-all duration-300"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 dark:hover:bg-gray-700 transition-colors"
              >
                <span className="font-semibold text-gray-900 dark:text-white pr-8">
                  {faq.question}
                </span>
                <svg
                  className={`w-5 h-5 text-gray-500 dark:text-gray-400 transform transition-transform flex-shrink-0 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-6 pb-5 text-gray-600 dark:text-gray-400">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default FAQ;
