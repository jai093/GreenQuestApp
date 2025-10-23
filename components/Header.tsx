import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { MenuIcon, XIcon, UserCircleIcon, SearchIcon, LevelIcon } from '../constants';
import LeftSidebar from './LeftSidebar';
import { LEVEL_THRESHOLDS } from '../contexts/DataContext';

const XPProgressBar: React.FC = () => {
    const { currentUser } = useAuth();
    if (!currentUser || currentUser.role !== 'Student') return null;

    const currentLevelNum = parseInt(currentUser.level.split(' ')[1]);
    const pointsForCurrentLevel = LEVEL_THRESHOLDS[currentLevelNum] || 0;
    const pointsForNextLevel = LEVEL_THRESHOLDS[currentLevelNum + 1] || (pointsForCurrentLevel + 100);

    const levelProgress = ((currentUser.ecoPoints - pointsForCurrentLevel) / (pointsForNextLevel - pointsForCurrentLevel)) * 100;

    return (
        <div className="w-full max-w-xs items-center hidden md:flex">
            <div className="w-full bg-white/30 rounded-full h-2.5">
                <div 
                  className="bg-green-light h-2.5 rounded-full transition-all duration-500" 
                  style={{ width: `${Math.min(levelProgress, 100)}%` }}
                  title={`${currentUser.ecoPoints} / ${pointsForNextLevel} XP`}
                ></div>
            </div>
        </div>
    );
};

const Header: React.FC = () => {
  const [isProfileOpen, setProfileOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const profileRef = useRef<HTMLDivElement>(null);
  const { logout, setPage, currentUser } = useAuth();
  const isStudent = currentUser?.role === 'Student';

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleNavClick = (link: string) => {
    setPage(link);
    setProfileOpen(false);
    setMobileMenuOpen(false);
  };

  const headerClasses = isStudent 
    ? "bg-green-dark text-white" 
    : "bg-white/80 backdrop-blur-sm text-brown-dark";
  
  const mobileMenuClasses = isStudent
    ? "bg-green-dark/95 backdrop-blur-md"
    : "bg-white";

  return (
    <>
      <header className={`shadow-md fixed top-0 left-0 right-0 z-50 ${headerClasses}`}>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
               <button onClick={() => setMobileMenuOpen(!isMobileMenuOpen)} className="lg:hidden hover:opacity-80 focus:outline-none" aria-label="Open main menu">
                {isMobileMenuOpen ? <XIcon className="w-6 h-6" /> : <MenuIcon className="w-6 h-6" />}
              </button>
              <button onClick={() => setPage('Home')} className={`flex items-center space-x-2 text-2xl font-bold font-display ${isStudent ? 'text-white' : 'text-green-dark'}`}>
                <span role="img" aria-label="sapling">🌱</span>
                <span className="hidden sm:inline">GreenQuest</span>
              </button>
            </div>
            
            {isStudent && <XPProgressBar />}

            <div className="flex items-center space-x-4">
              <div className="relative" ref={profileRef}>
                  <button onClick={() => setProfileOpen(!isProfileOpen)} className={`flex items-center justify-center w-10 h-10 rounded-full focus:outline-none focus:ring-2 focus:ring-offset-2 ${isStudent ? 'bg-blue-light/20 hover:bg-blue-light/40 focus:ring-blue-light' : 'bg-green-light/40 hover:bg-green-light/80 focus:ring-green-dark'}`} aria-label="User profile menu">
                    <UserCircleIcon className={`w-8 h-8 ${isStudent ? 'text-blue-light' : 'text-green-dark'}`} />
                  </button>
                  {isProfileOpen && (
                    <div className={`absolute right-0 mt-2 w-48 rounded-md shadow-lg py-1 ring-1 ring-black ring-opacity-5 animate-fade-in ${isStudent ? 'bg-green-dark text-white' : 'bg-white text-brown-dark'}`}>
                      <button onClick={() => handleNavClick('My Profile')} className={`w-full text-left block px-4 py-2 text-sm ${isStudent ? 'hover:bg-green-dark/50' : 'hover:bg-green-light/20'}`}>My Profile</button>
                      <button className={`w-full text-left block px-4 py-2 text-sm ${isStudent ? 'hover:bg-green-dark/50' : 'hover:bg-green-light/20'}`}>Settings</button>
                      <button onClick={logout} className={`w-full text-left block px-4 py-2 text-sm ${isStudent ? 'hover:bg-green-dark/50' : 'hover:bg-green-light/20'}`}>Logout</button>
                    </div>
                  )}
              </div>
            </div>
          </div>
        </div>
      </header>
       {/* Mobile Sidebar */}
       <div
        className={`fixed top-0 left-0 h-full z-40 transition-transform duration-300 ease-in-out lg:hidden ${mobileMenuClasses} ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
        style={{ width: '280px' }}
      >
        <div className="pt-16 h-full overflow-y-auto">
          <LeftSidebar />
        </div>
      </div>
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
          onClick={() => setMobileMenuOpen(false)}
        ></div>
      )}
    </>
  );
};

export default Header;