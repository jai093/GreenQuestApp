import React from 'react';
import { useData } from '../contexts/DataContext';
import { LevelUpInfo, useAuth } from '../contexts/AuthContext';
import { BadgeIcon, EcoPointsIcon, ShareIcon } from '../constants';

interface LevelUpModalProps {
  levelUpInfo: LevelUpInfo;
  onClose: () => void;
}

const LevelUpModal: React.FC<LevelUpModalProps> = ({ levelUpInfo, onClose }) => {
  const { addPost } = useData();
  const { currentUser } = useAuth();

  const handleShare = () => {
    // Only students can share their level-up to the student feed.
    if (currentUser && currentUser.role === 'Student') {
        addPost({
            userId: currentUser.id,
            userName: currentUser.name,
            authorRole: 'Student',
            content: `I've just reached ${levelUpInfo.newLevel} and earned the ${levelUpInfo.badge.name} badge! 🌱 #GreenQuest #LevelUp`,
            mediaType: 'badge',
            mediaUrl: levelUpInfo.badge.name, // Using name as a placeholder for badge image
        });
    }
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md text-center p-8 transform transition-all animate-jump-in">
        <h2 className="text-sm font-bold uppercase text-blue-dark">LEVEL UP!</h2>
        <h3 className="text-4xl font-bold text-green-dark mt-2">Welcome to {levelUpInfo.newLevel}</h3>
        
        <div className="my-6 flex flex-col items-center">
            <div className="relative">
                <BadgeIcon className="w-32 h-32 text-green-light" />
                 <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-white text-3xl">
                    {levelUpInfo.badge.level}
                </span>
            </div>
            <p className="mt-2 text-xl font-bold text-brown-dark">{levelUpInfo.badge.name} Badge Unlocked</p>
        </div>

        <div className="bg-green-light/20 border-2 border-green-light p-4 rounded-lg">
            <p className="font-semibold text-brown-dark">Your Total Eco-Points</p>
            <p className="text-3xl font-bold text-green-dark flex items-center justify-center space-x-2">
                <EcoPointsIcon className="w-8 h-8"/>
                <span>{currentUser?.ecoPoints}</span>
            </p>
        </div>
        
        <div className="mt-8 flex flex-col sm:flex-row gap-4">
          <button
            onClick={handleShare}
            disabled={currentUser?.role !== 'Student'}
            className="w-full bg-blue-dark text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-80 transition-colors flex items-center justify-center space-x-2 disabled:bg-brown-light disabled:cursor-not-allowed"
          >
            <ShareIcon className="w-5 h-5" />
            <span>Share to Feed</span>
          </button>
          <button
            onClick={onClose}
            className="w-full bg-brown-light text-brown-dark font-bold py-3 px-4 rounded-lg hover:bg-opacity-80 transition-colors"
          >
            Continue
          </button>
        </div>
      </div>
    </div>
  );
};

export default LevelUpModal;