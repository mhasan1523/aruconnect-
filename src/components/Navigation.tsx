import { PageType } from '../App';
import { motion, AnimatePresence } from 'motion/react';
import { VerifiedBadge } from './VerifiedBadge';
import { User, Settings, LogOut } from 'lucide-react';
import { useState } from 'react';

interface NavigationProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
  isVerified: boolean;
  isLoggedIn?: boolean;
  onSignOut?: () => void;
}

export function Navigation({ currentPage, onNavigate, isVerified, isLoggedIn = true, onSignOut }: NavigationProps) {
  const [showAccountMenu, setShowAccountMenu] = useState(false);
  
  const navItems: { label: string; page: PageType }[] = [
    { label: 'Home', page: 'home' },
    { label: 'Platform', page: 'platform' },
    { label: 'Community', page: 'community' },
    { label: 'Rewards', page: 'rewards' },
    { label: 'Account', page: 'account' },
    { label: 'CLTC', page: 'cltc' },
  ];

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 hidden md:block">
      <div className="absolute inset-0 glass border-b border-white/[0.06]"></div>
      <div className="relative max-w-[1400px] mx-auto px-8 py-4">
        <div className="flex items-center justify-between">
          <motion.button
            onClick={() => onNavigate('home')}
            className="flex items-center gap-2 text-lg font-semibold text-white tracking-tight"
            whileHover={{ opacity: 0.8 }}
            whileTap={{ scale: 0.98 }}
          >
            Aruconnect
            {isVerified && <VerifiedBadge size="sm" />}
          </motion.button>

          <div className="flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.page}
                onClick={() => {
                  onNavigate(item.page);
                  if (item.page === 'account') setShowAccountMenu(false);
                }}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-lg ${
                  currentPage === item.page
                    ? 'text-white'
                    : 'text-[#71717A] hover:text-white'
                }`}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
              >
                {item.label}
                {currentPage === item.page && (
                  <motion.div
                    layoutId="activeTab"
                    className="absolute inset-0 bg-white/[0.06] rounded-lg"
                    initial={false}
                    transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="flex items-center gap-3">
            <motion.button
              onClick={() => {
                if (!isLoggedIn) {
                  onNavigate('login');
                } else if (isVerified) {
                  onNavigate('submit-task');
                } else {
                  onNavigate('new-signup');
                }
              }}
              className="px-5 py-2 bg-[#39D353] text-[#0A0A0F] text-sm font-semibold rounded-lg hover:bg-[#39D353]/90 transition-all"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              {!isLoggedIn ? 'Login' : isVerified ? 'Start a Project' : 'Sign Up'}
            </motion.button>

            {isLoggedIn && (
              <div className="relative">
                <motion.button
                  onClick={() => setShowAccountMenu(!showAccountMenu)}
                  className="w-9 h-9 bg-white/[0.06] rounded-lg flex items-center justify-center hover:bg-white/[0.1] transition-all"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <User className="h-4 w-4 text-white" />
                </motion.button>

                <AnimatePresence>
                  {showAccountMenu && (
                    <>
                      {/* Backdrop to close menu */}
                      <div 
                        className="fixed inset-0 z-40" 
                        onClick={() => setShowAccountMenu(false)}
                      />
                      
                      <motion.div
                        className="absolute right-0 top-full mt-2 w-48 bg-[#1a1d24] border border-[#2a2d34] rounded-xl shadow-2xl overflow-hidden z-50"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.2 }}
                      >
                        <div className="py-2">
                          <button
                            onClick={() => {
                              onNavigate('account');
                              setShowAccountMenu(false);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm text-gray-300 hover:bg-[#0B0D10] hover:text-white transition-colors flex items-center gap-3"
                          >
                            <Settings className="h-4 w-4" />
                            Account Settings
                          </button>
                          
                          <div className="h-px bg-[#2a2d34] my-1" />
                          
                          <button
                            onClick={() => {
                              onSignOut?.();
                              setShowAccountMenu(false);
                            }}
                            className="w-full px-4 py-2.5 text-left text-sm text-gray-400 hover:bg-[#0B0D10] hover:text-red-400 transition-colors flex items-center gap-3"
                          >
                            <LogOut className="h-4 w-4" />
                            Sign Out
                          </button>
                        </div>
                      </motion.div>
                    </>
                  )}
                </AnimatePresence>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}