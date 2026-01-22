import React, { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext';
import { useAuth } from '../context/AuthContext';
import { curriculum } from '../data/curriculum';

const Navbar = () => {
    const location = useLocation();
    const navigate = useNavigate();
    const [isOpen, setIsOpen] = useState(false); // Mobile menu
    const [openCategory, setOpenCategory] = useState(null); // Mobile category accordion
    const [isDropdownOpen, setIsDropdownOpen] = useState(false); // Desktop dropdown
    const { isDark, toggleTheme } = useTheme();
    const { user, logout } = useAuth();
    
    // Flatten curriculum for easier access if needed, or iterate directly
   
    const handleLogout = () => {
      logout();
      setIsOpen(false);
      navigate('/');
    };

    const handleMobileLinkClick = () => {
        setIsOpen(false);
        setOpenCategory(null);
    }

    return (
        <nav className="sticky top-0 z-50 bg-white/80 dark:bg-gray-900/90 backdrop-blur-md border-b border-gray-200 dark:border-gray-700 transition-colors duration-300">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between h-16">
                    <div className="flex items-center">
                        <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-indigo-600 dark:from-blue-400 dark:to-indigo-400">
                            MasterJs
                        </Link>
                    </div>

                    {/* Desktop Menu */}
                    <div className="hidden lg:flex items-center space-x-1">
                        <Link to="/" className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800">
                            Home
                        </Link>

                        {/* Dropdown for Curriculum */}
                        <div 
                            className="relative group"
                            onMouseEnter={() => setIsDropdownOpen(true)}
                            onMouseLeave={() => setIsDropdownOpen(false)}
                        >
                             <button 
                                className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 flex items-center"
                                onClick={() => setIsDropdownOpen(!isDropdownOpen)}
                             >
                                Learn JavaScript
                                <svg className="w-4 h-4 ml-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                             </button>

                             {/* Mega Menu / Dropdown */}
                             <div 
                                className={`absolute left-0 top-full pt-2 w-72 transition-all duration-200 origin-top-left ${isDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'}`}
                             >
                                <div className="bg-white dark:bg-gray-800 rounded-lg shadow-xl ring-1 ring-black ring-opacity-5 overflow-hidden">
                                    <div className="py-2">
                                    {curriculum.map((category) => (
                                        <div key={category.id} className="relative group/nested px-4 py-2 hover:bg-gray-50 dark:hover:bg-gray-700">
                                            <div className="text-sm font-semibold text-gray-900 dark:text-gray-100 mb-1 border-b border-gray-100 dark:border-gray-700 pb-1">
                                                {category.title}
                                            </div>
                                            <div className="pl-2 space-y-1">
                                                {category.topics.map(topic => (
                                                     <Link 
                                                        key={topic.id}
                                                        to={`/topic/${topic.id}`}
                                                        className="block text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                                        onClick={() => setIsDropdownOpen(false)}
                                                     >
                                                        {topic.title}
                                                     </Link>
                                                ))}
                                            </div>
                                        </div>
                                    ))}
                                </div>
                                </div>
                             </div>
                        </div>

                        <Link to="/practice" className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800">
                            Practice Area
                        </Link>
                        
                         {/* Auth Buttons */}
                        {user ? (
                           <div className="flex items-center space-x-2 ml-4 border-l pl-4 border-gray-300 dark:border-gray-600">
                                <Link to="/profile" className="flex items-center space-x-2 text-gray-700 dark:text-gray-300 hover:text-blue-600">
                                     <img src={user.avatar} alt="avatar" className="w-8 h-8 rounded-full border border-gray-300 dark:border-gray-600"/>
                                     <span className="text-sm font-medium">{user.name}</span>
                                </Link>
                                <button onClick={handleLogout} className="text-sm text-red-500 hover:text-red-700 px-3 py-2">
                                  Logout
                                </button>
                           </div>
                        ) : (
                          <div className="flex items-center space-x-2 ml-4 border-l pl-4 border-gray-300 dark:border-gray-600">
                            <Link to="/login" className="px-4 py-2 rounded-md text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Login</Link>
                            <Link to="/register" className="px-4 py-2 rounded-md text-sm font-medium bg-blue-600 text-white hover:bg-blue-700">Register</Link>
                          </div>
                        )}

                        <button
                            onClick={toggleTheme}
                             className="ml-4 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                        >
                            {isDark ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                    </div>

                    {/* Mobile menu button */}
                    <div className="flex items-center lg:hidden">
                         <button
                            onClick={toggleTheme}
                             className="mr-2 p-2 rounded-full hover:bg-gray-100 dark:hover:bg-gray-800 text-gray-600 dark:text-gray-400 transition-colors"
                        >
                            {isDark ? (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
                                </svg>
                            ) : (
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z" />
                                </svg>
                            )}
                        </button>
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-gray-100 dark:hover:bg-gray-800 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
                        >
                            <svg
                                className="h-6 w-6"
                                xmlns="http://www.w3.org/2000/svg"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu */}
            {isOpen && (
                <div className="lg:hidden animate-fade-in-up max-h-[80vh] overflow-y-auto">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white dark:bg-gray-900 border-b border-gray-200 dark:border-gray-700 shadow-xl">
                        <Link to="/" onClick={handleMobileLinkClick} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Home</Link>
                        
                        <div className="border-t border-gray-100 dark:border-gray-800 my-2 pt-2">
                             <div className="px-3 text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider mb-2">Curriculum</div>
                             {curriculum.map((category) => (
                                <div key={category.id} className="mb-1">
                                    <button 
                                        onClick={() => setOpenCategory(openCategory === category.id ? null : category.id)}
                                        className="w-full flex justify-between items-center px-3 py-2 text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800 rounded-md"
                                    >
                                        <span>{category.title}</span>
                                        <svg className={`w-4 h-4 transition-transform ${openCategory === category.id ? 'rotate-180' : ''}`} fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                                    </button>
                                    
                                    {/* Nested Mobile Links */}
                                    {openCategory === category.id && (
                                        <div className="pl-4 space-y-1 mt-1 bg-gray-50 dark:bg-gray-800/50 rounded-md py-1">
                                            {category.topics.map(topic => (
                                                <Link 
                                                    key={topic.id}
                                                    to={`/topic/${topic.id}`}
                                                    onClick={handleMobileLinkClick}
                                                    className="block px-3 py-2 text-sm text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400"
                                                >
                                                    {topic.title}
                                                </Link>
                                            ))}
                                        </div>
                                    )}
                                </div>
                             ))}
                        </div>

                         <Link to="/practice" onClick={handleMobileLinkClick} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Practice Area</Link>

                         {/* Mobile Auth Links */}
                         <div className="pt-4 border-t border-gray-200 dark:border-gray-700 mt-2">
                             {user ? (
                                 <>
                                     <div className="flex items-center px-4 py-2">
                                         <div className="flex-shrink-0">
                                             <img className="h-10 w-10 rounded-full border border-gray-300 dark:border-gray-600" src={user.avatar} alt="" />
                                         </div>
                                         <div className="ml-3">
                                             <div className="text-base font-medium leading-none text-gray-800 dark:text-white">{user.name}</div>
                                             <div className="text-sm font-medium leading-none text-gray-500 dark:text-gray-400 mt-1">{user.email}</div>
                                         </div>
                                     </div>
                                      <Link 
                                        to="/profile" 
                                        onClick={handleMobileLinkClick}
                                        className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800"
                                      >
                                          My Profile
                                      </Link>
                                     <button 
                                        onClick={handleLogout}
                                        className="block w-full text-left px-3 py-2 rounded-md text-base font-medium text-red-600 hover:bg-gray-100 dark:hover:bg-gray-800"
                                     >
                                         Logout
                                     </button>
                                 </>
                             ) : (
                                 <div className="space-y-1">
                                    <Link to="/login" onClick={handleMobileLinkClick} className="block px-3 py-2 rounded-md text-base font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-800">Login</Link>
                                    <Link to="/register" onClick={handleMobileLinkClick} className="block px-3 py-2 rounded-md text-base font-medium text-blue-600 font-bold">Register</Link>
                                 </div>
                             )}
                         </div>
                    </div>
                </div>
            )}
        </nav>
    );
};


export default Navbar;