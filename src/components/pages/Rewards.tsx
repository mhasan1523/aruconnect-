import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { Trophy, Gift, Star, Award } from 'lucide-react';
import { Button } from '../ui/button';

interface RewardsProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function Rewards({ onNavigate, userMode, onLogout }: RewardsProps) {
  const availableRewards = [
    { name: "10% Off Next Order", points: 500, icon: Gift },
    { name: "Premium Support", points: 1000, icon: Star },
    { name: "Featured Creator Badge", points: 1500, icon: Award },
    { name: "Priority Processing", points: 2000, icon: Trophy },
  ];

  const rewardHistory = [
    { reward: "5% Discount Coupon", date: "Feb 1, 2026", points: 250 },
    { reward: "Free Consultation", date: "Jan 20, 2026", points: 500 },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="rewards" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Rewards</h1>

          {/* Points Dashboard */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="bg-gradient-to-r from-green-500 to-green-600 border-2 border-green-400 rounded-lg p-8 mb-8 shadow-lg shadow-green-500/30"
          >
            <div className="flex items-center justify-between">
              <div>
                <h2 className="text-white text-lg mb-2">Your Reward Points</h2>
                <p className="text-5xl font-bold text-black">1,240</p>
                <p className="text-black mt-2">Keep earning to unlock more rewards!</p>
              </div>
              <Trophy className="h-24 w-24 text-black opacity-20" />
            </div>
          </motion.div>

          {/* Prize Draw Status */}
          {userMode === 'guest' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-yellow-50 border-2 border-yellow-400 rounded-lg p-6 mb-8"
            >
              <div className="flex items-center gap-4">
                <div className="flex-1">
                  <h3 className="font-bold text-yellow-900 mb-2">Prize Draw Restricted</h3>
                  <p className="text-yellow-800 text-sm">
                    Guest users cannot enter prize draws. Sign up and verify your identity to participate!
                  </p>
                </div>
                <Button className="bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
                  Sign Up Now
                </Button>
              </div>
            </motion.div>
          )}

          {userMode === 'verified' && (
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 mb-8 shadow-lg shadow-green-500/20"
            >
              <h3 className="font-bold text-black mb-4">Current Prize Draw</h3>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-700 mb-2">Monthly Grand Prize: $500 Platform Credit</p>
                  <p className="text-sm text-gray-600">Your entries: 3 • Draw date: Feb 28, 2026</p>
                </div>
                <Button className="bg-green-500 hover:bg-green-600 text-black font-bold">
                  Enter Draw (100 pts)
                </Button>
              </div>
            </motion.div>
          )}

          {/* Available Rewards */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mb-8"
          >
            <h2 className="text-2xl font-bold text-white mb-6">Available Rewards</h2>
            <div className="grid grid-cols-2 gap-6">
              {availableRewards.map((reward, index) => {
                const Icon = reward.icon;
                return (
                  <div
                    key={index}
                    className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
                  >
                    <div className="flex items-center gap-4 mb-4">
                      <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center">
                        <Icon className="h-6 w-6 text-green-500" />
                      </div>
                      <div className="flex-1">
                        <h3 className="font-bold text-black">{reward.name}</h3>
                        <p className="text-sm text-gray-600">{reward.points} points</p>
                      </div>
                    </div>
                    <Button 
                      className="w-full bg-green-500 hover:bg-green-600 text-black font-bold"
                      disabled={userMode === 'guest'}
                    >
                      {userMode === 'guest' ? 'Sign Up Required' : 'Redeem'}
                    </Button>
                  </div>
                );
              })}
            </div>
          </motion.div>

          {/* Reward History */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
          >
            <h2 className="text-2xl font-bold text-black mb-6">Reward History</h2>
            {rewardHistory.length > 0 ? (
              <div className="space-y-4">
                {rewardHistory.map((item, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg"
                  >
                    <div>
                      <h3 className="font-bold text-black">{item.reward}</h3>
                      <p className="text-sm text-gray-600">{item.date}</p>
                    </div>
                    <span className="text-green-500 font-bold">-{item.points} pts</span>
                  </div>
                ))}
              </div>
            ) : (
              <p className="text-gray-500 text-center py-8">No reward history yet</p>
            )}
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
