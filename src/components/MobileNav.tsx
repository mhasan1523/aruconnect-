import { PageType } from '../App';
import { FileText, Layers, Home, MessageSquare, User } from 'lucide-react';
import { motion } from 'motion/react';

interface MobileNavProps {
  currentPage: PageType;
  onNavigate: (page: PageType) => void;
}

export function MobileNav({ currentPage, onNavigate }: MobileNavProps) {
  const navItems = [
    { icon: FileText, page: 'cltc' as PageType, label: 'CLTC' },
    { icon: Layers, page: 'platform' as PageType, label: 'Platform' },
    { icon: Home, page: 'home' as PageType, label: 'Home' },
    { icon: MessageSquare, page: 'community' as PageType, label: 'Community' },
    { icon: User, page: 'account' as PageType, label: 'Account' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="absolute inset-0 bg-[#0A0A0F]/95 backdrop-blur-xl border-t border-white/[0.06]"></div>
      <div className="relative flex items-center justify-around px-2 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.page;
          
          return (
            <motion.button
              key={item.page}
              onClick={() => onNavigate(item.page)}
              className={`flex flex-col items-center gap-1 p-2 relative ${
                isActive ? 'text-[#39D353]' : 'text-white/60'
              }`}
              whileTap={{ scale: 0.9 }}
            >
              {isActive && (
                <motion.div
                  layoutId="activeMobileTab"
                  className="absolute -top-1 left-1/2 -translate-x-1/2 w-8 h-1 bg-[#39D353] rounded-full"
                  initial={false}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                />
              )}
              <Icon className="h-6 w-6" strokeWidth={isActive ? 2.5 : 2} />
              <span className="text-[10px] font-medium">{item.label}</span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
}