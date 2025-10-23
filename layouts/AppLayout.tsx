import React from 'react';
import Header from '../components/Header';
import LeftSidebar from '../components/LeftSidebar';
import RightSidebar from '../components/RightSidebar';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import LevelUpModal from '../components/LevelUpModal';
import BottomNavBar from '../components/BottomNavBar';

interface AppLayoutProps {
    children: React.ReactNode;
}

const AppLayout: React.FC<AppLayoutProps> = ({ children }) => {
  const { levelUpInfo, setLevelUpInfo, currentUser, updateCurrentUser } = useAuth();
  const { users } = useData();
  const isStudent = currentUser?.role === 'Student';
  
  const handleModalClose = () => {
    setLevelUpInfo(null);
    // After closing a level-up modal, immediately re-check if another level-up is warranted.
    // Fetch the latest user data from the global state to avoid stale closures.
    if (currentUser) {
        const latestUser = users.find(u => u.id === currentUser.id);
        if (latestUser) {
            updateCurrentUser(latestUser); 
        }
    }
  };

  return (
    <div className={!isStudent ? 'bg-brown-light/40' : 'bg-green-dark/10'}>
      <Header />
      {levelUpInfo && (
        <LevelUpModal 
          levelUpInfo={levelUpInfo} 
          onClose={handleModalClose} 
        />
      )}
      <div className="pt-16 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="lg:grid lg:grid-cols-12 lg:gap-8">
            <aside className="hidden lg:block lg:col-span-3">
              <div className="sticky top-24 space-y-6">
                <LeftSidebar />
              </div>
            </aside>
            
            <main className="lg:col-span-6 py-6 pb-24 lg:pb-6">
              {children}
            </main>

            <aside className="hidden lg:block lg:col-span-3">
               <div className="sticky top-24 space-y-6">
                <RightSidebar />
              </div>
            </aside>
          </div>
        </div>
      </div>
      <BottomNavBar />
    </div>
  );
};

export default AppLayout;