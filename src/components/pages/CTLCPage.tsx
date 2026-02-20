import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ChevronRight } from 'lucide-react';
import { useState } from 'react';

interface CTLCPageProps {
  onNavigate: (page: PageType) => void;
}

type FilterType = 'all' | 'updates' | 'announcements' | 'roadmap';

interface Update {
  tag: 'BUSINESS' | 'ANNOUNCEMENT' | 'ARTICLE';
  title: string;
  date: string;
  description: string;
  category: FilterType;
}

export function CTLCPage({ onNavigate }: CTLCPageProps) {
  const [activeFilter, setActiveFilter] = useState<FilterType>('all');

  const updates: Update[] = [
    {
      tag: 'ANNOUNCEMENT',
      title: 'Expanded Creator Network Across 15 Countries',
      date: 'Dec 18, 2024',
      description: 'Aruconnect now supports verified creators and clients across North America, Europe, and Asia-Pacific regions.',
      category: 'announcements',
    },
    {
      tag: 'BUSINESS',
      title: 'Partnership with Global Manufacturing Network',
      date: 'Dec 15, 2024',
      description: 'Strategic partnership enables faster production timelines and enhanced quality control for physical product projects.',
      category: 'updates',
    },
    {
      tag: 'ARTICLE',
      title: 'How Verified Creators Build Trust in Digital Collaboration',
      date: 'Dec 12, 2024',
      description: 'An in-depth look at identity verification and its impact on creator-client relationships in remote work environments.',
      category: 'updates',
    },
    {
      tag: 'ANNOUNCEMENT',
      title: 'Weekly Prize Draw Launches for Verified Accounts',
      date: 'Dec 10, 2024',
      description: 'All verified users are now automatically entered into weekly prize draws featuring premium creator tools and resources.',
      category: 'announcements',
    },
    {
      tag: 'BUSINESS',
      title: 'New Enterprise Solutions for Client Teams',
      date: 'Dec 5, 2024',
      description: 'Introducing multi-user accounts, custom workflows, and dedicated support for enterprise clients managing multiple projects.',
      category: 'updates',
    },
    {
      tag: 'ARTICLE',
      title: 'The Future of Creator Economy: Transparency and Trust',
      date: 'Dec 1, 2024',
      description: 'Exploring how platforms like Aruconnect are reshaping creative collaboration through verification and structured workflows.',
      category: 'roadmap',
    },
    {
      tag: 'ANNOUNCEMENT',
      title: 'Enhanced Milestone Tracking for Complex Projects',
      date: 'Nov 28, 2024',
      description: 'New project management features help clients and creators track progress with greater precision and accountability.',
      category: 'announcements',
    },
    {
      tag: 'BUSINESS',
      title: 'Q1 2025: Expansion into Latin America and Middle East',
      date: 'Nov 25, 2024',
      description: 'Preparing to onboard verified creators and establish local partnerships in emerging markets for global reach.',
      category: 'roadmap',
    },
  ];

  const filters: { label: string; value: FilterType }[] = [
    { label: 'All', value: 'all' },
    { label: 'Updates', value: 'updates' },
    { label: 'Announcements', value: 'announcements' },
    { label: 'Roadmap', value: 'roadmap' },
  ];

  const filteredUpdates = activeFilter === 'all' 
    ? updates 
    : updates.filter(update => update.category === activeFilter);

  const getTagColor = (tag: Update['tag']) => {
    switch (tag) {
      case 'BUSINESS':
        return 'bg-[#39D353]/10 text-[#39D353] border-[#39D353]/20';
      case 'ANNOUNCEMENT':
        return 'bg-blue-500/10 text-blue-400 border-blue-500/20';
      case 'ARTICLE':
        return 'bg-purple-500/10 text-purple-400 border-purple-500/20';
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
            CLTC
          </h1>
          <p className="text-lg text-gray-400">
            Business Updates & Articles
          </p>
        </motion.div>

        {/* Filter Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8 overflow-x-auto"
        >
          <div className="flex gap-2 pb-2">
            {filters.map((filter) => (
              <button
                key={filter.value}
                onClick={() => setActiveFilter(filter.value)}
                className={`px-4 py-2 rounded-lg text-sm font-medium whitespace-nowrap transition-all ${
                  activeFilter === filter.value
                    ? 'bg-[#39D353] text-[#0A0A0F]'
                    : 'bg-[#1a1d24] text-gray-400 hover:bg-[#1a1d24]/80 hover:text-white border border-[#2a2d34]'
                }`}
              >
                {filter.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Updates Feed */}
        <div className="space-y-4">
          {filteredUpdates.map((update, index) => (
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

        {/* Empty State */}
        {filteredUpdates.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <p className="text-gray-500">No updates in this category yet.</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}