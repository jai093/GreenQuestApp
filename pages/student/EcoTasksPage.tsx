import React from 'react';
// FIX: Import EcoTask to properly type the tasksByLevel object.
import { useData, EcoTask } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { EcoTaskCard } from '../../components/EcoTaskCard';

const EcoTasksPage: React.FC = () => {
    const { ecoTasks } = useData();
    const { currentUser } = useAuth();
    
    if (!currentUser) return null;

    const currentLevelNum = parseInt(currentUser.level.split(' ')[1]);

    // Group tasks by level
    // FIX: Provide a specific type for the accumulator to help TypeScript infer the correct type for `tasks`.
    const tasksByLevel = ecoTasks.reduce((acc, task) => {
        const level = task.requiredLevel;
        if (!acc[level]) {
            acc[level] = [];
        }
        acc[level].push(task);
        return acc;
    }, {} as Record<number, EcoTask[]>);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-forest-green mb-2">Eco-Tasks & Challenges</h1>
        <p className="text-lg text-gray-600">Complete real-world tasks to earn points and level up!</p>
      </div>

      <div className="space-y-12">
        {/* FIX: Explicitly type the destructured `tasks` parameter as `EcoTask[]` to resolve type inference issues. */}
        {Object.entries(tasksByLevel).sort(([a], [b]) => parseInt(a) - parseInt(b)).map(([level, tasks]: [string, EcoTask[]]) => {
            const levelNum = parseInt(level);
            const isUnlocked = currentLevelNum >= levelNum;
            const completedTasksCount = tasks.filter(t => currentUser.completedTaskIds.includes(t.id)).length;

            return (
                <section key={level}>
                    <div className={`mb-4 p-4 rounded-lg flex flex-col sm:flex-row justify-between sm:items-center text-center sm:text-left gap-2 ${isUnlocked ? 'bg-forest-green text-white shadow-lg' : 'bg-gray-200 text-gray-500'}`}>
                        <div>
                            <h2 className="text-2xl font-bold">Level {level} Tasks</h2>
                            {!isUnlocked && <p className="text-sm font-semibold">(Locked)</p>}
                        </div>
                        {isUnlocked && <span className="font-bold">{completedTasksCount} / {tasks.length} Completed</span>}
                    </div>
                    <div className={`grid grid-cols-1 gap-4 ${!isUnlocked ? 'opacity-50 pointer-events-none' : ''}`}>
                        {tasks.map(task => (
                            <EcoTaskCard key={task.id} task={task} />
                        ))}
                    </div>
                </section>
            );
        })}
      </div>
    </div>
  );
};

export default EcoTasksPage;