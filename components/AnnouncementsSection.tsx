import React from 'react';
import { useData } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';

const staticChallenges = [
    {
      emoji: "🌍",
      title: "This Week's Eco-Challenge",
      description: "Plant 2 saplings with your family and share the moment.",
      bgColor: "bg-green-light/30",
      textColor: "text-green-dark"
    },
    {
      emoji: "♻️",
      title: "Recycling Drive",
      description: "Earn double points for all waste segregation uploads this weekend!",
      bgColor: "bg-blue-light/20",
      textColor: "text-blue-dark"
    }
]

interface CardProps {
    emoji: string;
    title: string;
    description: string;
    bgColor: string;
    textColor: string;
    author?: string;
}

const AnnouncementCard: React.FC<CardProps> = ({emoji, title, description, bgColor, textColor, author}) => (
    <div className={`p-6 rounded-2xl flex items-start space-x-4 ${bgColor} ${textColor} shadow-md`}>
        <div className="text-4xl">{emoji}</div>
        <div>
            <h3 className="font-bold text-lg">{title}</h3>
            <p className="text-md">{description}</p>
            {author && <p className="text-xs font-semibold mt-2 opacity-80">Posted by {author}</p>}
        </div>
    </div>
)

const AnnouncementsSection: React.FC = () => {
    const { announcements } = useData();
    const { currentUser } = useAuth();

    // Filter announcements: show global (no school) and user's school-specific ones
    const relevantAnnouncements = announcements.filter(ann => {
        return !ann.school || ann.school === currentUser?.school;
    });

    // Map dynamic announcements to card props
    const dynamicAnnouncements = relevantAnnouncements.map(ann => ({
        emoji: "📢",
        title: ann.title,
        description: ann.content,
        bgColor: "bg-white",
        textColor: "text-brown-dark",
        author: ann.author,
    }));

    const allItems = [...staticChallenges, ...dynamicAnnouncements];

  return (
    <div className="bg-white p-4 rounded-2xl shadow-md border border-brown-light/30">
        <h3 className="font-bold text-lg text-brown-dark mb-4 px-3">Announcements</h3>
        <div className="space-y-4">
            {allItems.map((item, index) => (
                <div key={index} className={`p-4 rounded-xl flex items-start space-x-3 ${item.bgColor} ${item.textColor}`}>
                    <div className="text-2xl pt-1">{item.emoji}</div>
                    <div>
                        <h4 className="font-bold">{item.title}</h4>
                        <p className="text-sm">{item.description}</p>
                         {item.author && <p className="text-xs font-semibold mt-1 opacity-80">By {item.author}</p>}
                    </div>
                </div>
            ))}
        </div>
    </div>
  );
};

export default AnnouncementsSection;