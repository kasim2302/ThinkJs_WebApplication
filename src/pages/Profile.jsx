import React, { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Link, useNavigate } from 'react-router-dom';
import { challenges } from '../data/challenges';

const Profile = () => {
    const { user, logout, updateProfile } = useAuth();
    const navigate = useNavigate();
    const [solvedCount, setSolvedCount] = useState(0);
    const [totalChallenges, setTotalChallenges] = useState(0);
    
    // Edit State
    const [isEditing, setIsEditing] = useState(false);
    const [editName, setEditName] = useState('');
    const [editAvatar, setEditAvatar] = useState('');
    const [editPassword, setEditPassword] = useState('');
    const [editConfirmPassword, setEditConfirmPassword] = useState('');
    const [editMessage, setEditMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        if (!user) {
            navigate('/login');
            return;
        }
        
        // Calculate stats
        const solved = JSON.parse(localStorage.getItem('solvedChallenges') || '[]');
        setSolvedCount(solved.length);
        setTotalChallenges(challenges.length);
        
        // Init edit form
        setEditName(user.name);
        setEditAvatar(user.avatar);
    }, [user, navigate]);

    const handleSave = (e) => {
        e.preventDefault();
        setEditMessage({ type: '', text: '' });
        
        if (!editName.trim()) {
            setEditMessage({ type: 'error', text: 'Name cannot be empty' });
            return;
        }
        
        if (editPassword && editPassword !== editConfirmPassword) {
            setEditMessage({ type: 'error', text: 'Passwords do not match' });
            return;
        }
        
        const success = updateProfile({
            name: editName,
            avatar: editAvatar,
            password: editPassword || undefined // Only send if changed
        });
        
        if (success) {
            setEditMessage({ type: 'success', text: 'Profile updated successfully!' });
            setIsEditing(false);
            setEditPassword('');
            setEditConfirmPassword('');
        } else {
            setEditMessage({ type: 'error', text: 'Failed to update profile.' });
        }
    };

    if (!user) return null;

    const percentage = Math.round((solvedCount / totalChallenges) * 100) || 0;

    return (
        <div className="min-h-screen bg-gray-100 dark:bg-gray-900 py-12 px-4 sm:px-6 lg:px-8 transition-colors duration-300">
            <div className="max-w-4xl mx-auto">
                {/* Profile Header */}
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg overflow-hidden animate-fade-in-up mb-8">
                    <div className="bg-gradient-to-r from-blue-500 to-indigo-600 h-32"></div>
                    <div className="px-6 pb-6">
                        <div className="flex flex-col sm:flex-row items-center sm:items-end -mt-12 sm:-mt-16 mb-6">
                            <img 
                                src={user.avatar} 
                                alt={user.name} 
                                className="w-24 h-24 sm:w-32 sm:h-32 rounded-full border-4 border-white dark:border-gray-800 shadow-md"
                            />
                            <div className="mt-4 sm:mt-0 sm:ml-6 text-center sm:text-left flex-1">
                                <h1 className="text-3xl font-bold text-gray-900 dark:text-white">{user.name}</h1>
                                <p className="text-gray-600 dark:text-gray-300">{user.email}</p>
                            </div>
                            <div className="mt-4 sm:mt-0 flex gap-3">
                                <button 
                                    onClick={() => setIsEditing(!isEditing)}
                                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-4 rounded shadow transition-colors"
                                >
                                    {isEditing ? 'Cancel Edit' : 'Edit Profile'}
                                </button>
                                <button 
                                    onClick={() => { logout(); navigate('/'); }}
                                    className="bg-red-500 hover:bg-red-600 text-white font-bold py-2 px-4 rounded shadow transition-colors"
                                >
                                    Log Out
                                </button>
                            </div>
                        </div>
                        
                        {/* Edit Form */}
                        {isEditing && (
                            <div className="mt-6 border-t border-gray-200 dark:border-gray-700 pt-6 animate-fade-in-up">
                                <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-4">Edit Details</h3>
                                {editMessage.text && (
                                    <div className={`mb-4 px-4 py-2 rounded ${editMessage.type === 'error' ? 'bg-red-100 text-red-700' : 'bg-green-100 text-green-700'}`}>
                                        {editMessage.text}
                                    </div>
                                )}
                                <form onSubmit={handleSave} className="space-y-4 max-w-md">
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Display Name</label>
                                        <input 
                                            type="text" 
                                            value={editName}
                                            onChange={(e) => setEditName(e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white px-3 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Avatar URL (Optional)</label>
                                        <input 
                                            type="text" 
                                            value={editAvatar}
                                            onChange={(e) => setEditAvatar(e.target.value)}
                                            placeholder="https://example.com/image.png"
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white px-3 py-2"
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">New Password (leave blank to keep current)</label>
                                        <input 
                                            type="password" 
                                            value={editPassword}
                                            onChange={(e) => setEditPassword(e.target.value)}
                                            className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white px-3 py-2"
                                        />
                                    </div>
                                    {editPassword && (
                                        <div>
                                            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300">Confirm New Password</label>
                                            <input 
                                                type="password" 
                                                value={editConfirmPassword}
                                                onChange={(e) => setEditConfirmPassword(e.target.value)}
                                                className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 dark:bg-gray-700 dark:border-gray-600 dark:text-white px-3 py-2"
                                            />
                                        </div>
                                    )}
                                    <div className="flex gap-3">
                                        <button type="submit" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded shadow transition-colors">
                                            Save Changes
                                        </button>
                                    </div>
                                </form>
                            </div>
                        )}
                    </div>
                </div>

                {/* Stats Grid */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 animate-fade-in-up" style={{ animationDelay: '0.1s' }}>
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-blue-500">
                        <div className="text-gray-500 dark:text-gray-400 text-sm uppercase font-semibold">Problems Solved</div>
                        <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">{solvedCount}</div>
                        <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">out of {totalChallenges} challenges</div>
                    </div>
                    
                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-green-500">
                         <div className="text-gray-500 dark:text-gray-400 text-sm uppercase font-semibold">Completion Rate</div>
                         <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">{percentage}%</div>
                         <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2 mt-3">
                             <div className="bg-green-500 h-2 rounded-full" style={{ width: `${percentage}%` }}></div>
                         </div>
                    </div>

                    <div className="bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md border-l-4 border-purple-500">
                        <div className="text-gray-500 dark:text-gray-400 text-sm uppercase font-semibold">Current Rank</div>
                        <div className="text-4xl font-bold text-gray-900 dark:text-white mt-2">
                            {percentage >= 90 ? 'Master' : percentage >= 50 ? 'Apprentice' : 'Novice'}
                        </div>
                         <div className="text-sm text-gray-600 dark:text-gray-400 mt-1">Keep coding to level up!</div>
                    </div>
                </div>

                {/* Call to Action */}
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-8 text-white flex flex-col md:flex-row items-center justify-between animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
                    <div>
                        <h2 className="text-2xl font-bold mb-2">Ready for more practice?</h2>
                        <p className="opacity-90">Continue solving challenges to increase your rank.</p>
                    </div>
                    <Link 
                        to="/practice" 
                        className="mt-4 md:mt-0 bg-white text-indigo-600 font-bold py-3 px-8 rounded-full shadow hover:bg-gray-100 transition-colors"
                    >
                        Go to Practice Mode
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default Profile;
