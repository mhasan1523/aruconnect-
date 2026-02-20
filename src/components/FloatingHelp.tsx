import { MessageCircle, Mail, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { useState } from 'react';

export function FloatingHelp() {
  const [isExpanded, setIsExpanded] = useState(false);

  const actions = [
    { icon: MessageCircle, label: 'Live Chat' },
    { icon: Mail, label: 'Email' },
    { icon: HelpCircle, label: 'Help' },
  ];

  return (
    <div className="fixed right-8 bottom-8 z-50 hidden md:block">
      <div className="flex flex-col items-end gap-3">
        <AnimatePresence>
          {isExpanded && (
            <>
              {actions.map((action, idx) => {
                const Icon = action.icon;
                return (
                  <motion.button
                    key={idx}
                    initial={{ opacity: 0, y: 20, scale: 0.8 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 20, scale: 0.8 }}
                    transition={{ delay: idx * 0.05 }}
                    className="group flex items-center gap-3 glass rounded-full px-4 py-2.5 hover:bg-white/[0.08] transition-all shadow-premium"
                    whileHover={{ scale: 1.05, x: -5 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <span className="text-sm font-medium text-white/80 opacity-0 group-hover:opacity-100 transition-opacity">
                      {action.label}
                    </span>
                    <Icon className="h-4 w-4 text-white/80" />
                  </motion.button>
                );
              })}
            </>
          )}
        </AnimatePresence>
        
        <motion.button
          onClick={() => setIsExpanded(!isExpanded)}
          className="w-12 h-12 rounded-full bg-[#39D353] flex items-center justify-center text-[#0A0A0F] shadow-premium hover:bg-[#39D353]/90 transition-all"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          animate={{ rotate: isExpanded ? 45 : 0 }}
        >
          <span className="text-lg font-bold">{isExpanded ? '×' : '?'}</span>
        </motion.button>
      </div>
    </div>
  );
}