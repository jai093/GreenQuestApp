import React from 'react';

interface EcoAvatarProps {
  level: string;
  className?: string;
}

const SproutAvatar: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 85 C 40 75, 40 65, 50 55" stroke="#8D6E63" strokeWidth="4" fill="none" strokeLinecap="round"/>
        <path d="M50 55 C 60 45, 70 45, 70 55" stroke="#A5D6A7" strokeWidth="5" fill="#A5D6A7" strokeLinecap="round"/>
        <path d="M50 55 C 40 45, 30 45, 30 55" stroke="#A5D6A7" strokeWidth="5" fill="#A5D6A7" strokeLinecap="round"/>
    </svg>
);

const SaplingAvatar: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <path d="M50 90 V 40" stroke="#8D6E63" strokeWidth="5" strokeLinecap="round"/>
        <circle cx="50" cy="30" r="20" fill="#A5D6A7"/>
        <circle cx="40" cy="45" r="15" fill="#A5D6A7"/>
        <circle cx="60" cy="45" r="15" fill="#A5D6A7"/>
    </svg>
);

const TreeAvatar: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
        <rect x="45" y="50" width="10" height="40" fill="#8D6E63" rx="5"/>
        <circle cx="50" cy="35" r="30" fill="#2E7D32"/>
        <circle cx="35" cy="50" r="25" fill="#2E7D32"/>
        <circle cx="65" cy="50" r="25" fill="#2E7D32"/>
    </svg>
);

const MightyTreeAvatar: React.FC<{ className?: string }> = ({ className }) => (
    <svg className={className} viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
         <rect x="42" y="45" width="16" height="45" fill="#8D6E63" rx="8"/>
        <path d="M50,5 C20,15 20,55 50,55" fill="#2E7D32"/>
        <path d="M50,5 C80,15 80,55 50,55" fill="#2E7D32"/>
        <path d="M25,30 C5,50 30,80 50,55" fill="#A5D6A7"/>
        <path d="M75,30 C95,50 70,80 50,55" fill="#A5D6A7"/>
    </svg>
);


const EcoAvatar: React.FC<EcoAvatarProps> = ({ level, className }) => {
    const levelNum = parseInt(level.split(' ')[1]) || 1;

    if (levelNum <= 1) {
        return <SproutAvatar className={className} />;
    }
    if (levelNum <= 3) {
        return <SaplingAvatar className={className} />;
    }
    if (levelNum <= 4) {
        return <TreeAvatar className={className} />;
    }
    return <MightyTreeAvatar className={className} />;
};

export default EcoAvatar;