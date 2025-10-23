import React, { useState, useEffect, useMemo } from 'react';
import { Lesson } from '../../contexts/DataContext';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { CheckCircleIcon, XCircleIcon } from '../../constants';

interface LessonPlayerProps {
  lesson: Lesson;
  onExit: () => void;
}

type View = 'video' | 'quiz' | 'results';

const LessonPlayer: React.FC<LessonPlayerProps> = ({ lesson, onExit }) => {
  const [view, setView] = useState<View>('video');
  const [videoWatched, setVideoWatched] = useState(false);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>(Array(lesson.quiz.length).fill(null));
  const [showFeedback, setShowFeedback] = useState(false);

  // FIX: The completeLesson function requires setLevelUpInfo, which can be retrieved from useAuth.
  const { currentUser, setLevelUpInfo } = useAuth();
  const { completeLesson } = useData();

  useEffect(() => {
    // For development/testing, let's unlock the quiz immediately.
    // In production, you would use the timeout.
    setVideoWatched(true); 
    /*
    const timer = setTimeout(() => {
      setVideoWatched(true);
    }, lesson.duration * 60 * 1000); // Convert minutes to milliseconds
    return () => clearTimeout(timer);
    */
  }, [lesson.duration]);

  const handleAnswer = (selectedOption: string) => {
    if (showFeedback) return;
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    if (currentQuestionIndex < lesson.quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      setView('results');
    }
  };

  const score = useMemo(() => {
    return answers.reduce((correctCount, answer, index) => {
      if (answer === lesson.quiz[index].correctAnswer) {
        return correctCount + 1;
      }
      return correctCount;
    }, 0);
  }, [answers, lesson.quiz]);

  const handleFinishQuiz = () => {
    if (currentUser) {
        const scorePercentage = (score / lesson.quiz.length) * 100;
        const pointsEarned = scorePercentage >= 70 ? 5 : 0;
        // Only update progress if it's a new attempt or a better score
        const existingProgress = currentUser.lessonProgress?.[lesson.id];
        if (!existingProgress || scorePercentage > existingProgress.score) {
          // FIX: The completeLesson function was missing its 5th argument, setLevelUpInfo.
          completeLesson(currentUser.id, lesson.id, scorePercentage, pointsEarned, setLevelUpInfo);
        }
    }
    onExit();
  }

  const renderVideoView = () => (
    <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-4xl mx-auto">
      <div className="aspect-w-16 aspect-h-9 mb-4 bg-black rounded-lg">
        <iframe
          src={`https://www.youtube.com/embed/${lesson.youtubeVideoId}?autoplay=1`}
          title={lesson.title}
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="w-full h-full rounded-lg"
          style={{aspectRatio: "16/9"}}
        ></iframe>
      </div>
      <h2 className="text-2xl font-bold text-brown-dark">{lesson.title}</h2>
      <p className="text-brown-dark/80 mt-2">{lesson.description}</p>
      <div className="mt-6 text-right">
        <button 
            onClick={() => setView('quiz')}
            disabled={!videoWatched}
            className="bg-green-dark text-white font-bold py-2 px-6 rounded-full transition-colors duration-300 disabled:bg-brown-light disabled:cursor-not-allowed hover:bg-opacity-80"
        >
          {videoWatched ? 'Start Quiz' : `Quiz unlocks after video`}
        </button>
      </div>
    </div>
  );
  
  const renderQuizView = () => {
    const question = lesson.quiz[currentQuestionIndex];
    const userAnswer = answers[currentQuestionIndex];
    
    return (
        <div className="bg-white p-6 rounded-2xl shadow-lg w-full max-w-2xl mx-auto">
            <p className="font-semibold text-brown-dark/70">Question {currentQuestionIndex + 1} of {lesson.quiz.length}</p>
            <h2 className="text-2xl font-bold text-brown-dark my-4">{question.question}</h2>
            <div className="space-y-3">
                {question.options.map(option => {
                    const isSelected = userAnswer === option;
                    const isCorrect = question.correctAnswer === option;
                    
                    let buttonClass = 'border-brown-light/50 hover:bg-brown-light/20';
                    if (showFeedback) {
                        if (isCorrect) buttonClass = 'bg-green-light/30 border-green-dark text-green-dark font-bold';
                        else if (isSelected && !isCorrect) buttonClass = 'bg-brown-light/40 border-brown-dark text-brown-dark';
                    }

                    return (
                        <button 
                            key={option}
                            onClick={() => handleAnswer(option)}
                            disabled={showFeedback}
                            className={`w-full text-left p-4 border-2 rounded-lg transition-colors ${buttonClass}`}
                        >
                            {option}
                        </button>
                    );
                })}
            </div>
            {showFeedback && (
                 <button 
                    onClick={handleNextQuestion}
                    className="mt-6 w-full bg-blue-dark text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 hover:bg-opacity-80"
                >
                  {currentQuestionIndex < lesson.quiz.length - 1 ? 'Next Question' : 'View Results'}
                </button>
            )}
        </div>
    );
  };

  const renderResultsView = () => {
      const scorePercentage = Math.round((score / lesson.quiz.length) * 100);
      const passed = scorePercentage >= 70;

      return (
           <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md mx-auto text-center">
                <h2 className="text-3xl font-bold text-brown-dark">Quiz Complete!</h2>
                {passed ? (
                    <CheckCircleIcon className="w-24 h-24 text-green-dark mx-auto my-4"/>
                ) : (
                    <XCircleIcon className="w-24 h-24 text-brown-dark mx-auto my-4"/>
                )}
                <p className="text-lg text-brown-dark/80">You scored:</p>
                <p className={`text-6xl font-bold my-2 ${passed ? 'text-green-dark' : 'text-brown-dark'}`}>
                    {scorePercentage}%
                </p>
                <p className="font-semibold text-brown-dark">({score} / {lesson.quiz.length} correct)</p>
                
                {passed ? (
                     <p className="mt-4 text-lg font-semibold text-green-dark">+5 Eco-Points Earned!</p>
                ) : (
                    <p className="mt-4 text-lg font-semibold text-brown-dark">You need 70% to pass. Please try again!</p>
                )}

                <div className="mt-8 flex items-center space-x-4">
                     {!passed && (
                         <button 
                            onClick={() => {
                                setCurrentQuestionIndex(0);
                                setAnswers(Array(lesson.quiz.length).fill(null));
                                setShowFeedback(false);
                                setView('quiz');
                            }}
                            className="flex-1 bg-brown-light text-brown-dark font-bold py-3 px-6 rounded-lg transition-colors duration-300 hover:bg-opacity-80"
                        >
                            Retry Quiz
                        </button>
                     )}
                     <button 
                        onClick={handleFinishQuiz}
                        className="flex-1 bg-green-dark text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300 hover:bg-opacity-80"
                    >
                        Back to Lessons
                    </button>
                </div>
            </div>
      )
  };

  return (
    <div>
        <button onClick={onExit} className="mb-4 font-semibold text-green-dark hover:underline">
            &larr; Back to All Lessons
        </button>
      {view === 'video' && renderVideoView()}
      {view === 'quiz' && renderQuizView()}
      {view === 'results' && renderResultsView()}
    </div>
  );
};

export default LessonPlayer;