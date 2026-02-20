import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { MessageSquare, HelpCircle, Mail } from 'lucide-react';
import { Button } from '../ui/button';

interface PlatformUpdatesProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function PlatformUpdates({ onNavigate, userMode, onLogout }: PlatformUpdatesProps) {
  const updates = [
    {
      version: "v2.3.0",
      date: "Feb 11, 2026",
      changes: [
        "Improved creator dashboard performance",
        "New messaging features in DMs",
        "Enhanced search functionality",
        "Bug fixes and security updates"
      ]
    },
    {
      version: "v2.2.5",
      date: "Feb 4, 2026",
      changes: [
        "Updated reward system calculations",
        "Mobile app improvements",
        "New notification preferences",
        "Profile customization options"
      ]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="platform-updates" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Platform Updates</h1>

          {/* Recent Updates */}
          <div className="space-y-6 mb-12">
            {updates.map((update, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.1 }}
                className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="text-2xl font-bold text-black">{update.version}</h2>
                  <span className="text-sm text-gray-500">{update.date}</span>
                </div>
                <ul className="space-y-2">
                  {update.changes.map((change, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-gray-700">
                      <span className="text-green-500 mt-1">•</span>
                      {change}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>

          {/* Help & Support Section */}
          <div className="grid grid-cols-3 gap-6">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <HelpCircle className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-2">Help Center</h3>
              <p className="text-sm text-gray-700 mb-4">
                Browse our comprehensive help documentation
              </p>
              <Button variant="outline" className="w-full border-green-500 text-green-600">
                Visit Help Center
              </Button>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <MessageSquare className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-2">Live Chat</h3>
              <p className="text-sm text-gray-700 mb-4">
                Chat with our support team in real-time
              </p>
              <Button className="w-full bg-green-500 hover:bg-green-600 text-black font-bold">
                Start Chat
              </Button>
            </motion.div>

            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.7 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <Mail className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-2">Email Support</h3>
              <p className="text-sm text-gray-700 mb-4">
                Send us an email for detailed inquiries
              </p>
              <Button variant="outline" className="w-full border-green-500 text-green-600">
                Contact Us
              </Button>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
