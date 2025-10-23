import React from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { 
  EcoPointsIcon, 
  LevelIcon, 
  CompletedLessonsIcon, 
  TasksSubmittedIcon, 
  RankIcon
} from '../constants';

const StatItem: React.FC<{ icon: React.ReactNode; title: string; value: string | number; color: string }> = ({ icon, title, value, color }) => (
  <div className="flex items-center space-x-3 p-3">
    <div className={`flex-shrink-0 text-white rounded-full p-2 ${color}`}>
      {icon}
    </div>
    <div>
      <p className="font-bold text-xl text-brown-dark">{value}</p>
      <p className="text-sm text-brown-dark/80 font-semibold">{title}</p>
    </div>
  </div>
);

const StatsDashboard: React.FC = () => {
  const { currentUser } = useAuth();
  const { taskSubmissions, lessons, users } = useData();

  if (!currentUser || currentUser.role !== 'Student') return null;

  const userTasks = taskSubmissions.filter(t => t.userId === currentUser.id);
  const approvedTasks = userTasks.filter(t => t.status === 'approved').length;
  const rank = [...users].sort((a,b) => (b.ecoPoints || 0) - (a.ecoPoints || 0)).findIndex(u => u.id === currentUser.id) + 1;
  const completedLessonsCount = Object.keys(currentUser.lessonProgress || {}).length;

  const statsData = [
    { icon: <EcoPointsIcon className="w-6 h-6" />, title: 'Eco Points', value: currentUser.ecoPoints || 0, color: 'bg-green-dark' },
    { icon: <CompletedLessonsIcon className="w-6 h-6" />, title: 'Lessons Done', value: `${completedLessonsCount}/${lessons.length}`, color: 'bg-blue-dark' },
    { icon: <TasksSubmittedIcon className="w-6 h-6" />, title: 'Tasks Approved', value: approvedTasks, color: 'bg-brown-dark' },
    { icon: <RankIcon className="w-6 h-6" />, title: 'Global Rank', value: `#${rank}`, color: 'bg-blue-dark' },
  ];
  
  return (
    <div className="bg-white/80 backdrop-blur-sm p-4 rounded-2xl shadow-lg border border-white/20">
      <h3 className="font-bold text-lg text-green-dark mb-2 px-3">Your Stats</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        {statsData.map((stat) => (
          <StatItem key={stat.title} icon={stat.icon} title={stat.title} value={stat.value} color={stat.color}/>
        ))}
      </div>
    </div>
  );
};

export default StatsDashboard;