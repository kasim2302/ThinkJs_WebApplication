import React from 'react';

const AchievementBadge = ({ achievement, unlocked = false }) => {
  const badges = {
    'first-topic': {
      title: 'First Steps',
      description: 'Complete your first topic',
      icon: '🎯',
      color: 'from-green-400 to-emerald-500',
    },
    'five-topics': {
      title: 'Knowledge Seeker',
      description: 'Complete 5 topics',
      icon: '📚',
      color: 'from-blue-400 to-cyan-500',
    },
    'ten-topics': {
      title: 'JavaScript Enthusiast',
      description: 'Complete 10 topics',
      icon: '🚀',
      color: 'from-purple-400 to-pink-500',
    },
    'all-basics': {
      title: 'Basics Master',
      description: 'Complete all basic topics',
      icon: '⭐',
      color: 'from-yellow-400 to-orange-500',
    },
    'problem-solver': {
      title: 'Problem Solver',
      description: 'Solve 10 coding challenges',
      icon: '🧩',
      color: 'from-indigo-400 to-blue-500',
    },
    'streak-7': {
      title: 'Week Warrior',
      description: '7-day learning streak',
      icon: '🔥',
      color: 'from-red-400 to-orange-500',
    },
  };

  const badge = badges[achievement] || badges['first-topic'];

  return (
    <div
      className={`relative group ${
        !unlocked ? 'opacity-50 grayscale' : ''
      } transition-all duration-300`}
    >
      <div
        className={`w-28 h-28 rounded-full bg-gradient-to-br ${badge.color} flex items-center justify-center text-4xl shadow-lg transform group-hover:scale-110 transition-transform duration-300`}
      >
        {unlocked ? (
          badge.icon
        ) : (
          <div className="text-gray-400 dark:text-gray-600 text-3xl">🔒</div>
        )}
      </div>
      
      {/* Badge Info Tooltip */}
      <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-4 py-2 bg-gray-900 dark:bg-gray-700 text-white text-sm rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-10">
        <div className="font-bold">{badge.title}</div>
        <div className="text-xs text-gray-300">{badge.description}</div>
        <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-2 h-2 bg-gray-900 dark:bg-gray-700 rotate-45"></div>
      </div>
    </div>
  );
};

export const AchievementGrid = ({ unlockedAchievements = [] }) => {
  const allAchievements = ['first-topic', 'five-topics', 'ten-topics', 'all-basics', 'problem-solver', 'streak-7'];

  return (
    <div className="grid grid-cols-3 md:grid-cols-6 gap-6 justify-items-center">
      {allAchievements.map((achievement) => (
        <AchievementBadge
          key={achievement}
          achievement={achievement}
          unlocked={unlockedAchievements.includes(achievement)}
        />
      ))}
    </div>
  );
};

export default AchievementBadge;
