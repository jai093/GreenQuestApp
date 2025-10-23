import React from 'react';
import { BadgeIcon } from '../constants';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const PremiumBadges: React.FC = () => {
  const { premiumBadges } = useData();
  const { currentUser } = useAuth();
  
  const userBadges = currentUser?.badges.map(b => b.name) || [];

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md border border-brown-light/30">
      <h3 className="font-bold text-lg text-brown-dark mb-4 px-3">Unlockable Badges</h3>
      <div className="grid grid-cols-4 sm:grid-cols-5 gap-x-2 gap-y-4">
        {premiumBadges.map((badge, index) => {
            const isUnlocked = userBadges.includes(badge.name);
            return (
              <div key={index} className="flex flex-col items-center text-center group" title={`${badge.name}: ${badge.description}`}>
                <div className={`relative transition-opacity ${isUnlocked ? 'opacity-100' : 'opacity-50 grayscale'}`}>
                    <BadgeIcon className={`w-12 h-12 ${isUnlocked ? 'text-blue-dark' : 'text-brown-light'} transition-transform group-hover:scale-110`} />
                </div>
                <p className={`text-xs font-semibold mt-1 truncate w-full ${isUnlocked ? 'text-brown-dark' : 'text-brown-dark/60'}`}>{badge.name}</p>
              </div>
            );
        })}
      </div>
       <p className="text-xs text-brown-dark/70 mt-4 text-center">Complete specific tasks to earn these special badges!</p>
    </div>
  );
};

export default PremiumBadges;