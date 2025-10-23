import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { BuildingLibraryIcon, UserCircleIcon } from '../../constants';
import SchoolImpactAnalytics from './SchoolImpactAnalytics';

const SchoolPage: React.FC = () => {
    const { viewingSchool, currentUser, updateCurrentUser, setPage } = useAuth();
    const { users, announcements } = useData();

    if (!viewingSchool || !currentUser) {
        return (
            <div className="text-center p-8">
                <p className="text-lg text-brown-dark/80">School not found. Please go back and select a school.</p>
                <button onClick={() => setPage('Schools')} className="mt-4 bg-green-dark text-white font-bold py-2 px-6 rounded-full">Go to Schools</button>
            </div>
        );
    }
    
    const schoolUsers = users.filter(u => u.school === viewingSchool);
    const schoolAnnouncements = announcements.filter(a => a.school === viewingSchool);
    const isFollowing = currentUser.school === viewingSchool;

    const handleFollowToggle = () => {
        const newSchool = isFollowing ? undefined : viewingSchool;
        updateCurrentUser({ ...currentUser, school: newSchool });
    };

    return (
        <div className="space-y-8">
            {/* Header */}
            <div className="bg-white p-6 rounded-2xl shadow-lg">
                <div className="flex flex-col sm:flex-row justify-between items-start gap-4">
                    <div>
                        <div className="flex items-center gap-4">
                            <BuildingLibraryIcon className="w-12 h-12 text-green-dark" />
                            <div>
                                <h1 className="text-4xl font-bold text-brown-dark">{viewingSchool}</h1>
                                <p className="text-brown-dark/70 font-semibold">{schoolUsers.length} Member{schoolUsers.length === 1 ? '' : 's'}</p>
                            </div>
                        </div>
                    </div>
                    <button 
                        onClick={handleFollowToggle}
                        className={`font-bold py-2 px-6 rounded-full transition-colors duration-300 w-full sm:w-auto ${
                            isFollowing 
                            ? 'bg-green-dark text-white hover:bg-opacity-80' 
                            : 'bg-blue-dark text-white hover:bg-opacity-80'
                        }`}
                    >
                        {isFollowing ? 'Following' : 'Follow'}
                    </button>
                </div>
            </div>

            {/* Main Content Sections */}
            <div className="space-y-8">
                 <SchoolImpactAnalytics schoolName={viewingSchool} />
                
                <div className="bg-white p-6 rounded-2xl shadow-lg">
                     <h3 className="text-2xl font-bold text-brown-dark/90 mb-4">Announcements</h3>
                     <div className="space-y-4 max-h-96 overflow-y-auto pr-2">
                        {schoolAnnouncements.length > 0 ? schoolAnnouncements.map(ann => (
                            <div key={ann.id} className="bg-blue-light/10 p-4 rounded-lg border border-blue-light/30">
                                <h4 className="font-bold text-blue-dark">{ann.title}</h4>
                                <p className="text-sm text-blue-dark/80 mt-1 whitespace-pre-wrap">{ann.content}</p>
                                <p className="text-xs text-blue-dark/60 mt-2">By {ann.author} - {new Date(ann.timestamp).toLocaleDateString()}</p>
                            </div>
                        )) : (
                            <p className="text-brown-dark/70">No announcements for this school yet.</p>
                        )}
                     </div>
                </div>

                <div className="bg-white p-6 rounded-2xl shadow-lg">
                     <h3 className="text-2xl font-bold text-brown-dark/90 mb-4">Members ({schoolUsers.length})</h3>
                     <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-h-96 overflow-y-auto pr-2">
                         {schoolUsers.map(user => (
                            <div key={user.id} className="flex items-center space-x-3 bg-brown-light/20 p-3 rounded-lg border">
                                <UserCircleIcon className="w-10 h-10 text-brown-light flex-shrink-0" />
                                <div>
                                    <p className="font-semibold text-brown-dark">{user.name}</p>
                                    <p className="text-sm text-brown-dark/70">{user.role}</p>
                                </div>
                            </div>
                         ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default SchoolPage;