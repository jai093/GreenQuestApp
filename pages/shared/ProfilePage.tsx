import React, { useState } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { UserCircleIcon, BadgeIcon } from '../../constants';

const ProfilePage: React.FC = () => {
  const { currentUser, updateCurrentUser } = useAuth();
  const [schoolInput, setSchoolInput] = useState(currentUser?.school || '');
  const [isEditingSchool, setIsEditingSchool] = useState(false);

  if (!currentUser) return null;

  const handleSchoolSave = () => {
    if (!currentUser) return;
    updateCurrentUser({ ...currentUser, school: schoolInput.trim() });
    setIsEditingSchool(false);
  }

  return (
    <div>
      <h1 className="text-4xl font-bold text-brown-dark mb-8">My Profile</h1>
      <div className="bg-white p-8 rounded-2xl shadow-lg">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="flex-shrink-0">
              <UserCircleIcon className="w-32 h-32 text-brown-light"/>
          </div>
          <div className="flex-grow text-center md:text-left">
              <h2 className="text-3xl font-bold text-brown-dark">{currentUser.name}</h2>
              <p className="text-lg text-brown-dark/70">{currentUser.email}</p>
              <p className="mt-2 inline-block bg-green-light/30 text-green-dark font-semibold px-3 py-1 rounded-full">{currentUser.role}</p>
              
              <div className="mt-4">
                <p className="text-sm font-medium text-brown-dark/70">School/College</p>
                {!isEditingSchool ? (
                  <div className="flex items-center gap-2">
                    <p className="text-lg text-brown-dark">{currentUser.school || 'Not specified'}</p>
                    <button onClick={() => setIsEditingSchool(true)} className="text-sm text-blue-dark hover:underline">Edit</button>
                  </div>
                ) : (
                  <div className="flex items-center gap-2 mt-1">
                    <input 
                      type="text"
                      value={schoolInput}
                      onChange={(e) => setSchoolInput(e.target.value)}
                      className="block w-full max-w-xs px-3 py-2 border border-brown-light rounded-md shadow-sm focus:outline-none focus:ring-green-light focus:border-green-dark"
                      placeholder="Enter school name"
                    />
                    <button onClick={handleSchoolSave} className="bg-green-dark text-white font-bold py-2 px-4 rounded-md hover:bg-opacity-80">Save</button>
                    <button onClick={() => setIsEditingSchool(false)} className="text-brown-dark hover:text-brown-dark/80">Cancel</button>
                  </div>
                )}
              </div>

              <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-4">
                  <div>
                      <p className="text-sm text-brown-dark/70">Eco Points</p>
                      <p className="text-2xl font-bold text-green-dark">{currentUser.ecoPoints}</p>
                  </div>
                   <div>
                      <p className="text-sm text-brown-dark/70">Current Level</p>
                      <p className="text-2xl font-bold text-green-dark">{currentUser.level}</p>
                  </div>
              </div>
          </div>
        </div>

        {currentUser.badges.length > 0 && (
          <div className="mt-8 border-t pt-6">
            <h3 className="text-2xl font-bold text-brown-dark mb-4">My Badges</h3>
            <div className="flex flex-wrap gap-4">
              {currentUser.badges.map(badge => (
                <div key={badge.level} className="flex items-center space-x-3 bg-brown-light/30 p-3 rounded-lg">
                  <BadgeIcon className="w-8 h-8 text-blue-light" />
                  <div>
                    <p className="font-bold text-brown-dark">{badge.name}</p>
                    <p className="text-sm text-brown-dark/70">Achieved at Level {badge.level}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;