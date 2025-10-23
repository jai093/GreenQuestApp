import React from 'react';
import { useAuth } from '../../contexts/AuthContext';
import { useData } from '../../contexts/DataContext';
import { Reward } from '../../data/seed';
import { RewardsIcon, EcoPointsIcon, BadgeIcon, TicketIcon, DocumentTextIcon, CheckCircleIcon } from '../../constants';

// --- Reusable Components for this Page ---

const ICON_MAP = {
    BadgeIcon: (props: any) => <BadgeIcon {...props} />,
    TicketIcon: (props: any) => <TicketIcon {...props} />,
    DocumentTextIcon: (props: any) => <DocumentTextIcon {...props} />,
};

const RewardCard: React.FC<{ reward: Reward }> = ({ reward }) => {
    const { currentUser, updateCurrentUser } = useAuth();
    const { redeemReward } = useData();

    if (!currentUser) return null;

    const hasRedeemed = currentUser.redeemedRewardIds.includes(reward.id);
    const canAfford = currentUser.ecoPoints >= reward.points;

    const handleRedeem = () => {
        if (canAfford && !hasRedeemed) {
            const success = redeemReward(currentUser.id, reward.id);
            if (success) {
                // Manually trigger a re-render of current user in auth context
                // This is a simple way to reflect point changes immediately
                const updatedUser = { 
                    ...currentUser, 
                    ecoPoints: currentUser.ecoPoints - reward.points,
                    redeemedRewardIds: [...currentUser.redeemedRewardIds, reward.id]
                };
                updateCurrentUser(updatedUser);
            } else {
                alert("Redemption failed. Please try again.");
            }
        }
    };
    
    const IconComponent = ICON_MAP[reward.icon];

    let buttonContent;
    let buttonClasses;

    if (hasRedeemed) {
        buttonContent = <><CheckCircleIcon className="w-5 h-5 mr-2" /> Redeemed</>;
        buttonClasses = 'bg-green-light/30 text-green-dark cursor-default';
    } else if (canAfford) {
        buttonContent = 'Redeem Now';
        buttonClasses = 'bg-gradient-blue text-white font-bold shadow-md hover:shadow-lg transform hover:scale-105 transition-all';
    } else {
        buttonContent = 'Not Enough Points';
        buttonClasses = 'bg-brown-light/50 text-brown-dark/70 cursor-not-allowed';
    }

    return (
        <div className="bg-white rounded-2xl shadow-lg border flex flex-col justify-between overflow-hidden transition-transform hover:scale-[1.02] duration-300">
            <div className="p-6">
                <div className="flex items-center space-x-4">
                    <div className="bg-green-dark p-3 rounded-lg">
                        <IconComponent className="w-8 h-8 text-white" />
                    </div>
                    <div>
                        <h3 className="text-xl font-bold text-brown-dark">{reward.title}</h3>
                    </div>
                </div>
                <p className="text-brown-dark/80 mt-3 text-sm">{reward.description}</p>
            </div>
            <div className="bg-brown-light/20 px-6 py-4 border-t">
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div className="flex items-center font-bold text-green-dark text-lg">
                        <EcoPointsIcon className="w-6 h-6 mr-2" />
                        <span>{reward.points} Points</span>
                    </div>
                     <button
                        onClick={handleRedeem}
                        disabled={!canAfford || hasRedeemed}
                        className={`py-2 px-4 rounded-full w-full sm:w-auto flex items-center justify-center ${buttonClasses}`}
                    >
                        {buttonContent}
                    </button>
                </div>
            </div>
        </div>
    );
};

const RedeemedItem: React.FC<{ reward: Reward }> = ({ reward }) => {
    const IconComponent = ICON_MAP[reward.icon];
    return (
        <div className="bg-white p-4 rounded-xl border flex items-center space-x-4">
            <IconComponent className="w-8 h-8 text-green-dark flex-shrink-0" />
            <div>
                 <h4 className="font-semibold text-brown-dark">{reward.title}</h4>
                 <p className="text-xs text-brown-dark/70">{reward.description}</p>
            </div>
        </div>
    );
};


// --- Main Rewards Page ---

const RewardsPage: React.FC = () => {
    const { currentUser } = useAuth();
    const { rewards } = useData();

    if (!currentUser) return null;

    const availableRewards = rewards.filter(r => !currentUser.redeemedRewardIds.includes(r.id));
    const redeemedRewards = rewards.filter(r => currentUser.redeemedRewardIds.includes(r.id));


    return (
        <div className="space-y-12">
            <section>
                <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
                    <div>
                        <h1 className="text-4xl font-bold text-brown-dark">Rewards Store</h1>
                        <p className="text-lg text-brown-dark/80 mt-1">Redeem your hard-earned points!</p>
                    </div>
                    <div className="bg-blue-light/20 border-2 border-blue-dark/20 text-blue-dark font-bold text-lg px-6 py-3 rounded-full text-center flex items-center justify-center space-x-2">
                        <EcoPointsIcon className="w-6 h-6"/>
                        <span>Your Points: {currentUser.ecoPoints.toLocaleString()}</span>
                    </div>
                </div>
            </section>

            <section>
                 <h2 className="text-3xl font-bold text-brown-dark/90 mb-6">Available Rewards</h2>
                 {availableRewards.length > 0 ? (
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {availableRewards.map(reward => <RewardCard key={reward.id} reward={reward} />)}
                    </div>
                 ) : (
                    <div className="text-center py-12 bg-brown-light/20 rounded-2xl">
                        <p className="text-brown-dark/70 font-semibold">You've redeemed all available rewards!</p>
                        <p className="text-brown-dark/50 mt-1">Check back soon for new items.</p>
                    </div>
                 )}
            </section>
            
            {redeemedRewards.length > 0 && (
                 <section>
                    <h2 className="text-3xl font-bold text-brown-dark/90 mb-6">My Redeemed Rewards</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {redeemedRewards.map(reward => <RedeemedItem key={reward.id} reward={reward} />)}
                    </div>
                 </section>
            )}
        </div>
    );
};

export default RewardsPage;