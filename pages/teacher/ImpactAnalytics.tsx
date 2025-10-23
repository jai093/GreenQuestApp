import React, { useMemo } from 'react';
import { useData } from '../../contexts/DataContext';

const ImpactCard: React.FC<{ title: string; value: string; icon: string; }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg border flex flex-col justify-between">
        <div>
            <div className={`text-4xl mb-3`}>{icon}</div>
            <p className="text-4xl font-bold text-brown-dark">{value}</p>
            <h3 className="font-semibold text-brown-dark/80">{title}</h3>
        </div>
    </div>
);

const ImpactAnalytics: React.FC = () => {
    const { users, ecoTasks } = useData();

    const impactStats = useMemo(() => {
        const stats = {
            trees: 0,
            waste: 0,
            water: 0,
            energy: 0,
            community: 0
        };

        const completedTaskIds = new Set<number>();
        users
            .filter(u => u.role === 'Student')
            .forEach(u => u.completedTaskIds.forEach(id => completedTaskIds.add(id)));

        completedTaskIds.forEach(taskId => {
            const task = ecoTasks.find(t => t.id === taskId);
            if (task && task.impactType && typeof task.impactValue !== 'undefined') {
                stats[task.impactType] = (stats[task.impactType] || 0) + task.impactValue;
            }
        });

        return stats;
    }, [users, ecoTasks]);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-b-2xl shadow-lg">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center mb-6 gap-3">
                <h3 className="text-xl font-bold text-brown-dark">Cumulative School Impact</h3>
                <button className="bg-brown-dark text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors text-sm">
                    Export Report (Coming Soon)
                </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                <ImpactCard title="Trees Planted" value={impactStats.trees.toLocaleString()} icon="🌳" />
                <ImpactCard title="Waste Recycled (kg)" value={impactStats.waste.toLocaleString()} icon="♻️" />
                <ImpactCard title="Water Saved (liters)" value={impactStats.water.toLocaleString()} icon="💧" />
                <ImpactCard title="Energy Conserved (kWh)" value={impactStats.energy.toLocaleString()} icon="⚡️" />
                <ImpactCard title="Community Actions" value={impactStats.community.toLocaleString()} icon="👥" />
                 <div className="bg-brown-light/20 p-6 rounded-2xl border flex flex-col justify-center text-center">
                     <p className="font-bold text-green-dark">More analytics coming soon!</p>
                     <p className="text-sm text-brown-dark/80 mt-1">Track student engagement, task completion rates, and more.</p>
                 </div>
            </div>
        </div>
    );
};

export default ImpactAnalytics;