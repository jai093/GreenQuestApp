import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData, Initiative } from '../../contexts/DataContext';
import PostCard from '../../components/PostCard';
import CreateInitiativeModal from '../../components/CreateCampaignModal';

const NgoInitiatives: React.FC<{ initiatives: Initiative[] }> = ({ initiatives }) => {
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold text-brown-dark mb-4">Your Initiatives</h3>
            <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                {initiatives.length > 0 ? initiatives.map(initiative => (
                    <div key={initiative.id} className="bg-blue-light/10 p-4 rounded-lg border border-blue-light/30">
                        <h4 className="font-bold text-blue-dark">{initiative.title}</h4>
                        <p className="text-sm text-blue-dark/80 mt-1 whitespace-pre-wrap">{initiative.content}</p>
                        <p className="text-xs text-blue-dark/60 mt-2">{new Date(initiative.timestamp).toLocaleDateString()}</p>
                    </div>
                )) : (
                    <p className="text-brown-dark/70 text-center py-4">You haven't created any initiatives yet.</p>
                )}
            </div>
        </div>
    );
}

const NgoDashboard: React.FC = () => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { posts, initiatives } = useData();
  const { currentUser } = useAuth();
  
  if (!currentUser) return null;

  const teacherPosts = posts.filter(post => post.authorRole === 'Teacher');
  const sortedPosts = [...teacherPosts].sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());

  const myInitiatives = initiatives.filter(c => c.ngoId === currentUser.id);

  return (
    <div className="space-y-8 text-brown-dark">
      <section>
          <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                  <h1 className="text-4xl font-bold text-green-dark">NGO Dashboard</h1>
                  <p className="text-lg text-brown-dark/80 mt-1">Welcome, {currentUser.name}!</p>
              </div>
              <button onClick={() => setIsModalOpen(true)} className="bg-gradient-green text-white font-bold py-3 px-6 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                  + Create Initiative
              </button>
          </div>
      </section>

      <NgoInitiatives initiatives={myInitiatives} />

      <div className="border-t pt-8">
        <h2 className="text-3xl font-bold text-green-dark mb-6">Live Teacher Feed</h2>
      </div>

      <div className="space-y-6">
        {sortedPosts.map(post => (
          <PostCard key={post.id} post={post} />
        ))}
         {sortedPosts.length === 0 && (
          <div className="text-center py-12 bg-white rounded-2xl shadow-md border">
            <p className="text-brown-dark/70 font-semibold">No teacher posts on the platform yet.</p>
          </div>
        )}
      </div>

      <CreateInitiativeModal isOpen={isModalOpen} onClose={() => setIsModalOpen(false)} />
    </div>
  );
};

export default NgoDashboard;