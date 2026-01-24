import React, { useState, useMemo, useEffect } from 'react';
import CodeEditor from '../components/CodeEditor';
import { challenges } from '../data/challenges';
import { useAuth } from '../context/AuthContext';

const PracticePage = () => {
    const { user } = useAuth();
    const [status, setStatus] = useState('idle'); // idle, success, error
    const [message, setMessage] = useState('');
    const [selectedCategory, setSelectedCategory] = useState('All');
    const [currentResultsIndex, setCurrentResultsIndex] = useState(0);
    
    // Helper function to get user-specific storage key
    const getStorageKey = () => {
        if (!user?.email) return null;
        return `solvedChallenges_${user.email}`;
    };
    
    // Scoring System State
    const [solvedChallenges, setSolvedChallenges] = useState(() => {
        const storageKey = user?.email ? `solvedChallenges_${user.email}` : null;
        if (!storageKey) return [];
        const saved = localStorage.getItem(storageKey);
        return saved ? JSON.parse(saved) : [];
    });
    const [showResults, setShowResults] = useState(false);

    // Save progress to user-specific localStorage
    useEffect(() => {
        const storageKey = getStorageKey();
        if (storageKey) {
            localStorage.setItem(storageKey, JSON.stringify(solvedChallenges));
        }
    }, [solvedChallenges, user]);

    // Reset progress when user changes or logs out
    useEffect(() => {
        const storageKey = getStorageKey();
        if (storageKey) {
            const saved = localStorage.getItem(storageKey);
            setSolvedChallenges(saved ? JSON.parse(saved) : []);
        } else {
            // User logged out - clear progress
            setSolvedChallenges([]);
        }
    }, [user?.email]); // Only trigger when user email changes

    // Get unique categories
    const categories = useMemo(() => ['All', ...new Set(challenges.map(c => c.category))], []);

    // Filter challenges
    const filteredChallenges = useMemo(() => {
        if (selectedCategory === 'All') return challenges;
        return challenges.filter(c => c.category === selectedCategory);
    }, [selectedCategory]);

    const challenge = filteredChallenges[currentResultsIndex];

    // Calculate Completion Metrics
    const getCategoryProgress = (cat) => {
        const catChallenges = cat === 'All' ? challenges : challenges.filter(c => c.category === cat);
        const solvedCount = catChallenges.filter(c => solvedChallenges.includes(c.id)).length;
        return { solved: solvedCount, total: catChallenges.length };
    };

    const currentProgress = getCategoryProgress(selectedCategory);

    const handleCategoryChange = (cat) => {
        setSelectedCategory(cat);
        setCurrentResultsIndex(0);
        setStatus('idle');
        setMessage('');
        setShowResults(false);
    };

    const handleRun = (logs, error) => {
        if (error) {
            setStatus('error');
            setMessage('Your code has errors. Check the output panel.');
            return;
        }

        const userOutput = logs.join('\n').trim();
        const expected = challenge.expectedOutput.join('\n').trim();

        if (userOutput === expected) {
            setStatus('success');
            setMessage('Correct! Great job.');
            if (!solvedChallenges.includes(challenge.id)) {
                setSolvedChallenges(prev => [...prev, challenge.id]);
            }
        } else {
            setStatus('error');
            setMessage(`Expected output: "${expected}" but got "${userOutput || 'nothing'}"`);
        }
    };

    const nextChallenge = () => {
        if (currentResultsIndex < filteredChallenges.length - 1) {
            setCurrentResultsIndex(currentResultsIndex + 1);
            setStatus('idle');
            setMessage('');
        } else {
            // Finished topic
            setShowResults(true);
        }
    };

    // Result Card Content
    const getResultContent = () => {
        const percentage = Math.round((currentProgress.solved / currentProgress.total) * 100);
        let title, msg, color;
        
        if (percentage === 100) {
            title = "🏆 Mastery Achievement!";
            msg = "Perfect score! You've mastered this topic.";
            color = "text-yellow-500";
        } else if (percentage >= 80) {
            title = "🌟 Excellent Work!";
            msg = "You have a solid understanding. Keep it up!";
            color = "text-green-500";
        } else if (percentage >= 50) {
            title = "👍 Good Effort";
            msg = "You're getting there. Review the tricky ones again.";
            color = "text-blue-500";
        } else {
            title = "📚 Keep Practicing";
            msg = "Don't give up! Review the concepts and try again.";
            color = "text-gray-500";
        }

        return { title, msg, color, percentage };
    };

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-8 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-8">
                
                {/* Sidebar / Filter */}
                <div className="lg:w-1/4">
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md animate-fade-in-up sticky top-24">
                        <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Topics Progress</h3>
                        <div className="flex flex-col space-y-2">
                            {categories.map(cat => {
                                const prog = getCategoryProgress(cat);
                                const percent = Math.round((prog.solved / prog.total) * 100) || 0;
                                return (
                                    <button
                                        key={cat}
                                        onClick={() => handleCategoryChange(cat)}
                                        className={`text-left px-4 py-3 rounded-lg transition-all ${
                                            selectedCategory === cat 
                                            ? 'bg-blue-600 text-white shadow-md' 
                                            : 'bg-gray-50 dark:bg-gray-700 text-gray-600 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-600'
                                        }`}
                                    >
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="font-medium">{cat}</span>
                                            <span className="text-xs opacity-80">{prog.solved}/{prog.total}</span>
                                        </div>
                                        <div className="w-full bg-gray-200 dark:bg-gray-600 rounded-full h-1.5">
                                            <div 
                                                className={`h-1.5 rounded-full ${selectedCategory === cat ? 'bg-white opacity-80' : 'bg-green-500'}`} 
                                                style={{ width: `${percent}%` }}
                                            ></div>
                                        </div>
                                    </button>
                                );
                            })}
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="lg:w-3/4 flex flex-col md:flex-row gap-8">
                    {/* Challenge Description Panel */}
                    <div className="md:w-5/12 space-y-6">
                        <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md animate-fade-in-up">
                            
                            {showResults ? (
                                <div className="text-center py-8 animate-fade-in-up">
                                    <div className={`text-6xl mb-4 ${getResultContent().color}`}>
                                        {getResultContent().percentage === 100 ? '🏆' : '📊'}
                                    </div>
                                    <h2 className={`text-3xl font-bold mb-2 ${getResultContent().color}`}>
                                        {getResultContent().title}
                                    </h2>
                                    <p className="text-xl text-gray-700 dark:text-gray-300 mb-6">
                                        Score: {currentProgress.solved} / {currentProgress.total}
                                    </p>
                                    <p className="text-gray-600 dark:text-gray-400 mb-8">
                                        {getResultContent().msg}
                                    </p>
                                    <button 
                                        onClick={() => handleCategoryChange('All')}
                                        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition-transform transform hover:scale-105 shadow-lg"
                                    >
                                        Back to Topics
                                    </button>
                                </div>
                            ) : (
                                <>
                                    <div className="flex justify-between items-center mb-4">
                                        <span className="text-xs font-semibold text-blue-600 dark:text-blue-400 uppercase tracking-wider bg-blue-100 dark:bg-blue-900 px-2 py-1 rounded">
                                            {challenge.category}
                                        </span>
                                        <span className="text-xs text-gray-500 dark:text-gray-400">
                                            {currentResultsIndex + 1} of {filteredChallenges.length}
                                        </span>
                                    </div>
                                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-4">
                                        {challenge.title}
                                    </h2>
                                    <p className="text-gray-700 dark:text-gray-300 mb-6 leading-relaxed">
                                        {challenge.description}
                                    </p>
                                    
                                    {status === 'success' && (
                                        <div className="bg-green-100 dark:bg-green-900 border-l-4 border-green-500 text-green-700 dark:text-green-200 p-4 mb-4 rounded animate-pulse-soft">
                                            <p className="font-bold">Success!</p>
                                            <p>{message}</p>
                                            <button
                                                onClick={nextChallenge}
                                                className="mt-3 bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded transition-colors w-full shadow-lg transform hover:translate-y-px"
                                            >
                                                {currentResultsIndex < filteredChallenges.length - 1 ? 'Next Challenge →' : 'Finish Topic 🏁'}
                                            </button>
                                        </div>
                                    )}

                                    {status === 'error' && (
                                        <div className="bg-red-100 dark:bg-red-900 border-l-4 border-red-500 text-red-700 dark:text-red-200 p-4 rounded">
                                            <p className="font-bold">Incorrect</p>
                                            <p className="text-sm mt-1">{message}</p>
                                        </div>
                                    )}
                                    
                                    <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-4">
                                        <details className="text-sm text-gray-500 dark:text-gray-400 cursor-pointer group">
                                            <summary className="group-hover:text-blue-500 transition-colors font-medium">Need a hint?</summary>
                                            <p className="mt-2 italic pl-4 border-l-2 border-gray-300 dark:border-gray-600">
                                                {challenge.hint}
                                            </p>
                                        </details>
                                    </div>
                                </>
                            )}
                        </div>
                    </div>

                    {/* Editor Panel */}
                    {!showResults && (
                        <div className="md:w-7/12 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                            <CodeEditor 
                                key={challenge.id} 
                                initialCode={challenge.initialCode} 
                                onRun={handleRun} 
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PracticePage;
