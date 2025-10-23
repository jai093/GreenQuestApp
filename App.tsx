import React, { useState } from 'react';
import { useAuth } from './contexts/AuthContext';
import LoginPage from './pages/auth/LoginPage';
import OnboardingPage from './pages/student/OnboardingPage';
import AppLayout from './layouts/AppLayout';
import StudentDashboard from './pages/student/StudentDashboard';
import LearningPage from './pages/student/LearningPage';
import EcoTasksPage from './pages/student/EcoTasksPage';
import LeaderboardPage from './pages/student/LeaderboardPage';
import RewardsPage from './pages/student/RewardsPage';
import ImpactPage from './pages/shared/ImpactPage';
import ProfilePage from './pages/shared/ProfilePage';
import TeacherDashboard from './pages/teacher/TeacherDashboard';
import AdminDashboard from './pages/admin/AdminDashboard';
import SchoolsListPage from './pages/shared/SchoolsListPage';
import SchoolPage from './pages/shared/SchoolPage';
import VideoSplashScreen from './pages/student/VideoSplashScreen';
import NgoDashboard from './pages/ngo/NgoDashboard';
import TutorialModal from './components/TutorialModal';
import PromotionPage from './pages/student/PromotionPage';

const App: React.FC = () => {
  const { currentUser, page, pageKey, showVideoSplash, setShowVideoSplash, showPromotion, setShowPromotion, markTutorialAsSeen } = useAuth();
  const [showTutorial, setShowTutorial] = useState(false);

  React.useEffect(() => {
    if (currentUser?.role === 'Student' && currentUser.onboardingComplete && !currentUser.tutorialSeen) {
      setShowTutorial(true);
    }
  }, [currentUser]);

  const handleTutorialFinish = () => {
    markTutorialAsSeen();
    setShowTutorial(false);
  }

  const handlePromotionFinish = () => {
    setShowPromotion(false);
    setShowVideoSplash(true);
  }

  if (!currentUser) {
    return <LoginPage />;
  }
  
  if (currentUser.role === 'Student' && showPromotion) {
    return <PromotionPage onFinish={handlePromotionFinish} />;
  }

  if (currentUser.role === 'Student' && showVideoSplash) {
    return <VideoSplashScreen onFinish={() => setShowVideoSplash(false)} />;
  }

  if (currentUser.role === 'Student' && !currentUser.onboardingComplete) {
    return <OnboardingPage />;
  }

  const renderPage = () => {
    switch (page) {
      case 'Home':
        if (currentUser.role === 'Student') return <StudentDashboard />;
        if (currentUser.role === 'Teacher') return <TeacherDashboard />;
        if (currentUser.role === 'Admin') return <AdminDashboard />;
        if (currentUser.role === 'NGO') return <NgoDashboard />;
        return <div>Role not found</div>;
      case 'Learning':
        return <LearningPage />;
      case 'Eco-Tasks':
        return <EcoTasksPage />;
      case 'Leaderboard':
        return <LeaderboardPage />;
      case 'Rewards':
        return <RewardsPage />;
      case 'Impact':
        return <ImpactPage />;
      case 'My Profile':
        return <ProfilePage />;
      case 'Schools':
        return <SchoolsListPage />;
      case 'SchoolPage':
        return <SchoolPage />;
      default:
        // Default to the appropriate dashboard based on role
        if (currentUser.role === 'Student') return <StudentDashboard />;
        if (currentUser.role === 'Teacher') return <TeacherDashboard />;
        if (currentUser.role === 'Admin') return <AdminDashboard />;
        if (currentUser.role === 'NGO') return <NgoDashboard />;
        return <div>Welcome!</div>;
    }
  };

  return (
    <div className="min-h-screen font-sans">
       <AppLayout>
         {showTutorial && <TutorialModal onClose={handleTutorialFinish} />}
         <div key={pageKey} className="animate-fade-in">
            {renderPage()}
         </div>
       </AppLayout>
    </div>
  );
};

export default App;