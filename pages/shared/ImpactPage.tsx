import React, { useMemo } from 'react';
import { useData } from '../../contexts/DataContext';
import { RankIcon } from '../../constants';

// --- Reusable Components for this Page ---

const ImpactCard: React.FC<{ title: string; value: string; icon: string; }> = ({ title, value, icon }) => (
    <div className="bg-white p-6 rounded-2xl shadow-lg border flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300">
        <div>
            <div className="text-4xl sm:text-5xl mb-3">{icon}</div>
            <p className="text-4xl sm:text-5xl font-bold text-brown-dark">{value}</p>
            <h3 className="font-semibold text-brown-dark/80 mt-1">{title}</h3>
        </div>
    </div>
);

const SDGCard: React.FC<{ icon: string; title: string; description: string; color: string }> = ({ icon, title, description, color }) => (
    <div className="bg-white p-5 rounded-xl shadow-md border hover:border-green-light transition-colors">
        <div className={`text-4xl font-bold mb-2 ${color}`}>{icon}</div>
        <h4 className="font-bold text-brown-dark">{title}</h4>
        <p className="text-sm text-brown-dark/80 mt-1">{description}</p>
    </div>
);


// --- Main Impact Page ---

// FIX: Add interface for impact stats to provide type information for Object.values
interface ImpactStat {
    value: number;
    label: string;
    unit: string;
    icon: string;
}

const ImpactPage: React.FC = () => {
    const { users, ecoTasks, schools } = useData();

    const { impactStats, totalImpactValue } = useMemo(() => {
        // FIX: Type stats object to ensure Object.values returns a typed array
        const stats: Record<'trees' | 'waste' | 'water' | 'energy' | 'community', ImpactStat> = {
            trees: { value: 0, label: 'Trees Planted', unit: '', icon: '🌳' },
            waste: { value: 0, label: 'Waste Recycled', unit: 'kg', icon: '♻️' },
            water: { value: 0, label: 'Water Saved', unit: 'liters', icon: '💧' },
            energy: { value: 0, label: 'Energy Conserved', unit: 'kWh', icon: '⚡️' },
            community: { value: 0, label: 'Community Actions', unit: '', icon: '👥' },
        };

        const completedTaskIds = new Set<number>();
        users
            .filter(u => u.role === 'Student')
            .forEach(u => u.completedTaskIds.forEach(id => completedTaskIds.add(id)));

        completedTaskIds.forEach(taskId => {
            const task = ecoTasks.find(t => t.id === taskId);
            if (task && task.impactType && typeof task.impactValue !== 'undefined') {
                stats[task.impactType].value += task.impactValue;
            }
        });
        
        const totalImpactValue = Object.values(stats).reduce((sum, stat) => sum + stat.value, 0);

        return { impactStats: stats, totalImpactValue };
    }, [users, ecoTasks]);

    const statsToDisplay = ['Trees Planted', 'Community Actions'];

  return (
    <div className="space-y-12">
        <section>
            <h1 className="text-3xl sm:text-4xl font-bold text-brown-dark mb-2">Our Collective Impact</h1>
            <p className="text-md sm:text-lg text-brown-dark/80">Tracking our journey towards a greener planet, one action at a time.</p>
        </section>

      {/* Main Stats Grid */}
        <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {/* FIX: Cast result of Object.values to ImpactStat[] to provide type information to subsequent methods. */}
            {(Object.values(impactStats) as ImpactStat[]).filter(stat => statsToDisplay.includes(stat.label)).map(stat => (
                 <ImpactCard 
                    key={stat.label}
                    title={`${stat.label} ${stat.unit ? `(${stat.unit})` : ''}`} 
                    value={stat.value.toLocaleString()} 
                    icon={stat.icon} />
            ))}
            <div className="bg-green-dark p-6 rounded-2xl shadow-lg border flex flex-col justify-center text-center text-white hover:shadow-xl hover:-translate-y-1 transition-all duration-300 md:col-span-2 lg:col-span-2">
                <div className="text-4xl sm:text-5xl mb-3">🌍</div>
                <p className="text-4xl sm:text-5xl font-bold">SDG Aligned</p>
                <h3 className="font-semibold text-green-light mt-1">Actions for Global Goals</h3>
            </div>
        </section>

        {/* Charts & Leaderboards */}
        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-2xl font-bold text-brown-dark mb-6">Impact Contribution</h3>
                <div className="space-y-4">
                    {/* FIX: Cast result of Object.values to ImpactStat[] to provide type information to subsequent methods. */}
                    {(Object.values(impactStats) as ImpactStat[]).filter(stat => ['Trees Planted', 'Community Actions'].includes(stat.label)).map(stat => {
                        const percentage = totalImpactValue > 0 ? (stat.value / totalImpactValue) * 100 : 0;
                        return (
                            <div key={stat.label}>
                                <div className="flex justify-between items-center mb-1">
                                    <span className="font-semibold text-brown-dark">{stat.icon} {stat.label}</span>
                                    <span className="text-sm font-bold text-brown-dark/80">{stat.value.toLocaleString()} {stat.unit}</span>
                                </div>
                                <div className="w-full bg-brown-light/50 rounded-full h-4">
                                    <div 
                                        className="bg-green-light h-4 rounded-full" 
                                        style={{ width: `${percentage}%` }}
                                        title={`${percentage.toFixed(1)}%`}
                                    ></div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow-lg border">
                <h3 className="text-2xl font-bold text-brown-dark mb-4">Top Schools</h3>
                 <div className="space-y-3">
                    {schools.slice(0, 5).map((school, index) => (
                        <div key={school.name} className="p-3 rounded-lg flex items-center justify-between bg-brown-light/20 border">
                            <div className="flex items-center space-x-3">
                                <div className="flex-shrink-0 w-8 text-center">
                                    <RankIcon className={`w-5 h-5 mx-auto ${index === 0 ? 'text-blue-light' : index === 1 ? 'text-brown-light' : 'text-brown-dark'}`} />
                                </div>
                                <div>
                                    <p className="font-semibold text-brown-dark">{school.name}</p>
                                </div>
                            </div>
                            <p className="font-bold text-lg text-green-dark">{school.totalPoints.toLocaleString()}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>

        {/* SDG Alignment */}
        <section className="bg-white p-6 rounded-2xl shadow-lg border">
            <h3 className="text-2xl font-bold text-brown-dark mb-1">Aligning with Global Goals</h3>
            <p className="text-brown-dark/80 mb-6">Our actions contribute to the UN Sustainable Development Goals (SDGs) and align with NEP 2020's focus on experiential learning.</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                <SDGCard icon="13" title="Climate Action" description="Planting trees and conserving energy directly combat climate change and its impacts." color="text-green-dark" />
                <SDGCard icon="12" title="Responsible Consumption" description="Recycling waste and reducing plastic use promotes sustainable consumption patterns." color="text-brown-dark" />
                <SDGCard icon="11" title="Sustainable Communities" description="Community clean-ups and local greening projects make our cities more sustainable." color="text-green-dark" />
                <SDGCard icon="4" title="Quality Education" description="Providing hands-on environmental education that fosters real-world problem-solving skills." color="text-blue-dark" />
            </div>
        </section>
    </div>
  );
};

export default ImpactPage;