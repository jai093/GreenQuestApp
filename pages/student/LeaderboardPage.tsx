import React from 'react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { RankIcon } from '../../constants';

const LeaderboardPage: React.FC = () => {
    const { users } = useData();
    const { currentUser } = useAuth();
    const sortedUsers = [...users].filter(u => u.role === 'Student').sort((a,b) => b.ecoPoints - a.ecoPoints);

  return (
    <div>
      <h1 className="text-4xl font-bold text-brown-dark mb-6">Leaderboard</h1>
      <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg overflow-hidden">
        
        {/* Mobile View */}
        <div className="md:hidden space-y-3">
          {sortedUsers.map((user, index) => (
            <div key={user.id} className={`p-4 rounded-lg flex items-center justify-between ${user.id === currentUser?.id ? 'bg-green-light/20 ring-1 ring-green-light' : 'bg-brown-light/20'}`}>
              <div className="flex items-center space-x-4">
                <div className="flex-shrink-0 w-8 text-center">
                  {index < 3 ? (
                     <RankIcon className={`w-6 h-6 mx-auto ${index === 0 ? 'text-blue-light' : index === 1 ? 'text-brown-light' : 'text-brown-dark'}`} />
                  ) : (
                    <span className="font-bold text-lg text-brown-dark">{index + 1}</span>
                  )}
                </div>
                <div>
                  <p className="font-semibold text-brown-dark">{user.name}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="font-bold text-lg text-green-dark">{user.ecoPoints}</p>
                <p className="text-xs text-brown-dark/70">Points</p>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop View */}
        <div className="hidden md:block overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b">
                <th className="p-4 text-sm font-semibold text-brown-dark/70 uppercase">Rank</th>
                <th className="p-4 text-sm font-semibold text-brown-dark/70 uppercase">Student</th>
                <th className="p-4 text-sm font-semibold text-brown-dark/70 uppercase">Eco Points</th>
              </tr>
            </thead>
            <tbody>
              {sortedUsers.map((user, index) => (
                <tr key={user.id} className={`border-b last:border-b-0 ${user.id === currentUser?.id ? 'bg-green-light/20' : ''}`}>
                  <td className="p-4 font-bold text-lg text-brown-dark">
                    <div className="flex items-center space-x-2">
                      <span>{index + 1}</span>
                      {index < 3 && <RankIcon className={`w-5 h-5 ${index === 0 ? 'text-blue-light' : index === 1 ? 'text-brown-light' : 'text-brown-dark'}`} />}
                    </div>
                  </td>
                  <td className="p-4 font-semibold text-brown-dark">{user.name}</td>
                  <td className="p-4 font-bold text-green-dark">{user.ecoPoints}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default LeaderboardPage;