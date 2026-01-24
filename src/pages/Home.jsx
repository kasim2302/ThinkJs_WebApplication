import React from 'react';
import { Link } from 'react-router-dom';
import { curriculum } from '../data/curriculum';
import Testimonials from '../components/Testimonials';
import FAQ from '../components/FAQ';
import SearchBar from '../components/SearchBar';

const Home = () => {
  // Get some popular topics to display
  const popularTopics = [
    curriculum.find(c => c.id === 'basics')?.topics.find(t => t.id === 'variables'),
    curriculum.find(c => c.id === 'functions')?.topics.find(t => t.id === 'arrow-functions'),
    curriculum.find(c => c.id === 'advanced')?.topics.find(t => t.id === 'promises'),
  ].filter(Boolean); // Filter out any undefined results just in case

  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-white transition-colors duration-300">
      
      {/* Hero Section */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 z-0">
             <div className="absolute top-0 left-0 w-72 h-72 bg-blue-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob"></div>
             <div className="absolute top-0 right-0 w-72 h-72 bg-purple-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-2000"></div>
             <div className="absolute -bottom-32 left-20 w-72 h-72 bg-pink-400 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-blob animation-delay-4000"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-24 text-center">
            <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 animate-fade-in-up">
              Master Modern <span className="bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-500 bg-clip-text text-transparent">JavaScript</span>
            </h1>
            <p className="mt-4 text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-300">
              Dive deep into ES6+ features. Learn Arrow Functions, Classes, Destructuring, and more with interactive code examples and instant feedback.
            </p>
            
            {/* Search Bar */}
            <div className="max-w-2xl mx-auto mb-10 animate-fade-in-up animation-delay-500">
              <SearchBar placeholder="Search for topics..." />
            </div>
            
            <div className="flex flex-col sm:flex-row justify-center gap-4 animate-fade-in-up animation-delay-500">
              <Link
                to="/topic/arrow-functions"
                className="px-8 py-4 rounded-lg bg-blue-600 hover:bg-blue-700 text-white font-bold text-lg transition-transform transform hover:scale-105 shadow-xl hover:shadow-2xl"
              >
                Start Learning Now
              </Link>
              <a
                href="https://developer.mozilla.org/en-US/docs/Web/JavaScript"
                target="_blank"
                rel="noreferrer"
                className="px-8 py-4 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white font-bold text-lg transition-transform transform hover:scale-105 shadow-lg"
              >
                MDN References
              </a>
            </div>
        </div>
      </div>

      {/* Popular Topics Section */}
      <div className="py-20 bg-white dark:bg-gray-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
                <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl">
                    Popular Topics
                </h2>
                <p className="mt-4 text-xl text-gray-500 dark:text-gray-400">
                    Get started with these essential concepts.
                </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {popularTopics.map((topic, idx) => (
                    <Link 
                        key={idx} 
                        to={`/topic/${topic.id}`}
                        className="group relative bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg border border-gray-100 dark:border-gray-700 hover:border-blue-500 dark:hover:border-blue-500 transition-all duration-300 hover:-translate-y-1"
                    >
                        <div className="absolute top-0 right-0 -mt-4 -mr-4 w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full opacity-10 group-hover:scale-150 transition-transform duration-500"></div>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3 group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
                            {topic.title}
                        </h3>
                        <p className="text-gray-600 dark:text-gray-400 mb-6 relative z-10">
                            {topic.description}
                        </p>
                        <span className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold group-hover:translate-x-2 transition-transform">
                            Learn more <svg className="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" /></svg>
                        </span>
                    </Link>
                ))}
            </div>
        </div>
      </div>

      {/* Why MasterJs Section */}
      <div className="py-20 relative overflow-hidden">
           <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
               <div className="lg:grid lg:grid-cols-2 lg:gap-16 items-center">
                   <div className="mb-12 lg:mb-0">
                       <h2 className="text-3xl font-extrabold text-gray-900 dark:text-white sm:text-4xl mb-6">
                           Why learn with MasterJs?
                       </h2>
                       <div className="space-y-6">
                           {[
                               { title: 'Interactive Practice', desc: 'Write and execute code directly in your browser with our built-in editor.', icon: 'M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4' },
                               { title: 'Modern Curriculum', desc: 'Up-to-date content covering the latest ES6+ features and best practices.', icon: 'M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253' },
                               { title: 'Progress Tracking', desc: 'Monitor your learning journey and track completed topics.', icon: 'M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 002 2h2a2 2 0 002-2z' }
                           ].map((item, index) => (
                               <div key={index} className="flex">
                                   <div className="flex-shrink-0">
                                       <div className="flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                           <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                               <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={item.icon} />
                                           </svg>
                                       </div>
                                   </div>
                                   <div className="ml-4">
                                       <h3 className="text-lg leading-6 font-medium text-gray-900 dark:text-white">{item.title}</h3>
                                       <p className="mt-2 text-base text-gray-500 dark:text-gray-400">
                                           {item.desc}
                                       </p>
                                   </div>
                               </div>
                           ))}
                       </div>
                   </div>
                   <div className="relative">
                       <div className="absolute inset-0 bg-gradient-to-r from-blue-500 to-indigo-600 transform skew-y-6 sm:skew-y-0 sm:-rotate-6 sm:rounded-3xl opacity-20"></div>
                       <div className="relative bg-white dark:bg-gray-800 rounded-2xl shadow-xl border border-gray-200 dark:border-gray-700 p-8">
                           <pre className="font-mono text-sm text-gray-800 dark:text-gray-200 overflow-x-auto">
{`const learnJS = async () => {
  try {
    const skills = await MasterJs.start();
    
    // Level up your career
    return skills.map(skill => 
      skill.master()
    );
    
  } catch (confusion) {
    MasterJs.clarify(confusion);
  }
};`}
                           </pre>
                       </div>
                   </div>
               </div>
           </div>
      </div>

      {/* Testimonials Section */}
      <Testimonials />

      {/* FAQ Section */}
      <FAQ />

      {/* CTA Section */}
      <div className="bg-blue-600 dark:bg-indigo-900">
          <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
              <h2 className="text-3xl font-extrabold text-white sm:text-4xl">
                  <span className="block">Ready to dive in?</span>
                  <span className="block text-blue-200">Start your journey today.</span>
              </h2>
              <p className="mt-4 text-lg leading-6 text-blue-100">
                  Join thousands of developers mastering modern JavaScript concepts.
              </p>
              <Link
                  to="/register"
                  className="mt-8 w-full inline-flex items-center justify-center px-5 py-3 border border-transparent text-base font-medium rounded-md text-blue-600 bg-white hover:bg-blue-50 sm:w-auto"
              >
                  Sign up for free
              </Link>
          </div>
      </div>

    </div>
  );
};

export default Home;