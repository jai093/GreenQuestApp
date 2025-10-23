import React from 'react';
import { useData, User } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { RankIcon, RewardsIcon } from '../constants';
import PremiumBadges from './PremiumBadges';
import AnnouncementsSection from './AnnouncementsSection';

const LeaderboardPreview: React.FC = () => {
    const { users } = useData();
    const { setPage } = useAuth();
    const topUsers = [...users]
        .filter(u => u.role === 'Student')
        .sort((a,b) => b.ecoPoints - a.ecoPoints)
        .slice(0, 3);

    return (
        <div className="bg-white p-4 rounded-2xl shadow-md border border-brown-light/30">
            <h3 className="font-bold text-lg text-brown-dark mb-3 px-3">Top Students</h3>
            <div className="space-y-3">
                {topUsers.map((user, index) => (
                    <div key={user.id} className="flex items-center space-x-3 p-2 hover:bg-brown-light/20 rounded-lg">
                        <span className="font-bold text-brown-dark/70">{index + 1}</span>
                         <RankIcon className={`w-5 h-5 ${index === 0 ? 'text-blue-light' : index === 1 ? 'text-brown-light' : 'text-brown-dark'}`} />
                        <div>
                            <p className="font-semibold text-sm text-brown-dark">{user.name}</p>
                            <p className="text-xs text-brown-dark/70">{user.ecoPoints} points</p>
                        </div>
                    </div>
                ))}
            </div>
            <button onClick={() => setPage('Leaderboard')} className="w-full mt-4 text-center font-semibold text-green-dark hover:underline text-sm">
                View Full Leaderboard
            </button>
        </div>
    )
}

const RewardsPreview: React.FC = () => {
    const { currentUser, setPage } = useAuth();
    if (!currentUser || currentUser.role !== 'Student') return null;
    
    return (
        <div className="bg-white p-4 rounded-2xl shadow-md border border-brown-light/30">
            <div className="flex items-center space-x-3 mb-2">
                <RewardsIcon className="w-6 h-6 text-brown-dark" />
                <h3 className="font-bold text-lg text-brown-dark">Rewards</h3>
            </div>
            <p className="text-sm text-brown-dark/80">You have <span className="font-bold text-brown-dark">{currentUser.ecoPoints}</span> points to spend.</p>
             <button onClick={() => setPage('Rewards')} className="w-full mt-4 text-center font-semibold text-green-dark hover:underline text-sm">
                Visit Rewards Store
            </button>
        </div>
    )
}

const RightSidebar: React.FC = () => {
    const { currentUser, page } = useAuth();
    
    return (
        <div className="space-y-6">
            {currentUser?.role === 'Student' && (
                <>
                    <AnnouncementsSection />
                    {page === 'Eco-Tasks' && <PremiumBadges />}
                    <LeaderboardPreview />
                    <RewardsPreview />
                </>
            )}
            {(currentUser?.role === 'Teacher' || currentUser?.role === 'Admin' || currentUser?.role === 'NGO') && (
                 <div className="bg-white p-4 rounded-2xl shadow-md border border-brown-light/30">
                    <h3 className="font-bold text-lg">Welcome, {currentUser?.role}!</h3>
                    <p className="text-sm text-brown-dark/80 mt-2">Use the navigation on the left to manage your tasks.</p>
                 </div>
            )}
        </div>
    );
};

export default RightSidebar;