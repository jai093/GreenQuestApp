import React, { useState, useMemo } from 'react';
import { EcoTask } from '../contexts/DataContext';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';
import { CheckCircleIcon, UploadIcon, XIcon, BadgeIcon } from '../constants';

interface EcoTaskCardProps {
  task: EcoTask;
}

export const EcoTaskCard: React.FC<EcoTaskCardProps> = ({ task }) => {
  const { currentUser, setLevelUpInfo } = useAuth();
  const { completeEcoTask, addTaskSubmission, taskSubmissions } = useData();
  const [isExpanded, setIsExpanded] = useState(false);
  const [file, setFile] = useState<{ dataUrl: string; type: 'image' | 'video' } | null>(null);

  // State for quiz tasks
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [answers, setAnswers] = useState<(string | null)[]>([]);
  const [showFeedback, setShowFeedback] = useState(false);
  const [quizFailed, setQuizFailed] = useState(false);

  const isCompleted = useMemo(() =>
    currentUser?.completedTaskIds.includes(task.id),
    [currentUser, task.id]
  );

  const isPending = useMemo(() => {
    if (task.type !== 'upload' || isCompleted) return false;
    return taskSubmissions.some(sub =>
      sub.userId === currentUser?.id &&
      sub.taskId === task.id &&
      sub.status === 'pending'
    );
  }, [taskSubmissions, currentUser, task.id, isCompleted, task.type]);

  const handleToggleExpand = () => {
    // Can't expand if completed or pending
    if (isCompleted || isPending) return;
    setIsExpanded(!isExpanded);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile) {
        const reader = new FileReader();
        reader.onloadend = () => {
            setFile({
                dataUrl: reader.result as string,
                type: selectedFile.type.startsWith('image') ? 'image' : 'video'
            });
        };
        reader.readAsDataURL(selectedFile);
    }
  };


  const handleUploadSubmit = () => {
    if (file && currentUser) {
      addTaskSubmission({
        userId: currentUser.id,
        taskId: task.id,
        title: task.title,
        fileUrl: file.dataUrl,
        mediaType: file.type,
      }, setLevelUpInfo);
      setFile(null);
      setIsExpanded(false); // Collapse after submitting
    }
  };

  const handleAnswer = (selectedOption: string) => {
    if (showFeedback) return;
    const newAnswers = [...answers];
    newAnswers[currentQuestionIndex] = selectedOption;
    setAnswers(newAnswers);
    setShowFeedback(true);
  };
  
  const handleRetryQuiz = () => {
    setQuizFailed(false);
    setCurrentQuestionIndex(0);
    setAnswers(Array(task.quiz?.length || 0).fill(null));
    setShowFeedback(false);
  };

  const handleNextQuestion = () => {
    setShowFeedback(false);
    if (task.quiz && currentQuestionIndex < task.quiz.length - 1) {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
    } else {
      // Quiz is finished, check answers and complete
      const correctAnswers = task.quiz?.filter((q, i) => answers[i] === q.correctAnswer).length || 0;
      if (task.quiz && correctAnswers === task.quiz.length && currentUser) {
        completeEcoTask(currentUser.id, task.id, setLevelUpInfo);
        setIsExpanded(false); // Collapse on success
        handleRetryQuiz(); // Reset state for next time
      } else {
        setQuizFailed(true); // Show failure message
      }
    }
  };
  
  const renderQuizContent = () => {
    if (!task.quiz) return null;

    if (quizFailed) {
      return (
        <div className="mt-4 pt-4 border-t text-center">
          <p className="font-semibold text-brown-dark">Some answers were incorrect.</p>
          <button onClick={handleRetryQuiz} className="mt-2 bg-blue-light text-white font-bold py-2 px-4 rounded-lg hover:bg-opacity-80 transition-colors">
            Try Again
          </button>
        </div>
      );
    }

    const question = task.quiz[currentQuestionIndex];
    const userAnswer = answers[currentQuestionIndex];

    return (
      <div className="mt-4 pt-4 border-t">
        {question.imageUrl && <img src={question.imageUrl} alt="Quiz visual" className="w-full h-40 object-cover rounded-lg mb-4" />}
        <h4 className="font-semibold text-lg text-brown-dark">{question.question}</h4>
        <div className="space-y-2 mt-3">
          {question.options.map(option => {
            const isSelected = userAnswer === option;
            const isCorrect = question.correctAnswer === option;
            
            let buttonClass = 'border-brown-light/50 bg-white hover:bg-green-light/20 hover:border-green-dark font-semibold text-brown-dark';
            if (showFeedback) {
                if (isCorrect) buttonClass = 'bg-green-light/30 border-green-dark text-green-dark font-bold';
                else if (isSelected && !isCorrect) buttonClass = 'bg-brown-light/40 border-brown-dark text-brown-dark';
            }

            return (
                <button 
                  key={option}
                  onClick={() => handleAnswer(option)}
                  disabled={showFeedback}
                  className={`w-full text-left p-3 border-2 rounded-lg transition-all duration-200 ${buttonClass}`}
                >
                  {option}
                </button>
            );
          })}
        </div>
         {showFeedback && (
            <button 
                onClick={handleNextQuestion}
                className="mt-4 w-full bg-blue-dark text-white font-bold py-2 px-4 rounded-lg transition-colors duration-300 hover:bg-opacity-80"
            >
              {task.quiz && currentQuestionIndex < task.quiz.length - 1 ? 'Next Question' : 'Finish Quiz'}
            </button>
        )}
      </div>
    );
  }

  const renderUploadContent = () => {
     return (
        <div className="mt-4 pt-4 border-t">
          <label className="block text-sm font-medium text-brown-dark">Upload your proof (image or video):</label>
           
           {!file ? (
             <div className="mt-1 flex justify-center px-6 pt-5 pb-6 border-2 border-brown-light border-dashed rounded-md">
                <div className="space-y-1 text-center">
                <UploadIcon className="mx-auto h-12 w-12 text-brown-dark/50" />
                <div className="flex text-sm text-brown-dark/80">
                    <label htmlFor={`file-upload-${task.id}`} className="relative cursor-pointer bg-white rounded-md font-medium text-green-dark hover:text-opacity-80 focus-within:outline-none">
                    <span>Upload a file</span>
                    <input id={`file-upload-${task.id}`} name="file-upload" type="file" className="sr-only" onChange={handleFileChange} accept="image/*,video/*" />
                    </label>
                    <p className="pl-1">or drag and drop</p>
                </div>
                </div>
            </div>
           ) : (
            <div className="mt-2 relative">
                {file.type === 'image' ? (
                    <img src={file.dataUrl} alt="Preview" className="w-full rounded-lg max-h-60 object-contain border bg-brown-light/20" />
                ) : (
                    <video src={file.dataUrl} controls className="w-full rounded-lg max-h-60 border bg-black" />
                )}
                <button onClick={() => setFile(null)} className="absolute top-2 right-2 bg-black bg-opacity-50 text-white rounded-full p-1 hover:bg-opacity-75">
                    <XIcon className="w-5 h-5" />
                </button>
            </div>
           )}

          <button onClick={handleUploadSubmit} disabled={!file} className="mt-4 w-full bg-gradient-green text-white font-bold py-2 px-4 rounded-lg shadow-md hover:shadow-lg transform hover:-translate-y-0.5 transition-all duration-300 disabled:bg-brown-light disabled:from-brown-light disabled:to-brown-dark disabled:shadow-none disabled:transform-none">Submit Task</button>
        </div>
      );
  }

  const getStatusChip = () => {
    if (isCompleted) {
        return <span className="text-xs font-bold bg-green-light/40 text-green-dark px-2 py-1 rounded-full">Completed</span>;
    }
    if (isPending) {
        return <span className="text-xs font-bold bg-blue-light/20 text-blue-dark px-2 py-1 rounded-full">Pending Review</span>;
    }
    return <span className="text-xs font-bold bg-blue-light/20 text-blue-dark px-2 py-1 rounded-full">{task.points} Points</span>;
  }
  
  return (
    <div className={`bg-white rounded-2xl shadow-md border p-4 transition-all duration-300 ${isPending || isCompleted ? 'bg-brown-light/20' : 'cursor-pointer hover:shadow-lg hover:scale-[1.02]'}`}>
        <div className="flex justify-between items-start" onClick={handleToggleExpand}>
            <div className="flex-1 pr-4">
                <h3 className="font-bold text-lg text-brown-dark">{task.title}</h3>
                <p className="text-sm text-brown-dark/80 mt-1">{task.description}</p>
                {task.badgeAwarded && !isCompleted && !isPending && (
                  <div className="mt-2 inline-flex items-center space-x-2 bg-blue-light/20 text-blue-dark px-2 py-1 rounded-full text-xs font-bold">
                    <BadgeIcon className="w-4 h-4" />
                    <span>REWARD: {task.badgeAwarded} Badge</span>
                  </div>
                )}
            </div>
            <div className="flex flex-col items-end space-y-2 flex-shrink-0">
                {getStatusChip()}
                {!isPending && !isCompleted && (
                    <span className="text-brown-dark/50">
                        <svg className={`w-5 h-5 transition-transform duration-300 ${isExpanded ? 'rotate-180' : ''}`} fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" /></svg>
                    </span>
                )}
            </div>
        </div>
        {isExpanded && !isCompleted && !isPending && (
            <>
                {task.type === 'upload' && renderUploadContent()}
                {task.type === 'quiz' && renderQuizContent()}
            </>
        )}
    </div>
  );
};