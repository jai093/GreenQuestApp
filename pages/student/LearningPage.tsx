import React, { useState, useMemo } from 'react';
import { useData, Lesson } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { CheckCircleIcon } from '../../constants';
import LessonPlayer from './LessonPlayer'; 

const LessonCard: React.FC<{ lesson: Lesson; onSelect: () => void; isUnlocked: boolean; isCompleted: boolean; }> = ({ lesson, onSelect, isUnlocked, isCompleted }) => (
  <div 
    className={`bg-white rounded-2xl shadow-lg transition-all duration-300 flex flex-col md:flex-row items-center overflow-hidden border ${isUnlocked ? 'hover:shadow-xl hover:border-green-dark cursor-pointer' : 'opacity-60'}`}
    onClick={isUnlocked ? onSelect : undefined}
  >
    <div className="w-full md:w-1/3 h-48 md:h-full relative">
      <img 
        src={`https://img.youtube.com/vi/${lesson.youtubeVideoId}/mqdefault.jpg`} 
        alt={lesson.title}
        className="w-full h-full object-cover"
      />
      {isCompleted && (
        <div className="absolute top-2 right-2 bg-white/80 p-1 rounded-full">
          <CheckCircleIcon className="w-8 h-8 text-green-dark"/>
        </div>
      )}
    </div>
    <div className="p-6 w-full md:w-2/3">
      <p className="text-sm font-semibold text-green-dark">{lesson.category}</p>
      <h3 className="text-2xl font-bold text-brown-dark mt-1">{lesson.title}</h3>
      <p className="text-brown-dark/80 mt-2 text-sm">{lesson.description}</p>
      <div className="flex items-center justify-between mt-4">
        <span className="text-sm font-semibold text-brown-dark/70">{lesson.duration} min watch</span>
        <button 
          onClick={onSelect}
          disabled={!isUnlocked}
          className="bg-gradient-blue text-white font-bold py-2 px-6 rounded-full shadow-md hover:shadow-lg transform hover:scale-105 transition-all duration-300 disabled:from-brown-light disabled:to-brown-dark disabled:cursor-not-allowed disabled:shadow-none disabled:transform-none"
        >
          {isCompleted ? 'Review' : 'Start'}
        </button>
      </div>
    </div>
  </div>
);

const CategoryAccordion: React.FC<{
  category: string;
  lessons: Lesson[];
  completedLessonIds: number[];
  onSelectLesson: (lesson: Lesson) => void;
}> = ({ category, lessons, completedLessonIds, onSelectLesson }) => {
    const [isOpen, setIsOpen] = useState(false);
    
    const completedInCategory = lessons.filter(l => completedLessonIds.includes(l.id)).length;
    const progressPercentage = lessons.length > 0 ? (completedInCategory / lessons.length) * 100 : 0;

    return (
        <div className="bg-white rounded-2xl shadow-md border border-brown-light/30 overflow-hidden">
            <button 
                onClick={() => setIsOpen(!isOpen)}
                className="w-full p-4 text-left flex justify-between items-center hover:bg-brown-light/20 transition-colors"
                aria-expanded={isOpen}
            >
                <div>
                    <h3 className="text-xl font-bold text-brown-dark">{category}</h3>
                    <p className="text-sm text-brown-dark/70 font-semibold">{completedInCategory} / {lessons.length} Completed</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className="w-24 bg-brown-light/40 rounded-full h-2.5 hidden sm:block">
                        <div className="bg-green-dark h-2.5 rounded-full" style={{ width: `${progressPercentage}%` }}></div>
                    </div>
                    <svg className={`w-6 h-6 text-brown-dark/70 transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                </div>
            </button>
            {isOpen && (
                <div className="p-4 bg-brown-light/20 border-t space-y-4">
                    {lessons.map((lesson, index) => {
                        const isCompleted = completedLessonIds.includes(lesson.id);
                        const previousLesson = lessons[index-1];
                        const isPreviousCompleted = previousLesson ? completedLessonIds.includes(previousLesson.id) : true;
                        const isUnlocked = index === 0 || isPreviousCompleted;
                        
                        return (
                          <LessonCard 
                            key={lesson.id}
                            lesson={lesson}
                            onSelect={() => onSelectLesson(lesson)}
                            isUnlocked={isUnlocked}
                            isCompleted={isCompleted}
                          />
                        );
                    })}
                </div>
            )}
        </div>
    );
};


const LearningPage: React.FC = () => {
  const { lessons } = useData();
  const { currentUser } = useAuth();
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const completedLessonIds = useMemo(() => 
    Object.entries(currentUser?.lessonProgress || {})
      // FIX: Add type assertion because TypeScript infers `p` as `unknown` due to the `|| {}`.
      .filter(([, p]) => (p as { score: number }).score >= 70)
      .map(([lessonId]) => parseInt(lessonId)),
    [currentUser]
  );
  
  const lessonsByCategory = useMemo(() => {
    return lessons.reduce((acc, lesson) => {
        const category = lesson.category || 'General';
        if (!acc[category]) {
            acc[category] = [];
        }
        acc[category].push(lesson);
        return acc;
    }, {} as Record<string, Lesson[]>);
  }, [lessons]);

  const handleExitLesson = () => {
    setSelectedLesson(null);
  };

  if (selectedLesson) {
    return <LessonPlayer lesson={selectedLesson} onExit={handleExitLesson} />;
  }

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-4xl font-bold text-green-dark mb-2">Learning Modules</h1>
        <p className="text-lg text-brown-dark/80">Complete lessons in each module to unlock new ones, pass quizzes, and earn Eco-Points!</p>
      </div>

      <div className="space-y-4">
        {Object.entries(lessonsByCategory).map(([category, categoryLessons]) => (
          <CategoryAccordion 
            key={category}
            category={category}
            lessons={categoryLessons}
            completedLessonIds={completedLessonIds}
            onSelectLesson={setSelectedLesson}
          />
        ))}
      </div>
    </div>
  );
};

export default LearningPage;