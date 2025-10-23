import React from 'react';

// Generic Icon Props
type IconProps = {
  className?: string;
};

export const MenuIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} stroke="currentColor" fill="none" viewBox="0 0 24 24">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
  </svg>
);

export const XIcon: React.FC<IconProps> = ({ className }) => (
  <svg className={className} fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
  </svg>
);

export const UserCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M18.685 19.097A9.723 9.723 0 0021.75 12c0-5.385-4.365-9.75-9.75-9.75S2.25 6.615 2.25 12a9.723 9.723 0 003.065 7.097A9.716 9.716 0 0012 21.75a9.716 9.716 0 006.685-2.653zm-12.54-1.285A7.486 7.486 0 0112 15a7.486 7.486 0 015.855 2.812A8.224 8.224 0 0112 20.25a8.224 8.224 0 01-5.855-2.438zM15.75 9a3.75 3.75 0 11-7.5 0 3.75 3.75 0 017.5 0z" clipRule="evenodd"></path></svg>
);

export const SearchIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" /></svg>
);

export const EcoPointsIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 6.042A8.967 8.967 0 006 3.75c-1.052 0-2.062.18-3 .512v14.25A8.987 8.987 0 016 18c2.305 0 4.408.867 6 2.292m0-14.25a8.966 8.966 0 016-2.292c1.052 0 2.062.18 3 .512v14.25A8.987 8.987 0 0018 18a8.967 8.967 0 00-6 2.292m0-14.25v14.25" /></svg>
);

export const LevelIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M2.25 18L9 11.25l4.306 4.307a11.95 11.95 0 015.814-5.519l2.74-1.22m0 0l-5.94-2.28m5.94 2.28l-2.28 5.941" /></svg>
);

export const CompletedLessonsIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0l-.07.002z" /></svg>
);

export const TasksSubmittedIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5m-13.5-9L12 3m0 0l4.5 4.5M12 3v13.5" /></svg>
);

export const RankIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd"></path></svg>
);

export const SchoolImpactIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M3.27 20.73a9.75 9.75 0 0117.46 0H3.27z" /><path fillRule="evenodd" d="M12 2.25a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM15.75 8.25a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zM8.25 8.25a.75.75 0 01.75.75v6a.75.75 0 01-1.5 0V9A.75.75 0 018.25 8.25zM12 15a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75zM18.75 12a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75zM5.25 12a.75.75 0 01.75.75v3a.75.75 0 01-1.5 0v-3a.75.75 0 01.75-.75z" clipRule="evenodd" /></svg>
);

export const UploadIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M12 16.5V9.75m0 0l-3.75 3.75M12 9.75l3.75 3.75M3 17.25V6.75A2.25 2.25 0 015.25 4.5h13.5A2.25 2.25 0 0121 6.75v10.5A2.25 2.25 0 0118.75 19.5H5.25A2.25 2.25 0 013 17.25z" /></svg>
);

export const RewardsIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.166 2.023A.75.75 0 016 .75h12a.75.75 0 01.834 1.273l-1.834 2.445a.75.75 0 00-.23.532V15a.75.75 0 01-.75.75h-1.5a.75.75 0 01-.75-.75V8.25a.75.75 0 00-.75-.75H8.25a.75.75 0 00-.75.75v6.75a.75.75 0 01-.75.75h-1.5A.75.75 0 014.5 15V5.25a.75.75 0 00-.23-.532L2.436 2.023A.75.75 0 013 1.273L5.166 2.023zM8.25 17.25h7.5a.75.75 0 01.75.75v3a.75.75 0 01-.75.75h-7.5a.75.75 0 01-.75-.75v-3a.75.75 0 01.75-.75z" clipRule="evenodd" /></svg>
);

