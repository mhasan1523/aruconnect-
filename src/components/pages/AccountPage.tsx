import { motion } from 'motion/react';
import { PageType } from '../../App';
import { User, Briefcase, Heart, ThumbsDown, Ticket } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';
import { useState } from 'react';

interface AccountPageProps {
  onNavigate: (page: PageType) => void;
  isVerified: boolean;
  isLoggedIn?: boolean;
  onSignOut?: () => void;
}

export function AccountPage({ onNavigate, isVerified, isLoggedIn = true, onSignOut }: AccountPageProps) {
  const [profileMode, setProfileMode] = useState<'personal' | 'business'>('personal');

  // Show login prompt if not logged in
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen pt-24 md:pt-28 pb-8 flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="w-full max-w-md text-center"
        >
          <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-8 shadow-premium">
            <div className="w-16 h-16 bg-[#39D353]/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <User className="h-8 w-8 text-[#39D353]" />
            </div>
            <h2 className="text-2xl font-semibold text-white mb-3">
              Sign in to view your account
            </h2>
            <p className="text-[#71717A] mb-6">
              Access your profile, settings, and account preferences
            </p>
            <div className="flex flex-col gap-3">
              <Button
                onClick={() => onNavigate('login')}
                className="w-full bg-[#39D353] hover:bg-[#2ec248] text-[#0A0A0F] font-semibold rounded-xl h-12"
              >
                Sign In
              </Button>
              <Button
                onClick={() => onNavigate('new-signup')}
                variant="outline"
                className="w-full bg-transparent border-[#2a2d34] text-white hover:bg-white/[0.06] rounded-xl h-12"
              >
                Create Account
              </Button>
            </div>
          </div>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-16 md:pt-20 pb-8">
      <div className="max-w-[1200px] mx-auto px-4 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            My <span className="text-[#39D353]">Account</span>
          </h1>
          <p className="text-xl text-gray-300 mb-6">
            Manage your profile and preferences
          </p>

          {/* Profile Mode Toggle - moved under heading */}
          <div className="flex gap-2 bg-[#1a1d24] border border-[#2a2d34] rounded-xl p-1 w-fit">
            <button
              onClick={() => setProfileMode('personal')}
              className={`px-6 py-3 rounded-lg transition-all ${
                profileMode === 'personal'
                  ? 'bg-[#39D353] text-[#0A0A0F] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <User className="h-4 w-4 inline mr-2" />
              Personal
            </button>
            <button
              onClick={() => setProfileMode('business')}
              className={`px-6 py-3 rounded-lg transition-all ${
                profileMode === 'business'
                  ? 'bg-[#39D353] text-[#0A0A0F] font-semibold'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              <Briefcase className="h-4 w-4 inline mr-2" />
              Business
            </button>
          </div>
        </motion.div>

        {/* Progress Bar */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 mb-8"
        >
          <div className="flex items-center justify-between mb-3">
            <span className="text-white font-semibold">Profile Completion</span>
            <span className="text-[#39D353] font-bold">75%</span>
          </div>
          <div className="w-full bg-[#0B0D10] rounded-full h-3">
            <div className="bg-[#39D353] h-3 rounded-full" style={{ width: '75%' }}></div>
          </div>
          <p className="text-sm text-gray-400 mt-2">
            Complete your profile to unlock all features
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Personal Details */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6">Personal Details</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-2">Full Name</label>
                <Input
                  defaultValue="John Doe"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Email</label>
                <Input
                  type="email"
                  defaultValue="john@example.com"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Phone</label>
                <Input
                  type="tel"
                  defaultValue="+1 (555) 123-4567"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2">Location</label>
                <Input
                  defaultValue="San Francisco, CA"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
                />
              </div>

              <Button className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl">
                Save Changes
              </Button>
            </div>
          </motion.div>

          {/* Likes & Dislikes */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <h3 className="text-xl font-bold text-white mb-6">Preferences</h3>
            
            <div className="space-y-6">
              <div>
                <div className="flex items-center gap-2 mb-3">
                  <Heart className="h-5 w-5 text-[#39D353]" />
                  <label className="text-gray-300 font-medium">Likes</label>
                </div>
                <Textarea
                  placeholder="What styles or approaches do you prefer?"
                  rows={3}
                  className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl resize-none"
                />
              </div>

              <div>
                <div className="flex items-center gap-2 mb-3">
                  <ThumbsDown className="h-5 w-5 text-red-400" />
                  <label className="text-gray-300 font-medium">Dislikes</label>
                </div>
                <Textarea
                  placeholder="What should creators avoid?"
                  rows={3}
                  className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl resize-none"
                />
              </div>

              <Button variant="outline" className="w-full border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl">
                Update Preferences
              </Button>
            </div>
          </motion.div>
        </div>

        {/* Tickets Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
        >
          <div className="flex items-center gap-2 mb-6">
            <Ticket className="h-6 w-6 text-[#39D353]" />
            <h3 className="text-xl font-bold text-white">Support Tickets</h3>
          </div>

          <div className="space-y-3">
            {[
              { id: '#1234', subject: 'Question about project timeline', status: 'Open', date: 'Feb 14, 2026' },
              { id: '#1189', subject: 'Payment inquiry', status: 'Closed', date: 'Feb 10, 2026' },
            ].map((ticket, idx) => (
              <div
                key={idx}
                className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 flex items-center justify-between hover:border-[#39D353]/50 transition-all"
              >
                <div>
                  <p className="text-white font-semibold mb-1">{ticket.subject}</p>
                  <p className="text-sm text-gray-400">Ticket {ticket.id} • {ticket.date}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                  ticket.status === 'Open'
                    ? 'bg-[#39D353]/20 text-[#39D353]'
                    : 'bg-gray-500/20 text-gray-400'
                }`}>
                  {ticket.status}
                </span>
              </div>
            ))}
          </div>

          <Button variant="outline" className="w-full mt-4 border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl">
            Create New Ticket
          </Button>
        </motion.div>

        {/* Sign Out Section - Mobile and Desktop */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-8 flex justify-center"
        >
          <Button
            onClick={onSignOut}
            variant="outline"
            className="px-8 py-3 border-[#2a2d34] text-gray-400 hover:bg-[#0B0D10] hover:text-red-400 hover:border-red-400/30 rounded-xl transition-all"
          >
            Sign Out
          </Button>
        </motion.div>
      </div>
    </div>
  );
}