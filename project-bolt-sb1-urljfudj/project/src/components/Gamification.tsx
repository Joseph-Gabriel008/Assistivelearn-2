import React, { useState, useEffect } from 'react';
import { Trophy, Star, Target, Zap, Award, TrendingUp } from 'lucide-react';
import { SpeakableText } from './SpeakableText';
import { speechService } from '../services/speechService';
import { translate } from '../services/translationService';

interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: string;
  points: number;
  unlocked: boolean;
  unlockedAt?: string;
}

interface GamificationProps {
  language: string;
}

export const Gamification: React.FC<GamificationProps> = ({ language }) => {
  const [userLevel, setUserLevel] = useState(5);
  const [totalPoints, setTotalPoints] = useState(1250);
  const [streak, setStreak] = useState(7);
  const [dailyGoal, setDailyGoal] = useState({ current: 3, target: 5 });

  const [achievements] = useState<Achievement[]>([
    {
      id: '1',
      title: 'First Steps',
      description: 'Complete your first study task',
      icon: '🚀',
      points: 50,
      unlocked: true,
      unlockedAt: '2024-12-15'
    },
    {
      id: '2',
      title: 'Week Warrior',
      description: 'Maintain a 7-day study streak',
      icon: '🔥',
      points: 150,
      unlocked: true,
      unlockedAt: '2024-12-18'
    },
    {
      id: '3',
      title: 'Knowledge Master',
      description: 'Reach level 5',
      icon: '🎓',
      points: 200,
      unlocked: true,
      unlockedAt: '2024-12-19'
    },
    {
      id: '4',
      title: 'Note Ninja',
      description: 'Create 50 highlighted notes',
      icon: '📝',
      points: 100,
      unlocked: false
    },
    {
      id: '5',
      title: 'AI Assistant',
      description: 'Process 20 texts with AI',
      icon: '🤖',
      points: 120,
      unlocked: false
    }
  ]);

  useEffect(() => {
    // Register voice commands specific to Gamification
    speechService.registerVoiceCommand({
      command: 'show my stats',
      action: () => {
        const stats = `Level ${userLevel}, ${totalPoints} points, ${streak} day streak`;
        speechService.speak(stats, language);
      },
      description: 'Read current stats aloud'
    });

    speechService.registerVoiceCommand({
      command: 'show achievements',
      action: () => {
        const unlockedCount = achievements.filter(a => a.unlocked).length;
        speechService.speak(`You have unlocked ${unlockedCount} out of ${achievements.length} achievements`, language);
      },
      description: 'Read achievement summary'
    });
  }, [userLevel, totalPoints, streak, achievements, language]);

  const getNextLevelPoints = () => {
    return (userLevel + 1) * 250;
  };

  const getProgressToNextLevel = () => {
    const currentLevelPoints = userLevel * 250;
    const nextLevelPoints = getNextLevelPoints();
    const progress = ((totalPoints - currentLevelPoints) / (nextLevelPoints - currentLevelPoints)) * 100;
    return Math.max(0, Math.min(100, progress));
  };

  const getDailyGoalProgress = () => {
    return (dailyGoal.current / dailyGoal.target) * 100;
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Trophy className="w-8 h-8 text-yellow-600" />
        <SpeakableText text="Gamification Dashboard" language={language}>
          <h2 className="text-3xl font-bold text-gray-900">
            {translate('gamification', language)}
          </h2>
        </SpeakableText>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <SpeakableText 
          text={`Level ${userLevel}`} 
          language={language}
          className="bg-gradient-to-r from-purple-500 to-purple-600 text-white rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <Star className="w-8 h-8" />
            <div>
              <p className="text-2xl font-bold">{userLevel}</p>
              <p className="text-purple-100">Level</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`${totalPoints} total points`} 
          language={language}
          className="bg-gradient-to-r from-blue-500 to-blue-600 text-white rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <Zap className="w-8 h-8" />
            <div>
              <p className="text-2xl font-bold">{totalPoints.toLocaleString()}</p>
              <p className="text-blue-100">Total Points</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`${streak} day streak`} 
          language={language}
          className="bg-gradient-to-r from-orange-500 to-orange-600 text-white rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <Target className="w-8 h-8" />
            <div>
              <p className="text-2xl font-bold">{streak}</p>
              <p className="text-orange-100">Day Streak</p>
            </div>
          </div>
        </SpeakableText>

        <SpeakableText 
          text={`${achievements.filter(a => a.unlocked).length} achievements unlocked`} 
          language={language}
          className="bg-gradient-to-r from-green-500 to-green-600 text-white rounded-lg p-6"
        >
          <div className="flex items-center gap-3">
            <Award className="w-8 h-8" />
            <div>
              <p className="text-2xl font-bold">{achievements.filter(a => a.unlocked).length}</p>
              <p className="text-green-100">Achievements</p>
            </div>
          </div>
        </SpeakableText>
      </div>

      {/* Progress Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Level Progress */}
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <SpeakableText text="Level Progress" language={language}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <TrendingUp className="w-5 h-5 text-blue-600" />
              Level Progress
            </h3>
          </SpeakableText>

          <div className="space-y-4">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Level {userLevel}</span>
              <span className="text-sm text-gray-600">Level {userLevel + 1}</span>
            </div>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${getProgressToNextLevel()}%` }}
              />
            </div>
            
            <SpeakableText 
              text={`${Math.round(getProgressToNextLevel())}% progress to next level. ${getNextLevelPoints() - totalPoints} points needed.`}
              language={language}
              showIcon={false}
            >
              <div className="flex justify-between items-center text-sm">
                <span className="text-gray-600">{totalPoints} points</span>
                <span className="text-gray-600">{getNextLevelPoints() - totalPoints} to go</span>
              </div>
            </SpeakableText>
          </div>
        </div>

        {/* Daily Goal */}
        <div className="bg-white rounded-lg shadow-sm p-6 border">
          <SpeakableText text="Daily Goal" language={language}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
              <Target className="w-5 h-5 text-green-600" />
              Daily Goal
            </h3>
          </SpeakableText>

          <div className="space-y-4">
            <SpeakableText 
              text={`${dailyGoal.current} out of ${dailyGoal.target} tasks completed today`}
              language={language}
              showIcon={false}
            >
              <div className="flex justify-between items-center">
                <span className="text-2xl font-bold text-gray-900">
                  {dailyGoal.current}/{dailyGoal.target}
                </span>
                <span className="text-sm text-gray-600">Tasks Today</span>
              </div>
            </SpeakableText>
            
            <div className="w-full bg-gray-200 rounded-full h-3">
              <div 
                className="bg-gradient-to-r from-green-500 to-green-600 h-3 rounded-full transition-all duration-500"
                style={{ width: `${getDailyGoalProgress()}%` }}
              />
            </div>
            
            <p className="text-sm text-gray-600">
              {dailyGoal.current >= dailyGoal.target ? '🎉 Daily goal achieved!' : `${dailyGoal.target - dailyGoal.current} more to reach today's goal`}
            </p>
          </div>
        </div>
      </div>

      {/* Achievements */}
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <SpeakableText text="Achievements" language={language}>
          <h3 className="text-lg font-semibold text-gray-900 mb-6 flex items-center gap-2">
            <Award className="w-5 h-5 text-yellow-600" />
            Achievements
          </h3>
        </SpeakableText>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {achievements.map((achievement) => (
            <SpeakableText
              key={achievement.id}
              text={`${achievement.title}. ${achievement.description}. ${achievement.points} points. ${achievement.unlocked ? 'Unlocked' : 'Locked'}`}
              language={language}
              className={`p-4 rounded-lg border-2 transition-all ${
                achievement.unlocked
                  ? 'border-yellow-400 bg-yellow-50'
                  : 'border-gray-200 bg-gray-50'
              }`}
            >
              <div className="text-center">
                <div className={`text-4xl mb-2 ${achievement.unlocked ? '' : 'grayscale opacity-50'}`}>
                  {achievement.icon}
                </div>
                <h4 className={`font-semibold mb-1 ${
                  achievement.unlocked ? 'text-yellow-900' : 'text-gray-500'
                }`}>
                  {achievement.title}
                </h4>
                <p className={`text-sm mb-2 ${
                  achievement.unlocked ? 'text-yellow-700' : 'text-gray-400'
                }`}>
                  {achievement.description}
                </p>
                <div className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${
                  achievement.unlocked
                    ? 'bg-yellow-200 text-yellow-800'
                    : 'bg-gray-200 text-gray-600'
                }`}>
                  <Zap className="w-3 h-3" />
                  {achievement.points} pts
                </div>
                {achievement.unlocked && achievement.unlockedAt && (
                  <p className="text-xs text-gray-500 mt-2">
                    Unlocked: {new Date(achievement.unlockedAt).toLocaleDateString()}
                  </p>
                )}
              </div>
            </SpeakableText>
          ))}
        </div>
      </div>

      {/* Leaderboard Preview */}
      <div className="bg-white rounded-lg shadow-sm p-6 border">
        <SpeakableText text="Weekly Leaderboard" language={language}>
          <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center gap-2">
            <Trophy className="w-5 h-5 text-yellow-600" />
            Weekly Leaderboard
          </h3>
        </SpeakableText>

        <div className="space-y-3">
          {[
            { rank: 1, name: 'You', points: 1250, avatar: '👨‍🎓' },
            { rank: 2, name: 'Sarah M.', points: 1180, avatar: '👩‍🎓' },
            { rank: 3, name: 'Alex K.', points: 1050, avatar: '👨‍💻' },
            { rank: 4, name: 'Maya L.', points: 980, avatar: '👩‍💼' }
          ].map((user) => (
            <SpeakableText
              key={user.rank}
              text={`Rank ${user.rank}, ${user.name}, ${user.points} points`}
              language={language}
              className={`flex items-center justify-between p-3 rounded-lg ${
                user.rank === 1 ? 'bg-yellow-50 border-yellow-200 border' : 'bg-gray-50'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className={`text-lg font-bold ${
                  user.rank === 1 ? 'text-yellow-600' : 'text-gray-500'
                }`}>
                  #{user.rank}
                </span>
                <span className="text-2xl">{user.avatar}</span>
                <span className="font-medium text-gray-900">{user.name}</span>
              </div>
              <span className="font-bold text-gray-700">{user.points.toLocaleString()}</span>
            </SpeakableText>
          ))}
        </div>
      </div>
    </div>
  );
};