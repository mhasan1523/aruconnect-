import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Heart, MessageCircle, Share2, Filter } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface CommunityPageProps {
  onNavigate: (page: PageType) => void;
  isVerified?: boolean;
}

export function CommunityPage({ onNavigate }: CommunityPageProps) {
  const [activeFilter, setActiveFilter] = useState(0);

  const articles = [
    {
      author: 'Sarah Design Co.',
      authorImage: 'https://images.unsplash.com/photo-1740128041185-b2afa550f7cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZW1hbGUlMjBkZXNpZ25lciUyMHBvcnRyYWl0JTIwcHJvZmVzc2lvbmFsfGVufDF8fHx8MTc3MTU2MzgyNnww&ixlib=rb-4.1.0&q=80&w=1080',
      time: '2h ago',
      title: 'Creating Memorable Brand Identities',
      excerpt: 'Learn the key principles behind designing brand identities that stand the test of time...',
      image: 'https://images.unsplash.com/photo-1649000808933-1f4aac7cad9a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZGluZyUyMGRlc2lnbiUyMHdvcmtzcGFjZSUyMGxvZ28lMjBza2V0Y2hlc3xlbnwxfHx8fDE3NzE2MTMxNzZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 245,
      comments: 32,
      shares: 18,
    },
    {
      author: 'Tech Innovators',
      authorImage: 'https://images.unsplash.com/photo-1618593706014-06782cd3bb3b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYWxlJTIwdGVjaCUyMHByb2Zlc3Npb25hbCUyMHBvcnRyYWl0fGVufDF8fHx8MTc3MTYxNTM4OHww&ixlib=rb-4.1.0&q=80&w=1080',
      time: '5h ago',
      title: 'The Future of Product Design',
      excerpt: 'Exploring emerging trends in product design and what they mean for creators...',
      image: 'https://images.unsplash.com/photo-1712903911104-cf22c142c04f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxVSSUyMFVYJTIwZGVzaWduJTIwc2NyZWVucyUyMGRpZ2l0YWwlMjBwcm9kdWN0fGVufDF8fHx8MTc3MTYxMzE3N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 189,
      comments: 24,
      shares: 12,
    },
    {
      author: 'Creative Minds',
      authorImage: 'https://images.unsplash.com/photo-1703420371268-85d78cfdc5cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjcmVhdGl2ZSUyMHByb2Zlc3Npb25hbCUyMGhlYWRzaG90JTIwcG9ydHJhaXR8ZW58MXx8fHwxNzcxNjE1Mzg4fDA&ixlib=rb-4.1.0&q=80&w=1080',
      time: '1d ago',
      title: 'Collaboration Tips for Freelancers',
      excerpt: 'Best practices for working effectively with clients and delivering exceptional results...',
      image: 'https://images.unsplash.com/photo-1770048532658-14834b7acef8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmcmVlbGFuY2VyJTIwY29sbGFib3JhdGlvbiUyMHdvcmtzcGFjZSUyMG1vZGVybnxlbnwxfHx8fDE3NzE2MTMxNzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      likes: 312,
      comments: 45,
      shares: 28,
    },
  ];

  const filters = ['All', 'Design', 'Development', 'Marketing', 'Business', 'Tips & Tricks'];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8 w-full max-w-full overflow-x-hidden">
      <div className="w-full max-w-full md:max-w-[1400px] mx-auto px-4 md:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col md:flex-row items-stretch md:items-center justify-between mb-6 md:mb-12 gap-4 w-full max-w-full min-w-0"
        >
          <div className="w-full md:w-auto min-w-0">
            <h1 className="text-3xl md:text-5xl font-bold text-white mb-2 md:mb-4 break-words">
              <span className="text-[#39D353]">Community</span>
            </h1>
            <p className="text-base md:text-xl text-gray-300 break-words">
              Connect, learn, and grow with fellow creators
            </p>
          </div>

          <Button
            onClick={() => onNavigate('dms')}
            className="bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl px-6 py-3 w-full md:w-auto flex-shrink-0"
          >
            Jump to DMs
          </Button>
        </motion.div>

        {/* Content Grid */}
        <div className="w-full max-w-full">
          <div className="grid md:grid-cols-4 gap-4 md:gap-8 w-full max-w-full">
            {/* Filters Sidebar - Desktop */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="hidden md:block md:col-span-1"
            >
              <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 sticky top-24">
                <div className="flex items-center gap-2 mb-4">
                  <Filter className="h-5 w-5 text-[#39D353]" />
                  <h3 className="text-lg font-bold text-white">Filters</h3>
                </div>

                <div className="space-y-2">
                  {filters.map((filter, idx) => (
                    <button
                      key={idx}
                      className={`w-full text-left px-4 py-2 rounded-lg transition-all active:scale-[0.97] ${
                        idx === activeFilter
                          ? 'bg-[#39D353] text-black font-semibold shadow-[0_4px_16px_rgba(57,211,83,0.25)]'
                          : 'text-gray-400 hover:bg-[#0B0D10] hover:text-white'
                      }`}
                      onClick={() => setActiveFilter(idx)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Filters - Mobile Horizontal Scroll */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="md:hidden col-span-full mb-4 w-full max-w-full min-w-0 relative"
            >
              <div className="flex items-center gap-2 mb-3 px-4">
                <Filter className="h-4 w-4 text-[#39D353] flex-shrink-0" />
                <h3 className="text-sm font-bold text-white">Filters</h3>
              </div>
              <div 
                className="w-full max-w-full overflow-x-auto overflow-y-hidden pb-3 -mx-4 px-4"
                style={{
                  scrollbarWidth: 'thin',
                  scrollbarColor: '#39D353 transparent',
                  WebkitOverflowScrolling: 'touch'
                }}
              >
                <style>{`
                  .md\\:hidden div::-webkit-scrollbar {
                    height: 4px;
                  }
                  .md\\:hidden div::-webkit-scrollbar-track {
                    background: transparent;
                  }
                  .md\\:hidden div::-webkit-scrollbar-thumb {
                    background: #39D353;
                    border-radius: 10px;
                  }
                  .md\\:hidden div::-webkit-scrollbar-thumb:hover {
                    background: #2ec248;
                  }
                `}</style>
                <div className="flex gap-2 w-max">
                  {filters.map((filter, idx) => (
                    <button
                      key={idx}
                      className={`flex-shrink-0 px-4 py-2 rounded-lg transition-all active:scale-[0.95] whitespace-nowrap ${
                        idx === activeFilter
                          ? 'bg-[#39D353] text-black font-semibold shadow-[0_4px_12px_rgba(57,211,83,0.25)]'
                          : 'bg-[#1a1d24] text-gray-300 border border-white/10'
                      }`}
                      onClick={() => setActiveFilter(idx)}
                    >
                      {filter}
                    </button>
                  ))}
                </div>
              </div>
              {/* Right edge fade indicator */}
              <div className="absolute right-0 top-10 bottom-3 w-12 bg-gradient-to-l from-[#0A0A0F] via-[#0A0A0F]/60 to-transparent pointer-events-none"></div>
            </motion.div>

            {/* Article Feed */}
            <div className="md:col-span-3 space-y-4 md:space-y-6 w-full max-w-full min-w-0">
              {articles.map((article, index) => (
                <>
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 + index * 0.1 }}
                    className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-4 md:p-6 hover:border-[#39D353]/50 transition-all w-full max-w-full min-w-0 overflow-hidden"
                  >
                    {/* Author Info */}
                    <div className="flex items-center gap-3 mb-4 w-full min-w-0">
                      <div className="relative w-10 h-10 md:w-12 md:h-12 flex-shrink-0">
                        <img 
                          src={article.authorImage}
                          alt={article.author}
                          className="w-full h-full object-cover rounded-full"
                        />
                        <div className="absolute bottom-0 right-0 w-3 h-3 bg-[#39D353] border-2 border-[#1a1d24] rounded-full"></div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="text-white font-semibold text-sm md:text-base truncate">{article.author}</p>
                        <p className="text-xs md:text-sm text-gray-400 truncate">{article.time}</p>
                      </div>
                    </div>

                    {/* Text Content */}
                    <h3 className="text-xl md:text-2xl font-bold text-white mb-2 break-words line-clamp-2 w-full min-w-0">
                      {article.title}
                    </h3>
                    <p className="text-sm md:text-base text-gray-300 mb-4 break-words line-clamp-3 w-full min-w-0">
                      {article.excerpt}
                    </p>

                    {/* Post Image */}
                    <div className="w-full max-w-full min-w-0 overflow-hidden mb-4">
                      <div className="aspect-video bg-[#0B0D10] border border-[#2a2d34] rounded-xl overflow-hidden relative w-full">
                        <img
                          src={article.image}
                          alt={article.title}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10]/40 via-transparent to-transparent"></div>
                      </div>
                    </div>

                    {/* Interaction Buttons */}
                    <div className="flex items-center gap-4 md:gap-6 pt-4 border-t border-[#2a2d34] w-full min-w-0">
                      <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors active:scale-95">
                        <Heart className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-medium">{article.likes}</span>
                      </button>
                      <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors active:scale-95">
                        <MessageCircle className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-medium">{article.comments}</span>
                      </button>
                      <button className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors active:scale-95">
                        <Share2 className="h-4 w-4 md:h-5 md:w-5 flex-shrink-0" />
                        <span className="text-xs md:text-sm font-medium">{article.shares}</span>
                      </button>
                    </div>
                  </motion.div>

                  {/* Gift Box Card - After First Article */}
                  {index === 0 && (
                    <motion.div
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.5 }}
                      className="relative bg-gradient-to-br from-[#39D353]/10 via-[#1a1d24] to-[#1a1d24] border-2 border-[#39D353]/30 rounded-2xl p-6 md:p-8 hover:border-[#39D353]/60 transition-all w-full max-w-full min-w-0 overflow-hidden cursor-pointer group"
                      onClick={() => onNavigate('rewards')}
                    >
                      {/* Animated background glow */}
                      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(57,211,83,0.15),transparent_70%)] opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                      
                      <div className="relative flex flex-col md:flex-row items-center gap-6 md:gap-8">
                        {/* Gift Box Icon */}
                        <div className="relative flex-shrink-0">
                          <div className="w-20 h-20 md:w-24 md:h-24 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl flex items-center justify-center shadow-[0_8px_32px_rgba(57,211,83,0.3)] group-hover:shadow-[0_12px_48px_rgba(57,211,83,0.5)] transition-shadow">
                            <svg className="w-10 h-10 md:w-12 md:h-12 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v13m0-13V6a2 2 0 112 2h-2zm0 0V5.5A2.5 2.5 0 109.5 8H12zm-7 4h14M5 12a2 2 0 110-4h14a2 2 0 110 4M5 12v7a2 2 0 002 2h10a2 2 0 002-2v-7" />
                            </svg>
                          </div>
                          {/* Floating sparkles */}
                          <div className="absolute -top-1 -right-1 w-3 h-3 bg-[#39D353] rounded-full animate-ping"></div>
                          <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-[#39D353] rounded-full animate-pulse"></div>
                        </div>

                        {/* Content */}
                        <div className="flex-1 text-center md:text-left min-w-0">
                          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 break-words">
                            Weekly Rewards Await! 🎁
                          </h3>
                          <p className="text-sm md:text-base text-gray-300 mb-4 break-words">
                            Spin the wheel for a chance to win premium tools, resources, and exclusive perks.
                          </p>
                          <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 text-xs md:text-sm text-gray-400">
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-[#39D353] rounded-full"></span>
                              Free to spin
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-[#39D353] rounded-full"></span>
                              Verified users only
                            </span>
                            <span className="flex items-center gap-1">
                              <span className="w-2 h-2 bg-[#39D353] rounded-full"></span>
                              New prizes weekly
                            </span>
                          </div>
                        </div>

                        {/* CTA Arrow */}
                        <div className="flex-shrink-0">
                          <div className="w-10 h-10 md:w-12 md:h-12 bg-[#39D353]/10 rounded-full flex items-center justify-center group-hover:bg-[#39D353] transition-colors">
                            <svg className="w-5 h-5 md:w-6 md:h-6 text-[#39D353] group-hover:text-black transition-colors" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                            </svg>
                          </div>
                        </div>
                      </div>

                      {/* Bottom badge */}
                      <div className="absolute bottom-0 right-0 bg-[#39D353] text-black text-xs font-bold px-3 py-1 rounded-tl-xl">
                        CLICK TO SPIN
                      </div>
                    </motion.div>
                  )}
                </>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}