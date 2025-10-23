import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import StatsDashboard from '../../components/StatsDashboard';
import EcoAvatar from '../../components/EcoAvatar';
import BadgeShowcase from '../../components/BadgeShowcase';
import { LEVEL_THRESHOLDS, useData } from '../../contexts/DataContext';
import PostCard from '../../components/PostCard';
import CreatePostModal from '../../components/CreatePostModal';
import { UserCircleIcon } from '../../constants';

const PlayerCard: React.FC = () => {
  const { currentUser } = useAuth();
  if (!currentUser) return null;

  const currentLevelNum = parseInt(currentUser.level.split(' ')[1]);
  const pointsForCurrentLevel = LEVEL_THRESHOLDS[currentLevelNum] || 0;
  const pointsForNextLevel = LEVEL_THRESHOLDS[currentLevelNum + 1] || (pointsForCurrentLevel + 100);
  const levelProgress = ((currentUser.ecoPoints - pointsForCurrentLevel) / (pointsForNextLevel - pointsForCurrentLevel)) * 100;

  return (
    <div className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg border border-white/20 text-center">
      <EcoAvatar level={currentUser.level} className="w-24 h-24 mx-auto mb-4" />
      <h2 className="text-2xl font-bold text-green-dark">{currentUser.name}</h2>
      <p className="font-semibold text-brown-dark">{currentUser.level}</p>
      <div className="mt-4">
        <div className="flex justify-between text-xs font-bold text-brown-dark/80 mb-1">
          <span>{currentUser.ecoPoints} XP</span>
          <span>Next Level: {pointsForNextLevel} XP</span>
        </div>
        <div className="w-full bg-green-light/40 rounded-full h-4 border border-white">
          <div
            className="bg-gradient-blue h-full rounded-full transition-all duration-500"
            style={{ width: `${Math.min(levelProgress, 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};

const CreatePostTrigger: React.FC<{ onClick: () => void }> = ({ onClick }) => {
  const { currentUser } = useAuth();
  return (
    <div className="bg-white p-4 rounded-2xl shadow-lg border">
      <div className="flex items-center space-x-3">
        <UserCircleIcon className="w-12 h-12 text-brown-light" />
        <button
          onClick={onClick}
          className="flex-grow bg-brown-light/40 hover:bg-brown-light/80 text-left text-brown-dark/80 font-semibold rounded-full py-3 px-4 transition-colors"
        >
          Share your eco-action...
        </button>
      </div>
    </div>
  );
};

const StudentDashboard: React.FC = () => {
  const [isPostModalOpen, setIsPostModalOpen] = useState(false);
  const { posts } = useData();
  const studentPosts = posts.filter(p => p.authorRole === 'Student');

  return (
    <>
      <CreatePostModal
        isOpen={isPostModalOpen}
        onClose={() => setIsPostModalOpen(false)}
        postType="Student"
      />
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left/Top Column for Gamified Elements */}
        <div className="lg:col-span-5 space-y-6">
          <PlayerCard />
          <StatsDashboard />
          <BadgeShowcase />
        </div>

        {/* Right/Bottom Column for Student Feed */}
        <div className="lg:col-span-7 space-y-6">
          <CreatePostTrigger onClick={() => setIsPostModalOpen(true)} />
          {studentPosts.map(post => (
            <PostCard key={post.id} post={post} />
          ))}
          {studentPosts.length === 0 && (
            <div className="text-center py-12 bg-white/60 rounded-2xl shadow-md border">
              <p className="text-brown-dark/70 font-semibold">The student feed is empty.</p>
              <p className="text-brown-dark/50 mt-1">Be the first to share your eco-actions!</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
};

export default StudentDashboard;