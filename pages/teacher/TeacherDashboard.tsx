import React, { useState } from 'react';
import { useData, User, Initiative, Post } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import CreateTaskModal from '../../components/CreateTaskModal';
import ImpactAnalytics from './ImpactAnalytics';
import { XCircleIcon, CheckCircleIcon } from '../../constants';
import CreatePostModal from '../../components/CreatePostModal';
import PostCard from '../../components/PostCard';

type Tab = 'Submissions' | 'Task Management' | 'Collaboration Feed' | 'Impact Analytics' | 'Announcements';

const TabButton: React.FC<{ activeTab: Tab; tabName: Tab; setTab: (tab: Tab) => void; count?: number }> = ({ activeTab, tabName, setTab, count }) => (
  <button
    onClick={() => setTab(tabName)}
    className={`flex-1 sm:flex-initial text-center px-4 py-3 text-sm sm:text-base font-bold transition-colors rounded-t-lg ${
      activeTab === tabName
        ? 'border-b-4 border-green-dark text-green-dark'
        : 'text-brown-dark/70 hover:text-green-dark/80'
    }`}
  >
    {tabName} {typeof count !== 'undefined' && <span className="ml-1.5 bg-green-dark text-white text-xs font-bold rounded-full px-2 py-0.5">{count}</span>}
  </button>
);

