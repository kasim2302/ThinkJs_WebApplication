import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { curriculum } from '../data/curriculum';
import { AchievementGrid } from '../components/AchievementBadge';

const Profile = () => {
    const { user, updateProfile } = useAuth();
    const [isEditing, setIsEditing] = useState(false);
    const [formData, setFormData] = useState({
        zq1name: user?.name || '',
        avatar: user?.avatar || ''
    });
    const [message, setMessage] = useState('');

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        const success = updateProfile(formData);
        if (success) {
            setMessage('Profile updated successfully!');
            setIsEditing(false);
            setTimeout(() => setMessage(''), 3000);
        } else {
            setMessage('Failed to update profile.');
        }
    };

    // Calculate Progress
    const calculateProgress = (category) => {
        // In a real app, 'user.completedTopics' would be a list of IDs.
        // For this demo, we'll check 'user.completedChallenges' which we added to AuthContext
        const completed = user?.completedChallenges || [];
        
        // Count how many topics in this category have at least one completed challenge
        // OR simply if the topic ID is in the completed list. 
        // Let's assume user.completedChallenges contains topicIDs for simplicity of this demo.
        
        const totalTopics = category.topics.length;
        if (totalTopics === 0) return 0;

        const completedCount = category.topics.filter(t => completed.includes(t.id)).length;
        
        return Math.round((completedCount / totalTopics) * 100);
    };

    // Calculate unlocked achievements
    const getUnlockedAchievements = () => {
        const unlocked = [];
        const completed = user?.completedChallenges || [];
        const completedCount = completed.length;

        if (completedCount >= 1) unlocked.push('first-topic');
        if (completedCount >= 5) unlocked.push('five-topics');
        if (completedCount >= 10) unlocked.push('ten-topics');
        
        // Check if all basics completed
        const basicsCategory = curriculum.find(c => c.id === 'basics');
        if (basicsCategory) {
            const basicsCompleted = basicsCategory.topics.filter(t => completed.includes(t.id)).length;
            if (basicsCompleted === basicsCategory.topics.length) {
                unlocked.push('all-basics');
            }
        }

        return unlocked;
    };

    if (!user) return <div className="pt-20 text-center">Please login to view profile.</div>;

    return (
        <div className="min-h-screen pt-20 px-4 sm:px-6 lg:px-8 bg-gray-50 dark:bg-gray-900 transition-colors duration-300">
            <div className="max-w-4xl mx-auto mb-10">
                
                {/* Profile Header */}
                <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl overflow-hidden mb-8">
                    <div className="h-32 bg-gradient-to-r from-blue-600 to-indigo-600"></div>
                    <div className="px-8 pb-8">
                        <div className="relative flex flex-col md:flex-row justify-between items-center md:items-end -mt-12 mb-6 text-center md:text-left">
                            <div className="flex flex-col md:flex-row items-center md:items-end">
                                <img 
                                    src={user.avatar} 
                                    alt="Profile" 
                                    className="w-24 h-24 rounded-full border-4 border-white dark:border-gray-800 shadow-lg object-cover bg-white mb-4 md:mb-0"
                                />
                                <div className="ml-0 md:ml-4 mb-4 md:mb-1">
                                    <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                                    <p className="text-sm text-gray-500 dark:text-gray-400">{user.email}</p>
                                </div>
                            </div>
                            <button 
                                onClick={() => setIsEditing(!isEditing)}
                                className="w-full md:w-auto px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-md text-sm font-medium hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors"
                            >
                                {isEditing ? 'Cancel' : 'Edit Profile'}
                            </button>
                        </div>

                        {message && (
                            <div className={`mb-4 p-3 rounded-md text-sm ${message.includes('success') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
                                {message}
                            </div>
                        )}

                        {isEditing ? (
                            <form onSubmit={handleSubmit} className="space-y-4 max-w-md animate-fade-in-up">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Name</label>
                                    <input
                                        type="text"
                                        name="name"
                                        value={formData.name}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Avatar URL</label>
                                    <input
                                        type="text"
                                        name="avatar"
                                        value={formData.avatar}
                                        onChange={handleChange}
                                        className="w-full px-3 py-2 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500 dark:bg-gray-700 dark:text-white"
                                    />
                                </div>
                                <button type="submit" className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700 transition-colors">
                                    Save Changes
                                </button>
                            </form>
                        ) : (
                             <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
                                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
                                    <span className="block text-2xl font-bold text-gray-900 dark:text-white">{user.completedChallenges?.length || 0}</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Topics Completed</span>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
                                    <span className="block text-2xl font-bold text-gray-900 dark:text-white">Active</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Status</span>
                                </div>
                                <div className="bg-gray-50 dark:bg-gray-700/50 p-4 rounded-lg text-center">
                                    <span className="block text-2xl font-bold text-gray-900 dark:text-white">Student</span>
                                    <span className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider">Rank</span>
                                </div>
                             </div>
                        )}
                    </div>
                </div>

                {/* Progress Section */}
                <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Learning Progress</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {curriculum.map(category => {
                        const percent = calculateProgress(category);
                        return (
                            <div key={category.id} className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-6 border border-gray-100 dark:border-gray-700">
                                <div className="flex justify-between items-center mb-4">
                                    <h3 className="text-lg font-bold text-gray-900 dark:text-white">{category.title}</h3>
                                    <span className="text-sm font-semibold text-blue-600 dark:text-blue-400">{percent}%</span>
                                </div>
                                <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
                                    <div 
                                        className="bg-blue-600 h-2.5 rounded-full transition-all duration-1000 ease-out" 
                                        style={{ width: `${percent}%` }}
                                    ></div>
                                </div>
                                <div className="mt-4 text-xs text-gray-500 dark:text-gray-400">
                                    {category.topics.length} Topics
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Achievements Section */}
                <div className="mt-12">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Achievements</h2>
                    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-md p-8 border border-gray-100 dark:border-gray-700">
                        <AchievementGrid unlockedAchievements={getUnlockedAchievements()} />
                        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
                            Complete more topics to unlock new achievements!
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Profile;
