import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { UserCircleIcon, LearningIcon, EcoTasksIcon, LeaderboardIcon, ImpactIcon, RewardsIcon, BuildingLibraryIcon } from '../constants';

const UserProfileCard: React.FC = () => {
    const { currentUser, setPage } = useAuth();
    if (!currentUser) return null;

    return (
        <div className="bg-white rounded-2xl shadow-md border border-brown-light/30 text-center p-4">
            <UserCircleIcon className="w-20 h-20 text-brown-light mx-auto" />
            <h3 className="mt-2 font-bold text-lg text-brown-dark hover:underline cursor-pointer" onClick={() => setPage('My Profile')}>
                {currentUser.name}
            </h3>
            <p className="text-sm text-brown-dark/70">{currentUser.level}</p>
            <div className="mt-4 border-t pt-3">
                <div className="flex justify-between items-center px-2">
                    <span className="font-semibold text-brown-dark/80">Eco Points</span>
                    <span className="font-bold text-green-dark">{currentUser.ecoPoints}</span>
                </div>
            </div>
        </div>
    )
}

const NavLink: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} className={`w-full flex items-center space-x-3 px-3 py-3 rounded-lg transition-colors duration-200 ${isActive ? 'bg-green-light/30 text-green-dark font-bold' : 'text-brown-dark/80 hover:bg-brown-light/20'}`}>
        {icon}
        <span>{label}</span>
    </button>
)

const LeftSidebar: React.FC = () => {
    const { currentUser, page, setPage } = useAuth();
    
    const getNavConfig = () => {
        const studentLinks = [
            { label: 'Home', icon: <UserCircleIcon className="w-6 h-6"/> },
            { label: 'Schools', icon: <BuildingLibraryIcon className="w-6 h-6"/> },
            { label: 'Learning', icon: <LearningIcon className="w-6 h-6"/> },
            { label: 'Eco-Tasks', icon: <EcoTasksIcon className="w-6 h-6"/> },
            { label: 'Leaderboard', icon: <LeaderboardIcon className="w-6 h-6"/> },
            { label: 'Rewards', icon: <RewardsIcon className="w-6 h-6"/> },
            { label: 'Impact', icon: <ImpactIcon className="w-6 h-6"/> },
        ];
        
        const teacherLinks = [
            { label: 'Home', icon: <UserCircleIcon className="w-6 h-6"/> },
            { label: 'Schools', icon: <BuildingLibraryIcon className="w-6 h-6"/> },
            { label: 'Impact', icon: <ImpactIcon className="w-6 h-6"/> },
        ];

        const ngoLinks = [
            { label: 'Home', icon: <UserCircleIcon className="w-6 h-6"/> },
            { label: 'Impact', icon: <ImpactIcon className="w-6 h-6"/> },
            { label: 'Schools', icon: <BuildingLibraryIcon className="w-6 h-6"/> },
        ];

        switch (currentUser?.role) {
            case 'Student': return studentLinks;
            case 'Teacher': return teacherLinks;
            case 'Admin': return teacherLinks; // Admins get same as teachers for now
            case 'NGO': return ngoLinks;
            default: return [];
        }
    }

    const navConfig = getNavConfig();

    return (
        <div className="space-y-6 p-4 lg:p-0">
            {currentUser?.role === 'Student' && <UserProfileCard />}
            <div className="bg-white rounded-2xl shadow-md border border-brown-light/30 p-3 space-y-1">
                {navConfig.map(link => (
                    <NavLink
                        key={link.label}
                        icon={link.icon}
                        label={link.label}
                        isActive={page === link.label}
                        onClick={() => setPage(link.label)}
                    />
                ))}
            </div>
        </div>
    );
};

export default LeftSidebar;