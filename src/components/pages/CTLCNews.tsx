import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { Newspaper, ExternalLink } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';

interface CTLCNewsProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function CTLCNews({ onNavigate, userMode, onLogout }: CTLCNewsProps) {
  const newsArticles = [
    {
      title: "Platform Expansion Announced",
      date: "Feb 10, 2026",
      excerpt: "We're excited to announce new features coming to Aruconnect, including enhanced creator tools..."
    },
    {
      title: "Community Milestone: 10,000 Creators",
      date: "Feb 8, 2026",
      excerpt: "Our community has reached an incredible milestone with over 10,000 verified creators..."
    },
    {
      title: "New Partnership with Leading Design Schools",
      date: "Feb 5, 2026",
      excerpt: "CLTC partners with top design institutions to bring fresh talent to the platform..."
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="cltc-news" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">CLTC News</h1>

          {/* Latest News */}
          <div className="grid grid-cols-1 gap-6 mb-12">
            {newsArticles.map((article, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
              >
                <div className="flex items-start gap-4">
                  <Newspaper className="h-6 w-6 text-green-500 flex-shrink-0 mt-1" />
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-black mb-2">{article.title}</h2>
                    <p className="text-sm text-gray-500 mb-4">{article.date}</p>
                    <p className="text-gray-700 mb-4">{article.excerpt}</p>
                    <Button variant="outline" className="border-green-500 text-green-600 hover:bg-green-50">
                      Read More
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Newsletter Section */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white border-2 border-green-500 rounded-lg p-8 mb-8 shadow-lg shadow-green-500/20"
          >
            <h2 className="text-2xl font-bold text-black mb-4">Subscribe to Our Newsletter</h2>
            <p className="text-gray-700 mb-6">
              Stay updated with the latest news, features, and community highlights.
            </p>
            <div className="flex gap-4">
              <Input 
                placeholder="Enter your email"
                className="flex-1"
              />
              <Button className="bg-green-500 hover:bg-green-600 text-black font-bold">
                Subscribe
              </Button>
            </div>
          </motion.div>

          {/* Backup Site Link */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="bg-gray-900 border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
          >
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold text-white mb-1">Backup Site Available</h3>
                <p className="text-sm text-gray-400">
                  Access our backup site in case of technical issues
                </p>
              </div>
              <Button variant="outline" className="border-green-500 text-green-500 hover:bg-green-500 hover:text-black">
                <ExternalLink className="mr-2 h-4 w-4" />
                Visit Backup Site
              </Button>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