export const LearningIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.25 4.533A9.707 9.707 0 006 3a9.735 9.735 0 00-3.25.555.75.75 0 00-.5.707v14.25a.75.75 0 001 .707A9.735 9.735 0 006 21a9.707 9.707 0 005.25-1.533v-1.5a.75.75 0 00-1.5 0v.488A8.235 8.235 0 016 19.5a8.235 8.235 0 01-2.25-.341V4.841A8.235 8.235 0 016 4.5a8.235 8.235 0 012.25.341v.488a.75.75 0 001.5 0v-1.5z" /><path d="M12.75 4.533A9.707 9.707 0 0118 3a9.735 9.735 0 013.25.555.75.75 0 01.5.707v14.25a.75.75 0 01-1 .707A9.735 9.735 0 0118 21a9.707 9.707 0 01-5.25-1.533v-1.5a.75.75 0 011.5 0v.488A8.235 8.235 0 0018 19.5a8.235 8.235 0 002.25-.341V4.841A8.235 8.235 0 0018 4.5a8.235 8.235 0 00-2.25.341v.488a.75.75 0 01-1.5 0v-1.5z" /></svg>
);

export const EcoTasksIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M3 6a3 3 0 013-3h12a3 3 0 013 3v12a3 3 0 01-3-3H6a3 3 0 01-3-3V6zm4.5 9a1.5 1.5 0 100-3 1.5 1.5 0 000 3z" clipRule="evenodd" /><path d="M10.5 7.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0zm4.5 3a1.5 1.5 0 100-3 1.5 1.5 0 000 3zm-4.5 4.5a1.5 1.5 0 113 0 1.5 1.5 0 01-3 0z" /></svg>
);

export const LeaderboardIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M4.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zM7.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0zM12 2.25a.75.75 0 01.75.75v16.5a.75.75 0 01-1.5 0V3a.75.75 0 01.75-.75zM15 3.75a.75.75 0 001.5 0V2.25a.75.75 0 00-1.5 0v1.5zM19.5 2.25a.75.75 0 000 1.5v16.5a.75.75 0 001.5 0V3.75a.75.75 0 00-1.5 0z" clipRule="evenodd" /></svg>
);

export const ImpactIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12.378 1.602a.75.75 0 00-1.036-.212L1.25 9.25a.75.75 0 00.438 1.34l3.61.516a2.25 2.25 0 011.664 1.664l.516 3.61a.75.75 0 001.34.438l7.448-10.126a.75.75 0 00-.212-1.036L12.378 1.602zM15.75 7.5c.828 0 1.5-.672 1.5-1.5s-.672-1.5-1.5-1.5-1.5.672-1.5 1.5.672 1.5 1.5 1.5z" /><path d="M16.036 12.306a.75.75 0 00-.438-1.34l-3.61-.516a2.25 2.25 0 01-1.664-1.664l-.516-3.61a.75.75 0 00-1.34-.438L2.75 12.75a.75.75 0 00.438 1.34l3.61.516a2.25 2.25 0 011.664 1.664l.516 3.61a.75.75 0 001.34.438l7.448-10.126a.75.75 0 00-.212-1.036z" /></svg>
);

export const ShareIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M7.217 10.907a2.25 2.25 0 100 2.186m0-2.186c.18.324.283.696.283 1.093s-.103.77-.283 1.093m0-2.186l9.566-5.314m-9.566 7.5l9.566 5.314m0 0a2.25 2.25 0 103.935 2.186 2.25 2.25 0 00-3.935-2.186zm0-12.814a2.25 2.25 0 103.933-2.186 2.25 2.25 0 00-3.933 2.186z" /></svg>
);

export const HomeIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M11.47 3.84a.75.75 0 011.06 0l8.69 8.69a.75.75 0 101.06-1.06l-8.689-8.69a2.25 2.25 0 00-3.182 0l-8.69 8.69a.75.75 0 001.061 1.06l8.69-8.69z" /><path d="M12 5.432l8.159 8.159c.026.026.05.054.07.084v6.101A2.25 2.25 0 0117.75 22h-11.5A2.25 2.25 0 014 19.75v-6.101a.752.752 0 01.07-.084L12 5.432z" /></svg>
);

