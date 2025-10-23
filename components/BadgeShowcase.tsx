import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { Badge } from '../contexts/DataContext';
import { BadgeIcon } from '../constants';

const BadgeItem: React.FC<{ badge: Badge }> = ({ badge }) => (
    <div className="flex flex-col items-center text-center flex-shrink-0 w-20" title={badge.name}>
        <div className="relative">
            <BadgeIcon className="w-16 h-16 text-blue-light" />
            <span className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 font-bold text-white text-xl">
                {badge.level}
            </span>
        </div>
        <p className="text-xs font-semibold mt-1 text-brown-dark truncate w-full">{badge.name}</p>
    </div>
);

const BadgeShowcase: React.FC = () => {
    const { currentUser } = useAuth();

    if (!currentUser || currentUser.badges.length === 0) {
        return (
            <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20">
                <h3 className="font-bold text-lg text-green-dark mb-2 px-3">My Badges</h3>
                <div className="text-center py-4">
                    <p className="text-sm text-brown-dark/70">Complete Eco-Tasks to earn badges!</p>
                </div>
            </div>
        );
    }
    
    return (
        <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20">
            <h3 className="font-bold text-lg text-green-dark mb-4 px-3">My Badges</h3>
            <div className="flex space-x-4 overflow-x-auto pb-2">
                {currentUser.badges.map(badge => (
                    <BadgeItem key={badge.name} badge={badge} />
                ))}
            </div>
        </div>
    );
};

export default BadgeShowcase;