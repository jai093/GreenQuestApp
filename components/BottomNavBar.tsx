import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { HomeIcon, LearningIcon, EcoTasksIcon, LeaderboardIcon, ImpactIcon } from '../constants'; // Assuming a HomeIcon exists

const NavItem: React.FC<{
    icon: React.ReactNode;
    label: string;
    isActive: boolean;
    onClick: () => void;
}> = ({ icon, label, isActive, onClick }) => (
    <button onClick={onClick} className={`flex flex-col items-center justify-center w-full pt-2 pb-1 transition-colors duration-200 ${isActive ? 'text-green-dark' : 'text-brown-dark/60 hover:text-green-dark'}`}>
        {icon}
        <span className="text-xs font-bold">{label}</span>
    </button>
);

const BottomNavBar: React.FC = () => {
    const { currentUser, page, setPage } = useAuth();
    if (!currentUser) return null;

    const studentLinks = [
        { label: 'Home', icon: <HomeIcon className="w-6 h-6"/> },
        { label: 'Learning', icon: <LearningIcon className="w-6 h-6"/> },
        { label: 'Eco-Tasks', icon: <EcoTasksIcon className="w-6 h-6"/> },
        { label: 'Leaderboard', icon: <LeaderboardIcon className="w-6 h-6"/> },
    ];

    const teacherLinks = [
         { label: 'Home', icon: <HomeIcon className="w-6 h-6"/> },
         { label: 'Impact', icon: <ImpactIcon className="w-6 h-6"/> },
    ];
    
    let navConfig;
    switch (currentUser.role) {
        case 'Student':
            navConfig = studentLinks;
            break;
        case 'Teacher':
        case 'Admin':
        case 'NGO':
            navConfig = teacherLinks;
            break;
        default:
            navConfig = [];
    }

    return (
        <div className="lg:hidden fixed bottom-0 left-0 right-0 h-16 bg-white/90 backdrop-blur-sm shadow-[0_-2px_10px_rgba(0,0,0,0.1)] z-40 animate-slide-up">
            <div className="flex justify-around items-center h-full">
                {navConfig.map(link => (
                    <NavItem 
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

export default BottomNavBar;