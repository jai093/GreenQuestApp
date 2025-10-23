import React, { useState, useEffect } from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { UploadIcon } from '../../constants';
import OnboardingInstructionsModal from '../../components/OnboardingInstructionsModal';

const OnboardingPage: React.FC = () => {
    const { currentUser, updateCurrentUser, setShowVideoSplash } = useAuth();
    const [uploads, setUploads] = useState<File[]>([]);
    const [showInstructions, setShowInstructions] = useState(false);

    useEffect(() => {
        // Show the instructional modal on the first render
        setShowInstructions(true);
    }, []);

    const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
        if (e.target.files && uploads.length < 3) {
            setUploads(prev => [...prev, e.target.files![0]]);
        }
    };
    
    const handleCompleteOnboarding = () => {
        if (currentUser && uploads.length === 3) {
            const updatedUser = {
                ...currentUser, 
                onboardingComplete: true, 
                ecoPoints: 100, // Award 100 points for completing onboarding
                level: 'Level 1',
                completedTaskIds: [], // Initialize completed tasks
            };
            updateCurrentUser(updatedUser);
            setShowVideoSplash(true);
        }
    }

  return (
    <>
    {showInstructions && <OnboardingInstructionsModal onClose={() => setShowInstructions(false)} />}
    <div className="min-h-screen bg-brown-light flex items-center justify-center p-4">
      <div className="max-w-2xl w-full bg-white rounded-2xl shadow-xl p-8 text-center animate-jump-in">
        <span role="img" aria-label="rocket" className="text-6xl">🚀</span>
        <h1 className="text-3xl md:text-4xl font-bold font-display text-green-dark mt-4">Welcome to GreenQuest, {currentUser?.name}!</h1>
        <p className="text-brown-dark mt-2">To unlock your journey, you must first prove your commitment. Upload proof of 3 eco-actions to begin.</p>
        
        <div className="my-8">
            <h2 className="font-semibold text-lg mb-2 text-brown-dark">Your Onboarding Progress</h2>
            <div className="w-full bg-brown-light/50 rounded-full h-4 overflow-hidden">
                <div className="bg-blue-light h-4 rounded-full transition-all duration-500" style={{width: `${(uploads.length/3) * 100}%`}}></div>
            </div>
            <p className="mt-2 text-brown-dark/80 font-semibold">{uploads.length} / 3 Tasks Uploaded</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-center">
            {[0, 1, 2].map(index => (
                <div key={index} className="border-2 border-dashed border-brown-light rounded-lg p-6 bg-white">
                    {uploads[index] ? (
                        <div className="text-green-dark">
                            <svg className="w-12 h-12 mx-auto" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd"></path></svg>
                            <p className="mt-2 text-sm font-semibold truncate">{uploads[index].name}</p>
                        </div>
                    ) : (
                         <label className="cursor-pointer">
                            <UploadIcon className="w-12 h-12 mx-auto text-brown-dark/50" />
                            <p className="mt-2 text-sm text-brown-dark/70">Upload Proof</p>
                            <input type="file" accept="video/*,image/*" className="hidden" onChange={handleFileUpload} />
                        </label>
                    )}
                </div>
            ))}
        </div>

        {uploads.length === 3 && (
            <div className="mt-8">
                <p className="text-lg font-semibold text-green-dark">You're all set!</p>
                <button 
                    onClick={handleCompleteOnboarding}
                    className="mt-2 bg-green-dark text-white font-bold py-3 px-8 rounded-full shadow-lg hover:bg-opacity-80 transform hover:scale-105 transition-all duration-300 animate-pulse-slow">
                    Unlock GreenQuest!
                </button>
            </div>
        )}
      </div>
    </div>
    </>
  );
};

export default OnboardingPage;