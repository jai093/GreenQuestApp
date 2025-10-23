import React, { useState, useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { RankIcon, SearchIcon } from '../../constants';

const SchoolsListPage: React.FC = () => {
    const { schools } = useData();
    const { setPage, setViewingSchool } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');

    const filteredSchools = useMemo(() => {
        return schools.filter(school => 
            school.name.toLowerCase().includes(searchTerm.toLowerCase())
        );
    }, [schools, searchTerm]);

    const handleSchoolClick = (schoolName: string) => {
        setViewingSchool(schoolName);
        setPage('SchoolPage');
    };

    return (
        <div className="space-y-8">
            <div>
                <h1 className="text-4xl font-bold text-brown-dark mb-2">School Communities</h1>
                <p className="text-lg text-brown-dark/80">Find your school, see its impact, and join the community!</p>
            </div>
            
            <div className="relative">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <SearchIcon className="h-5 w-5 text-brown-dark/50" />
                </div>
                <input
                  className="block w-full bg-white border border-brown-light/50 rounded-md py-3 pl-10 pr-3 text-sm placeholder-brown-dark/60 focus:outline-none focus:border-green-dark focus:ring-green-dark"
                  placeholder="Search for a school..."
                  type="search"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
            </div>

            <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
                <h2 className="text-2xl font-bold text-brown-dark mb-4">Schools Leaderboard</h2>
                <div className="space-y-3">
                    {filteredSchools.length > 0 ? filteredSchools.map((school, index) => (
                        <div key={school.name} onClick={() => handleSchoolClick(school.name)} className="p-4 rounded-lg flex items-center justify-between bg-brown-light/20 hover:bg-green-light/20 cursor-pointer transition-colors">
                            <div className="flex items-center space-x-4">
                                <div className="flex-shrink-0 w-8 text-center">
                                    {index < 3 && searchTerm.length === 0 ? (
                                        <RankIcon className={`w-6 h-6 mx-auto ${index === 0 ? 'text-blue-light' : index === 1 ? 'text-brown-light' : 'text-brown-dark'}`} />
                                    ) : (
                                        <span className="font-bold text-lg text-brown-dark">{index + 1}</span>
                                    )}
                                </div>
                                <div>
                                    <p className="font-semibold text-brown-dark text-lg">{school.name}</p>
                                    <p className="text-sm text-brown-dark/70">{school.userCount} member{school.userCount === 1 ? '' : 's'}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className="font-bold text-xl text-green-dark">{school.totalPoints}</p>
                                <p className="text-xs text-brown-dark/70">Total Points</p>
                            </div>
                        </div>
                    )) : (
                        <p className="text-center text-brown-dark/80 py-8">No schools found. Be the first to add yours from your profile!</p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default SchoolsListPage;