import { motion } from 'motion/react';
import { Sparkles } from 'lucide-react';
import { PageType } from '../App';

interface NewsTickerBarProps {
  onNavigate: (page: PageType) => void;
}

export function NewsTickerBar({ onNavigate }: NewsTickerBarProps) {
  const newsItems = [
    { text: 'Platform update v1.2 live', page: 'platform' as PageType },
    { text: 'Weekly prize draw active', page: 'rewards' as PageType },
    { text: 'New creators verified', page: 'community' as PageType },
    { text: 'Maintenance scheduled Sunday', page: 'platform' as PageType },
    { text: '50+ projects completed this week', page: 'home' as PageType },
    { text: 'Identity verification now faster', page: 'platform' as PageType },
    { text: 'New client testimonials added', page: 'home' as PageType },
    { text: 'Enhanced mobile experience live', page: 'platform' as PageType },
    { text: 'CLTC Updates', page: 'cltc' as PageType },
    { text: 'Community growth milestone reached', page: 'community' as PageType },
  ];

  // Duplicate items for seamless loop
  const duplicatedItems = [...newsItems, ...newsItems];

  return (
    <div className="fixed top-[52px] md:top-[64px] left-0 right-0 z-30 overflow-hidden bg-[#0B0D10] border-b border-white/[0.06] w-full max-w-full">
      <motion.div
        className="flex items-center gap-8 py-2"
        animate={{
          x: [0, -50 + '%'],
        }}
        transition={{
          duration: 40,
          repeat: Infinity,
          ease: 'linear',
        }}
        style={{
          width: 'fit-content',
        }}
      >
        {duplicatedItems.map((item, index) => (
          <button
            key={index}
            onClick={() => onNavigate(item.page)}
            className="flex items-center gap-3 whitespace-nowrap group cursor-pointer"
          >
            <Sparkles className="h-3 w-3 text-[#39D353] flex-shrink-0" />
            <span className="text-sm text-white/70 font-medium group-hover:text-white/90 transition-colors">
              {item.text}
            </span>
          </button>
        ))}
      </motion.div>
    </div>
  );
}