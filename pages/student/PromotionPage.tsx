import React from 'react';

interface PromotionPageProps {
    onFinish: () => void;
}

const PromotionPage: React.FC<PromotionPageProps> = ({ onFinish }) => {
    return (
        <div className="min-h-screen bg-green-dark flex items-center justify-center p-4 overflow-hidden">
            <style>
                {`
                    @keyframes grow {
                        0% { transform: scale(0); opacity: 0; }
                        70% { transform: scale(1.1); opacity: 1; }
                        100% { transform: scale(1); opacity: 1; }
                    }
                    .animate-grow {
                        animation: grow 1.5s cubic-bezier(0.175, 0.885, 0.32, 1.275) forwards;
                    }
                `}
            </style>
            <div className="text-center text-white">
                <div className="animate-grow" style={{ animationDelay: '0.2s' }}>
                    <span role="img" aria-label="sapling" className="text-8xl">🌱</span>
                </div>
                <h1 
                    className="text-3xl md:text-5xl font-bold font-display mt-6 animate-grow"
                    style={{ animationDelay: '0.8s' }}
                >
                    Congratulations!
                </h1>
                <p 
                    className="text-lg md:text-xl mt-4 max-w-xl animate-grow"
                    style={{ animationDelay: '1.2s' }}
                >
                    You’ve completed your first eco-mission and earned your first <span className="font-bold text-green-light">100 Eco-Points</span>! Keep learning, acting, and climbing the levels!
                </p>
                
                <button 
                    onClick={onFinish}
                    className="mt-12 bg-white text-green-dark font-bold py-3 px-8 rounded-full shadow-lg hover:bg-opacity-90 transform hover:scale-105 transition-all duration-300 animate-grow"
                    style={{ animationDelay: '1.8s' }}
                >
                    Let's Go!
                </button>
            </div>
        </div>
    );
};

export default PromotionPage;