// New icons for Post creation
export const ImageIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M1.5 6a2.25 2.25 0 012.25-2.25h16.5A2.25 2.25 0 0122.5 6v12a2.25 2.25 0 01-2.25 2.25H3.75A2.25 2.25 0 011.5 18V6zM3 16.06V18c0 .414.336.75.75.75h16.5A.75.75 0 0021 18v-1.94l-2.69-2.689a1.5 1.5 0 00-2.12 0l-.88.879.97.97a.75.75 0 11-1.06 1.06l-5.16-5.159a1.5 1.5 0 00-2.12 0L3 16.061zm10.125-7.81a1.125 1.125 0 112.25 0 1.125 1.125 0 01-2.25 0z" clipRule="evenodd" /></svg>
);

export const VideoIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M4.5 4.5a3 3 0 00-3 3v9a3 3 0 003 3h8.25a3 3 0 003-3v-9a3 3 0 00-3-3H4.5zM19.94 9.75l-2.69-2.69V6a3 3 0 00-3-3h-2.25a.75.75 0 000 1.5h2.25a1.5 1.5 0 011.5 1.5v1.06l2.69 2.69a.75.75 0 101.06-1.06z" /><path d="M22.5 12.75l-2.69-2.69a.75.75 0 00-1.06 1.06l2.69 2.69V15a1.5 1.5 0 01-1.5 1.5h-2.25a.75.75 0 000 1.5h2.25a3 3 0 003-3v-1.06z" /></svg>
);

export const StarIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.007 5.404.433c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.433 2.082-5.007z" clipRule="evenodd"></path></svg>
);

export const StarIconOutline: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" d="M11.48 3.499a.562.562 0 011.04 0l2.125 5.111a.563.563 0 00.475.345l5.518.442c.499.04.701.663.321.988l-4.204 3.602a.563.563 0 00-.182.557l1.285 5.385a.562.562 0 01-.84.61l-4.725-2.885a.563.563 0 00-.586 0L6.982 20.54a.562.562 0 01-.84-.61l1.285-5.386a.562.562 0 00-.182-.557l-4.204-3.602a.563.563 0 01.321-.988l5.518-.442a.563.563 0 00.475-.345L11.48 3.5z" /></svg>
);

export const CheckCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M2.25 12c0-5.385 4.365-9.75 9.75-9.75s9.75 4.365 9.75 9.75-4.365 9.75-9.75 9.75S2.25 17.385 2.25 12zm13.36-1.814a.75.75 0 10-1.06-1.06L10.5 12.94l-1.72-1.72a.75.75 0 00-1.06 1.06l2.25 2.25a.75.75 0 001.06 0l4.5-4.5z" clipRule="evenodd" /></svg>
);

export const XCircleIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12 2.25c-5.385 0-9.75 4.365-9.75 9.75s4.365 9.75 9.75 9.75 9.75-4.365 9.75-9.75S17.385 2.25 12 2.25zm-1.72 6.97a.75.75 0 011.06 0L12 9.94l1.72-1.72a.75.75 0 111.06 1.06L13.06 11l1.72 1.72a.75.75 0 11-1.06 1.06L12 12.06l-1.72 1.72a.75.75 0 01-1.06-1.06L10.94 11l-1.72-1.72a.75.75 0 010-1.06z" clipRule="evenodd" /></svg>
);

export const BadgeIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M12.963 2.286a.75.75 0 00-1.927 0l-7.5 4.25A.75.75 0 003 7.25v9.5a.75.75 0 00.537.714l7.5 4.25a.75.75 0 00.927 0l7.5-4.25a.75.75 0 00.537-.714v-9.5a.75.75 0 00-.537-.714l-7.5-4.25zM12 6a.75.75 0 01.75.75v3.5a.75.75 0 01-1.5 0v-3.5A.75.75 0 0112 6zM11.25 12.75a.75.75 0 000 1.5h1.5a.75.75 0 000-1.5h-1.5z" clipRule="evenodd" /></svg>
);

