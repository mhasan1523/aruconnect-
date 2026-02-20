import { motion } from 'motion/react';
import { PageType } from '../App';
import { Gift, LogIn } from 'lucide-react';

interface MobileHeaderProps {
  onNavigate: (page: PageType) => void;
  isLoggedIn?: boolean;
}

export function MobileHeader({ onNavigate, isLoggedIn = true }: MobileHeaderProps) {
  return (
    <header className="fixed top-0 left-0 right-0 z-40 md:hidden w-full max-w-full overflow-hidden">
      <div className="absolute inset-0 glass border-b border-white/[0.06]"></div>
      <div className="relative px-4 py-3 flex items-center justify-between w-full max-w-full">
        {/* Weekly Prize Icon */}
        <motion.button
          onClick={() => onNavigate('rewards')}
          className="w-9 h-9 rounded-full bg-[#39D353] flex items-center justify-center shadow-[0_0_16px_rgba(57,211,83,0.25)] flex-shrink-0"
          whileTap={{ scale: 0.9 }}
        >
          <Gift className="h-4 w-4 text-[#0A0A0F]" strokeWidth={2.5} />
        </motion.button>

        {/* Logo - centered with truncate */}
        <h1 className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 text-base font-semibold text-white tracking-tight truncate max-w-[180px]">
          Aruconnect
        </h1>

        {/* Login Button or Spacer */}
        {!isLoggedIn ? (
          <motion.button
            onClick={() => onNavigate('login')}
            className="flex items-center gap-1.5 px-3 py-1.5 bg-[#39D353] rounded-lg text-[#0A0A0F] text-sm font-medium flex-shrink-0"
            whileTap={{ scale: 0.95 }}
          >
            <LogIn className="h-3.5 w-3.5" strokeWidth={2.5} />
            <span>Login</span>
          </motion.button>
        ) : (
          <div className="w-9 h-9 flex-shrink-0"></div>
        )}
      </div>
    </header>
  );
}