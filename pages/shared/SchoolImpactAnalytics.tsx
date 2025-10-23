import React, { useMemo } from 'react';
import { useData } from '../../contexts/DataContext';

const ImpactCard: React.FC<{ title: string; value: string; icon: string; }> = ({ title, value, icon }) => (
    <div className="bg-brown-light/20 p-4 rounded-xl border flex flex-col items-center text-center">
        <div className="text-4xl mb-2">{icon}</div>
        <p className="text-3xl font-bold text-brown-dark">{value}</p>
        <h3 className="font-semibold text-brown-dark/80 text-sm mt-1">{title}</h3>
    </div>
);

interface SchoolImpactAnalyticsProps {
    schoolName: string;
}

const SchoolImpactAnalytics: React.FC<SchoolImpactAnalyticsProps> = ({ schoolName }) => {
    const { users, ecoTasks } = useData();

    const impactStats = useMemo(() => {
        const stats = { trees: 0, waste: 0, water: 0, energy: 0, community: 0 };
        
        const schoolUsers = users.filter(u => u.school === schoolName && u.role === 'Student');

        const completedTaskIds = new Set<number>();
        schoolUsers.forEach(u => u.completedTaskIds.forEach(id => completedTaskIds.add(id)));

        completedTaskIds.forEach(taskId => {
            const task = ecoTasks.find(t => t.id === taskId);
            if (task && task.impactType && typeof task.impactValue !== 'undefined') {
                stats[task.impactType] = (stats[task.impactType] || 0) + task.impactValue;
            }
        });

        return stats;
    }, [users, ecoTasks, schoolName]);

    return (
        <div className="bg-white p-4 sm:p-6 rounded-2xl shadow-lg">
            <h3 className="text-2xl font-bold text-brown-dark/90 mb-4">Our Collective Impact</h3>
            <div className="grid grid-cols-2 lg:grid-cols-3 gap-4">
                <ImpactCard title="Trees Planted" value={impactStats.trees.toLocaleString()} icon="🌳" />
                <ImpactCard title="Waste Recycled (kg)" value={impactStats.waste.toLocaleString()} icon="♻️" />
                <ImpactCard title="Water Saved (liters)" value={impactStats.water.toLocaleString()} icon="💧" />
                <ImpactCard title="Energy Conserved (kWh)" value={impactStats.energy.toLocaleString()} icon="⚡️" />
                <ImpactCard title="Community Actions" value={impactStats.community.toLocaleString()} icon="👥" />
            </div>
        </div>
    );
};

export default SchoolImpactAnalytics;