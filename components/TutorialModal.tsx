import React, { useState } from 'react';

interface TutorialModalProps {
  onClose: () => void;
}

const STEPS = [
  {
    title: "Welcome to your GreenQuest!",
    text: "This is your dashboard, the heart of your GreenQuest journey. Let's take a quick tour.",
    highlight: null,
  },
  {
    title: "Explore Your Journey",
    text: "Use the navigation menu to find Learning modules, Eco-Task challenges, and check the Leaderboard.",
    highlight: "sidebar",
  },
  {
    title: "Watch Your Impact Grow",
    text: "Your XP bar (on larger screens) shows your progress. Earn points by completing tasks!",
    highlight: "xp-bar",
  },
  {
    title: "Your Eco-Stats",
    text: "Here you can see your stats, badges, and announcements. Stay updated on your progress!",
    highlight: "stats",
  },
  {
    title: "Your Quest Awaits!",
    text: "You're all set! Complete your first Eco-Task to start earning points and making a difference.",
    highlight: null,
  },
];

const TutorialModal: React.FC<TutorialModalProps> = ({ onClose }) => {
    const [stepIndex, setStepIndex] = useState(0);
    const currentStep = STEPS[stepIndex];

    const handleNext = () => {
        if (stepIndex < STEPS.length - 1) {
            setStepIndex(stepIndex + 1);
        } else {
            onClose();
        }
    };
    
    return (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center">
            <div className="relative w-full h-full">
                {/* Highlight Elements */}
                <div className={`hidden lg:block absolute top-20 left-4 w-64 h-auto rounded-2xl border-4 border-blue-light shadow-[0_0_30px_10px_rgba(79,195,247,0.5)] transition-opacity duration-300 ${currentStep.highlight === 'sidebar' ? 'opacity-100' : 'opacity-0'}`}></div>
                <div className={`hidden md:block absolute top-[72px] left-1/2 -translate-x-1/2 w-1/3 h-5 rounded-full border-4 border-blue-light shadow-[0_0_30px_10px_rgba(79,195,247,0.5)] transition-opacity duration-300 ${currentStep.highlight === 'xp-bar' ? 'opacity-100' : 'opacity-0'}`}></div>
                <div className={`hidden lg:block absolute top-20 right-4 w-72 h-auto rounded-2xl border-4 border-blue-light shadow-[0_0_30px_10px_rgba(79,195,247,0.5)] transition-opacity duration-300 ${currentStep.highlight === 'stats' ? 'opacity-100' : 'opacity-0'}`}></div>


                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-2xl shadow-xl w-full max-w-sm text-center p-6 animate-jump-in">
                    <h2 className="text-2xl font-bold font-display text-green-dark">{currentStep.title}</h2>
                    <p className="text-brown-dark my-4">{currentStep.text}</p>
                    <div className="flex justify-center space-x-2 my-4">
                        {STEPS.map((_, index) => (
                            <div key={index} className={`w-2 h-2 rounded-full transition-colors ${index === stepIndex ? 'bg-green-dark' : 'bg-brown-light'}`}></div>
                        ))}
                    </div>
                     <button
                        onClick={handleNext}
                        className="w-full bg-green-dark text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-80 transition-colors"
                    >
                       {stepIndex === STEPS.length - 1 ? "Begin Journey 🌱" : "Next"}
                    </button>
                </div>
            </div>
        </div>
    );
};

export default TutorialModal;