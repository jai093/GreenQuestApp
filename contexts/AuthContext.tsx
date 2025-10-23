import React, { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import { useData, User, Badge } from './DataContext';

export interface LevelUpInfo {
    newLevel: string;
    pointsAwarded: number;
    badge: Badge;
}

interface AuthContextType {
  currentUser: User | null;
  login: (email: string, pass: string) => boolean;
  logout: () => void;
  signup: (name: string, email: string, pass: string, role: 'Student' | 'Teacher' | 'Admin' | 'NGO', school: string) => boolean;
  page: string;
  pageKey: number;
  setPage: (page: string) => void;
  updateCurrentUser: (user: User) => void;
  markTutorialAsSeen: () => void;
  levelUpInfo: LevelUpInfo | null;
  setLevelUpInfo: (info: LevelUpInfo | null) => void;
  viewingSchool: string | null;
  setViewingSchool: (schoolName: string | null) => void;
  showVideoSplash: boolean;
  setShowVideoSplash: (show: boolean) => void;
  showPromotion: boolean;
  setShowPromotion: (show: boolean) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const { users, addUser, updateUser: updateGlobalUser } = useData();
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem('greenquest_currentUser');
    return savedUser ? JSON.parse(savedUser) : null;
  });
  const [page, setPageInternal] = useState('Home');
  const [pageKey, setPageKey] = useState(0);
  const [levelUpInfo, setLevelUpInfo] = useState<LevelUpInfo | null>(null);
  const [viewingSchool, setViewingSchool] = useState<string | null>(null);
  const [showVideoSplash, setShowVideoSplash] = useState(false);
  const [showPromotion, setShowPromotion] = useState(false);


  // This effect syncs the currentUser in this context with the global user list
  useEffect(() => {
    if (currentUser) {
      const latestUserData = users.find(u => u.id === currentUser.id);
      // Deep comparison to prevent unnecessary re-renders
      if (latestUserData && JSON.stringify(latestUserData) !== JSON.stringify(currentUser)) {
        setCurrentUser(latestUserData);
        localStorage.setItem('greenquest_currentUser', JSON.stringify(latestUserData));
      }
    }
  }, [users, currentUser]);

  const setPage = (newPage: string) => {
    if (page === newPage) {
      setPageKey(k => k + 1);
    }
    setPageInternal(newPage);
  };

  const login = (email: string, pass: string) => {
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
      localStorage.setItem('greenquest_currentUser', JSON.stringify(user));
      setCurrentUser(user);
      setPageInternal('Home');
      return true;
    }
    return false;
  };

  const signup = (name: string, email: string, pass: string, role: 'Student' | 'Teacher' | 'Admin' | 'NGO', school: string) => {
    if (users.some(u => u.email === email)) {
      return false; // User already exists
    }
    const newUser: User = {
      id: Date.now(),
      name,
      email,
      password: pass,
      role,
      onboardingComplete: role !== 'Student',
      tutorialSeen: role !== 'Student',
      ecoPoints: 0,
      level: 'Level 1',
      badges: [],
      lessonProgress: {},
      completedTaskIds: [],
      school: school.trim() || undefined,
      redeemedRewardIds: [],
    };
    addUser(newUser);
    localStorage.setItem('greenquest_currentUser', JSON.stringify(newUser));
    setCurrentUser(newUser);
    setPageInternal('Home');
    return true;
  };

  const logout = () => {
    localStorage.removeItem('greenquest_currentUser');
    setCurrentUser(null);
    setShowVideoSplash(false);
    setShowPromotion(false);
  };
  
  const updateCurrentUser = (user: User) => {
     updateGlobalUser(user, setLevelUpInfo);
     setCurrentUser(user);
     localStorage.setItem('greenquest_currentUser', JSON.stringify(user));
  }

  const markTutorialAsSeen = () => {
    if (currentUser) {
       // Award the first badge for completing the tutorial and starting the journey
      const initialBadge: Badge = {
          level: 1,
          name: 'GreenQuest Initiate',
          icon: 'BadgeIcon',
      };

      const updatedUser = { 
          ...currentUser, 
          tutorialSeen: true,
          // Add the badge only if they don't have it already
          badges: currentUser.badges.some(b => b.name === initialBadge.name) 
              ? currentUser.badges 
              : [...currentUser.badges, initialBadge],
       };
      updateCurrentUser(updatedUser);
    }
  };

  const value = { currentUser, login, logout, signup, page, pageKey, setPage, updateCurrentUser, markTutorialAsSeen, levelUpInfo, setLevelUpInfo, viewingSchool, setViewingSchool, showVideoSplash, setShowVideoSplash, showPromotion, setShowPromotion };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};