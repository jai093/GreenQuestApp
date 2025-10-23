import React from 'react';

interface VideoSplashScreenProps {
    onFinish: () => void;
}

const VideoSplashScreen: React.FC<VideoSplashScreenProps> = ({ onFinish }) => {
    const videoId = 'KV1sXJ5-mf0';

    return (
        <div className="fixed inset-0 bg-black z-50 overflow-hidden">
            {/* 
              This iframe is styled to act as a full-screen background video.
              Autoplay is attempted with sound and controls enabled. If blocked by the browser,
              the controls will allow the user to manually play the video.
            */}
            <iframe
                className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-w-[177.77vh] min-h-[100vh] transform -translate-x-1/2 -translate-y-1/2"
                src={`https://www.youtube.com/embed/${videoId}?autoplay=1&controls=1&rel=0`}
                title="GreenQuest Introduction"
                frameBorder="0"
                allow="autoplay; encrypted-media; picture-in-picture"
                allowFullScreen
            ></iframe>
            
            {/* 
              Overlay for the button. pointer-events-none allows clicks to pass through to the video,
              while the button itself has pointer-events: 'auto' to remain clickable.
            */}
            <div className="absolute inset-0 z-10 flex flex-col items-center justify-end w-full h-full pb-20 bg-gradient-to-t from-black/60 via-black/30 to-transparent pointer-events-none">
                <button
                    onClick={onFinish}
                    style={{ pointerEvents: 'auto' }}
                    className="bg-green-light text-green-dark font-bold py-3 px-8 rounded-full shadow-lg ring-2 ring-white/50 hover:bg-white transform hover:scale-105 transition-all duration-300 animate-pulse"
                >
                    Continue to Dashboard
                </button>
            </div>
        </div>
    );
};

export default VideoSplashScreen;