const SubmissionsManager: React.FC = () => {
    const { taskSubmissions, updateTaskStatus } = useData();
    const [feedback, setFeedback] = useState<{ [key: number]: string }>({});
    const pendingTasks = taskSubmissions.filter(task => task.status === 'pending');

    const handleFeedbackChange = (id: number, text: string) => {
        setFeedback(prev => ({ ...prev, [id]: text }));
    };

    const handleReject = (task: any) => {
        updateTaskStatus(task.id, 'rejected', feedback[task.id] || "No feedback provided.");
    };

    return (
        <div className="bg-white p-4 sm:p-6 rounded-b-2xl shadow-lg">
            {pendingTasks.length > 0 ? (
                <div className="space-y-4">
                    {pendingTasks.map(task => (
                        <div key={task.id} className="p-4 border rounded-lg bg-white flex flex-col md:flex-row justify-between md:items-start gap-4">
                            <div className="flex-grow">
                                <p className="font-bold text-lg text-brown-dark">{task.title} <span className="text-sm font-normal text-brown-dark/70">- by {task.userName}</span></p>
                                {task.fileUrl && (
                                    <div className="mt-2 border rounded-md p-2 bg-brown-light/20 max-w-sm">
                                        <p className="text-sm font-semibold text-brown-dark/80 mb-2">Submission Proof:</p>
                                        {task.mediaType === 'image' ? (
                                            <a href={task.fileUrl} target="_blank" rel="noopener noreferrer"><img src={task.fileUrl} alt="Submission proof" className="max-h-48 w-auto rounded-md border hover:opacity-80" /></a>
                                        ) : task.mediaType === 'video' ? (
                                            <video src={task.fileUrl} controls className="max-h-48 w-auto rounded-md border" />
                                        ) : (
                                            <a href={task.fileUrl} target="_blank" rel="noopener noreferrer" className="text-blue-dark hover:underline">View Submission</a>
                                        )}
                                    </div>
                                )}
                                <textarea
                                    placeholder="Add rejection feedback (optional)..."
                                    value={feedback[task.id] || ''}
                                    onChange={(e) => handleFeedbackChange(task.id, e.target.value)}
                                    className="mt-3 w-full p-2 border rounded-md text-sm focus:ring-green-dark focus:border-green-dark"
                                    rows={2}
                                />
                            </div>
                            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 flex-shrink-0 w-full sm:w-auto">
                                <button
                                    onClick={() => updateTaskStatus(task.id, 'approved')}
                                    className="bg-gradient-green text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2">
                                    <CheckCircleIcon className="w-5 h-5"/> Approve
                                </button>
                                <button
                                    onClick={() => handleReject(task)}
                                    className="bg-brown-dark text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 w-full sm:w-auto flex items-center justify-center gap-2">
                                    <XCircleIcon className="w-5 h-5"/> Reject
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <p className="text-center text-brown-dark/80 py-8">No pending submissions. Great job!</p>
            )}
        </div>
    );
};

const TaskManager: React.FC<{ onOpenModal: () => void }> = ({ onOpenModal }) => {
    const { ecoTasks } = useData();

    return (
        <div className="bg-white p-4 sm:p-6 rounded-b-2xl shadow-lg">
            <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-brown-dark">Existing Tasks ({ecoTasks.length})</h3>
                <button onClick={onOpenModal} className="bg-gradient-green text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                    + Create New Task
                </button>
            </div>
            <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
                {ecoTasks.map(task => (
                    <div key={task.id} className="bg-brown-light/20 p-3 rounded-lg border">
                        <h4 className="font-semibold text-brown-dark break-words">{task.title}</h4>
                        <p className="text-sm text-brown-dark/80 break-words">{task.description}</p>
                        <div className="flex items-center space-x-4 mt-2 text-xs font-semibold">
                            <span>POINTS: <span className="font-bold text-green-dark">{task.points}</span></span>
                            <span>LEVEL REQ: <span className="font-bold text-green-dark">{task.requiredLevel}</span></span>
                            {task.badgeAwarded && <span>BADGE: <span className="font-bold text-blue-dark">{task.badgeAwarded}</span></span>}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

const AnnouncementManager: React.FC = () => {
    const { announcements, addAnnouncement } = useData();
    const { currentUser } = useAuth();
    const [title, setTitle] = useState('');
    const [content, setContent] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!title.trim() || !content.trim() || !currentUser) return;
        addAnnouncement({ title, content }, currentUser);
        setTitle('');
        setContent('');
    };

    return (
        <div className="bg-white p-4 sm:p-6 rounded-b-2xl shadow-lg">
            <form onSubmit={handleSubmit} className="mb-6 p-4 border rounded-lg bg-brown-light/20">
                <h3 className="text-xl font-bold text-brown-dark mb-3">Create New Announcement</h3>
                {currentUser?.school && <p className="text-sm text-brown-dark/80 mb-2 font-semibold">This will be posted to: {currentUser.school}</p>}
                <div className="space-y-3">
                    <input
                        type="text"
                        placeholder="Announcement Title (e.g., Earth Day Campaign!)"
                        value={title}
                        onChange={e => setTitle(e.target.value)}
                        className="w-full p-2 border rounded-md focus:ring-green-dark focus:border-green-dark"
                        required
                    />
                    <textarea
                        placeholder="Content (e.g., Join us for a school-wide clean-up drive this Saturday...)"
                        value={content}
                        onChange={e => setContent(e.target.value)}
                        className="w-full p-2 border rounded-md focus:ring-green-dark focus:border-green-dark"
                        rows={4}
                        required
                    />
                </div>
                <button type="submit" className="mt-3 bg-gradient-blue text-white font-bold py-2 px-5 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                    Post Announcement
                </button>
            </form>

            <div>
                <h3 className="text-xl font-bold text-brown-dark mb-3">Posted Announcements</h3>
                <div className="space-y-3 max-h-[40vh] overflow-y-auto pr-2">
                    {announcements.length > 0 ? announcements.map(ann => (
                        <div key={ann.id} className="bg-white p-3 rounded-lg border">
                            <h4 className="font-semibold text-brown-dark">{ann.title}</h4>
                            <p className="text-sm text-brown-dark/80 whitespace-pre-wrap">{ann.content}</p>
                            <p className="text-xs text-brown-dark/50 mt-2">{new Date(ann.timestamp).toLocaleString()} {ann.school && `- For ${ann.school}`}</p>
                        </div>
                    )) : <p className="text-center text-brown-dark/70 py-4">No announcements posted yet.</p>}
                </div>
            </div>
        </div>
    );
};

const CollaborationFeed: React.FC<{ onPostForInitiative: (initiative: Initiative) => void; onPost: () => void; }> = ({ onPostForInitiative, onPost }) => {
    const { initiatives, posts } = useData();
    const { currentUser } = useAuth();
    if (!currentUser) return null;

    const mySchoolPosts = posts.filter(p => p.authorRole === 'Teacher' && p.school === currentUser.school);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-b-2xl shadow-lg space-y-8">
            <div>
                <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold text-brown-dark">NGO Initiatives</h3>
                    <button onClick={onPost} className="bg-gradient-green text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300">
                        + Create School Post
                    </button>
                </div>
                 <div className="space-y-4 max-h-[60vh] overflow-y-auto pr-2">
                    {initiatives.length > 0 ? initiatives.map(initiative => (
                        <div key={initiative.id} className="p-4 border rounded-lg bg-blue-light/10">
                            <div className="flex flex-col sm:flex-row justify-between sm:items-start gap-3">
                            <div>
                                    <p className="font-bold text-lg text-blue-dark">{initiative.title}</p>
                                    <p className="text-xs font-semibold text-blue-dark/70">From: {initiative.ngoName}</p>
                                    <p className="text-sm text-brown-dark mt-2 whitespace-pre-wrap">{initiative.content}</p>
                            </div>
                            <div className="flex-shrink-0">
                                    <button
                                        onClick={() => onPostForInitiative(initiative)}
                                        className="bg-blue-dark text-white font-semibold py-2 px-4 rounded-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 text-sm"
                                    >
                                        Post Update for This
                                    </button>
                            </div>
                            </div>
                        </div>
                    )) : (
                        <p className="text-center text-brown-dark/80 py-8">No initiatives from NGOs are available right now.</p>
                    )}
                </div>
            </div>
            <div className="border-t pt-8">
                <h3 className="text-xl font-bold text-brown-dark mb-4">Your School's Posts</h3>
                <div className="space-y-6">
                    {mySchoolPosts.length > 0 ? mySchoolPosts.map(post => (
                        <PostCard key={post.id} post={post} />
                    )) : (
                        <p className="text-center text-brown-dark/80 py-8">You haven't posted any updates for your school yet.</p>
                    )}
                </div>
            </div>
        </div>
    );
};


const TeacherDashboard: React.FC = () => {
    const { taskSubmissions } = useData();
    const [activeTab, setActiveTab] = useState<Tab>('Submissions');
    const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
    const [isPostModalOpen, setIsPostModalOpen] = useState(false);
    const [taggedInitiative, setTaggedInitiative] = useState<Initiative | null>(null);

    const pendingCount = taskSubmissions.filter(t => t.status === 'pending').length;

    const handleOpenPostModal = (initiative: Initiative | null = null) => {
        setTaggedInitiative(initiative);
        setIsPostModalOpen(true);
    };

    const handleClosePostModal = () => {
        setIsPostModalOpen(false);
        setTaggedInitiative(null);
    };

    const renderContent = () => {
        switch (activeTab) {
            case 'Submissions':
                return <SubmissionsManager />;
            case 'Task Management':
                return <TaskManager onOpenModal={() => setIsTaskModalOpen(true)} />;
            case 'Collaboration Feed':
                return <CollaborationFeed onPost={() => handleOpenPostModal()} onPostForInitiative={(i) => handleOpenPostModal(i)} />;
            case 'Impact Analytics':
                return <ImpactAnalytics />;
            case 'Announcements':
                return <AnnouncementManager />;
            default:
                return null;
        }
    };

    return (
        <div className="space-y-8 text-brown-dark">
             <CreateTaskModal 
                isOpen={isTaskModalOpen} 
                onClose={() => setIsTaskModalOpen(false)} 
            />
            <CreatePostModal
                isOpen={isPostModalOpen}
                onClose={handleClosePostModal}
                postType="TeacherUpdate"
                taggedInitiative={taggedInitiative}
            />
            <section>
                <h1 className="text-4xl font-bold text-green-dark mb-2">Teacher Dashboard</h1>
                <p className="text-lg text-brown-dark/80">Manage tasks, review submissions, and track impact.</p>
            </section>
      
            <section>
                <div className="flex flex-wrap border-b border-brown-light/50">
                    <TabButton activeTab={activeTab} tabName="Submissions" setTab={setActiveTab} count={pendingCount} />
                    <TabButton activeTab={activeTab} tabName="Task Management" setTab={setActiveTab} />
                    <TabButton activeTab={activeTab} tabName="Collaboration Feed" setTab={setActiveTab} />
                    <TabButton activeTab={activeTab} tabName="Impact Analytics" setTab={setActiveTab} />
                    <TabButton activeTab={activeTab} tabName="Announcements" setTab={setActiveTab} />
                </div>
                {renderContent()}
            </section>
        </div>
    );
};

export default TeacherDashboard;