export const BuildingLibraryIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.25a.75.75 0 01.75.75v2.25h.75a3 3 0 013 3v10.5a3 3 0 01-3 3h-1.5a.75.75 0 010-1.5h1.5a1.5 1.5 0 001.5-1.5v-10.5a1.5 1.5 0 00-1.5-1.5h-.75V15a.75.75 0 01-1.5 0V5.25H9V15a.75.75 0 01-1.5 0V5.25H6a1.5 1.5 0 00-1.5 1.5v10.5a1.5 1.5 0 001.5 1.5h1.5a.75.75 0 010 1.5H6a3 3 0 01-3-3V6.75a3 3 0 013-3h.75V3a.75.75 0 011.5 0v2.25h3V3a.75.75 0 01.75-.75z" /><path fillRule="evenodd" d="M6 21a1.5 1.5 0 01-1.5-1.5v-.343a.75.75 0 01.44-1.282l1.1-.635a.75.75 0 01.44.22l.142.143a.75.75 0 001.06 0l.143-.142a.75.75 0 01.88 0l.142.142a.75.75 0 001.06 0l.143-.142a.75.75 0 01.88 0l.142.142a.75.75 0 001.06 0l.143-.142a.75.75 0 01.88 0l.142.142a.75.75 0 001.06 0l.143-.142a.75.75 0 01.44-.22l1.1.635a.75.75 0 01.44 1.282V19.5A1.5 1.5 0 0118 21H6zm4.72-3.853a.75.75 0 00-.88 0l-.142.142a.75.75 0 01-1.06 0l-.143-.142a.75.75 0 00-.88 0l-.142.142a.75.75 0 01-1.06 0l-.143-.142a.75.75 0 00-.88 0l-.25.144V19.5h10.5v-.053l-.25-.144a.75.75 0 00-.88 0l-.142.142a.75.75 0 01-1.06 0l-.143-.142a.75.75 0 00-.88 0l-.142.142a.75.75 0 01-1.06 0l-.143-.142a.75.75 0 00-.88 0l-.142.142z" clipRule="evenodd" /></svg>
);

// New icons for Rewards
export const TicketIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M1.5 8.67v8.58a3 3 0 003 3h15a3 3 0 003-3V8.67l-2.221 2.22a.75.75 0 01-1.06 0l-2.222-2.22a.75.75 0 00-1.06 0l-2.222 2.22a.75.75 0 01-1.06 0l-2.222-2.22a.75.75 0 00-1.06 0l-2.222 2.22a.75.75 0 01-1.06 0L1.5 8.67z" /><path d="M22.5 3.832a.75.75 0 00-1.06 0l-2.222 2.22a.75.75 0 01-1.06 0l-2.222-2.22a.75.75 0 00-1.06 0l-2.222 2.22a.75.75 0 01-1.06 0l-2.222-2.22a.75.75 0 00-1.06 0l-2.222 2.22a.75.75 0 01-1.06 0L3.56 3.832a.75.75 0 00-1.06 0L1.5 4.892V7.5a3 3 0 003 3h15a3 3 0 003-3V4.892l-.97-.97z" /></svg>
);

export const DocumentTextIcon: React.FC<IconProps> = ({ className }) => (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path fillRule="evenodd" d="M5.625 1.5c-1.036 0-1.875.84-1.875 1.875v17.25c0 1.035.84 1.875 1.875 1.875h12.75c1.035 0 1.875-.84 1.875-1.875V12.75A3.75 3.75 0 0016.5 9h-1.875a.375.375 0 01-.375-.375V6.75A3.75 3.75 0 009 3H5.625zM12.75 3.75V8.25a.75.75 0 00.75.75h4.5a.75.75 0 000-1.5h-3v-3a.75.75 0 00-1.5 0z" clipRule="evenodd" /><path d="M6.75 12a.75.75 0 01.75-.75h9a.75.75 0 010 1.5h-9a.75.75 0 01-.75-.75zm.75 2.25a.75.75 0 000 1.5H12a.75.75 0 000-1.5H7.5z" /></svg>
);