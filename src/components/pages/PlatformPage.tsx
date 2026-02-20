import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ChevronRight } from 'lucide-react';

interface PlatformPageProps {
  onNavigate: (page: PageType) => void;
}

interface SystemUpdate {
  tag: 'VERSION' | 'MAINTENANCE' | 'FIX';
  title: string;
  date: string;
  description: string;
}

export function PlatformPage({ onNavigate }: PlatformPageProps) {
  const systemUpdates: SystemUpdate[] = [
    {
      tag: 'VERSION',
      title: 'Platform v2.5.0 Released',
      date: 'Dec 18, 2024',
      description: 'Major performance improvements, enhanced mobile responsiveness, and optimized database queries for faster load times.',
    },
    {
      tag: 'FIX',
      title: 'Creator Dashboard Load Time Improved',
      date: 'Dec 16, 2024',
      description: 'Fixed slow rendering issues on creator dashboard. Average page load reduced from 2.1s to 0.8s.',
    },
    {
      tag: 'VERSION',
      title: 'Platform v2.4.2 Released',
      date: 'Dec 14, 2024',
      description: 'Bug fixes for verification flow, improved error handling, and enhanced API response times.',
    },
    {
      tag: 'MAINTENANCE',
      title: 'Database Optimization Complete',
      date: 'Dec 12, 2024',
      description: 'Backend infrastructure upgraded with improved caching mechanisms and query optimization.',
    },
    {
      tag: 'FIX',
      title: 'File Upload Size Limit Increased',
      date: 'Dec 10, 2024',
      description: 'Maximum file upload size increased from 10MB to 50MB for project submissions and portfolio uploads.',
    },
    {
      tag: 'VERSION',
      title: 'Platform v2.4.1 Released',
      date: 'Dec 8, 2024',
      description: 'Security patches applied, SSL certificate updated, and session management improvements.',
    },
    {
      tag: 'FIX',
      title: 'Notification System Timing Corrected',
      date: 'Dec 5, 2024',
      description: 'Resolved issue where notifications were delayed by up to 15 minutes. Now delivering in real-time.',
    },
    {
      tag: 'MAINTENANCE',
      title: 'Server Infrastructure Upgrade',
      date: 'Dec 1, 2024',
      description: 'Migrated to enhanced server infrastructure for improved uptime and faster response times globally.',
    },
  ];

  const getTagColor = (tag: SystemUpdate['tag']) => {
    switch (tag) {
      case 'VERSION':
        return 'bg-[#39D353]/10 text-[#39D353] border-[#39D353]/20';
      case 'MAINTENANCE':
        return 'bg-orange-500/10 text-orange-400 border-orange-500/20';
      case 'FIX':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
    }
  };

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8 w-full max-w-full overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-4 md:px-8 w-full">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8 md:mb-12 w-full max-w-full min-w-0"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-3">
            Platform
          </h1>
          <p className="text-lg text-gray-400">
            System Updates & Improvements
          </p>
        </motion.div>

        {/* Updates Feed */}
        <div className="space-y-4">
          {systemUpdates.map((update, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-[20px] p-6 hover:border-[#39D353]/30 transition-all shadow-premium"
            >
              {/* Tag and Date */}
              <div className="flex items-center justify-between mb-4">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getTagColor(update.tag)}`}>
                  {update.tag}
                </span>
                <span className="text-sm text-gray-500">{update.date}</span>
              </div>

              {/* Title */}
              <h3 className="text-xl font-semibold text-white mb-3">
                {update.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 leading-relaxed mb-4">
                {update.description}
              </p>

              {/* Read More Link */}
              <button className="flex items-center gap-1 text-sm font-medium text-[#39D353] hover:gap-2 transition-all">
                Read More
                <ChevronRight className="h-4 w-4" />
              </button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}