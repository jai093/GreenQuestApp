import React from 'react';

interface OnboardingInstructionsModalProps {
  onClose: () => void;
}

const OnboardingInstructionsModal: React.FC<OnboardingInstructionsModalProps> = ({ onClose }) => {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-60 z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md text-center p-8 transform transition-all animate-jump-in">
        <h2 className="text-3xl font-bold font-display text-green-dark">🌿 Welcome to your first Eco-Task!</h2>
        <p className="text-brown-dark mt-4">
          Upload <strong>3 images or videos</strong> as proof of your real-world actions — like planting trees, saving water, or recycling.
        </p>
        <p className="text-brown-dark mt-2">
          Each upload earns you eco-points and brings you closer to <strong>Level 2!</strong>
        </p>
        <p className="text-xs text-brown-dark/50 mt-6 italic">
          Note: This is a demo prototype. Future updates will integrate Gen-AI validation and automated task verification.
        </p>
        
        <div className="mt-8">
          <button
            onClick={onClose}
            className="w-full bg-green-dark text-white font-bold py-3 px-4 rounded-lg hover:bg-opacity-80 transition-colors"
          >
            Let's Begin!
          </button>
        </div>
      </div>
    </div>
  );
};

export default OnboardingInstructionsModal;