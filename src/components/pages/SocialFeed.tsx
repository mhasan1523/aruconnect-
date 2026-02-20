import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { MessageCircle, Heart, Share2, Send } from 'lucide-react';
import { Button } from '../ui/button';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';

interface SocialFeedProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function SocialFeed({ onNavigate, userMode, onLogout }: SocialFeedProps) {
  const posts = [
    { author: "Sarah Design Co.", time: "2h ago", content: "Just completed an amazing project with a new client! The collaboration was seamless.", likes: 24, comments: 5 },
    { author: "Tech Innovators", time: "5h ago", content: "Excited to announce our new product line launching next week!", likes: 67, comments: 12 },
    { author: "Creative Studio", time: "1d ago", content: "Behind the scenes of our latest design process. Sharing some insights...", likes: 45, comments: 8 },
  ];

  const messages = [
    { name: "Alex Johnson", preview: "Thanks for the update on the project...", time: "10m ago", unread: true },
    { name: "Maria Garcia", preview: "The designs look great! When can we...", time: "1h ago", unread: true },
    { name: "Project Team", preview: "Meeting scheduled for tomorrow at 2pm", time: "3h ago", unread: false },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="social-feed" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Social Feed</h1>

          <Tabs defaultValue="community" className="w-full">
            <TabsList className="bg-gray-900 border-2 border-green-500 mb-8">
              <TabsTrigger value="community" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Community
              </TabsTrigger>
              <TabsTrigger value="dms" className="data-[state=active]:bg-green-500 data-[state=active]:text-black">
                Direct Messages
              </TabsTrigger>
            </TabsList>

            <TabsContent value="community">
              <div className="grid grid-cols-3 gap-6">
                {/* Main Feed */}
                <div className="col-span-2 space-y-6">
                  {posts.map((post, index) => (
                    <motion.div
                      key={index}
                      initial={{ y: 20, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ delay: 0.3 + index * 0.1 }}
                      className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
                    >
                      <div className="flex items-center gap-3 mb-4">
                        <div className="w-12 h-12 bg-green-500 rounded-full"></div>
                        <div>
                          <h3 className="font-bold text-black">{post.author}</h3>
                          <p className="text-sm text-gray-500">{post.time}</p>
                        </div>
                      </div>
                      <p className="text-gray-700 mb-4">{post.content}</p>
                      <div className="h-48 bg-gray-200 rounded-lg mb-4"></div>
                      <div className="flex items-center gap-6 text-gray-600">
                        <button className="flex items-center gap-2 hover:text-green-500">
                          <Heart className="h-5 w-5" />
                          <span className="text-sm">{post.likes}</span>
                        </button>
                        <button className="flex items-center gap-2 hover:text-green-500">
                          <MessageCircle className="h-5 w-5" />
                          <span className="text-sm">{post.comments}</span>
                        </button>
                        <button className="flex items-center gap-2 hover:text-green-500">
                          <Share2 className="h-5 w-5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>

                {/* Sidebar */}
                <div className="space-y-6">
                  <motion.div
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                    className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
                  >
                    <h3 className="font-bold text-black mb-4">Trending Topics</h3>
                    <div className="space-y-3">
                      {['#DesignTips', '#NewProducts', '#CreatorSpotlight', '#ClientSuccess'].map((tag, idx) => (
                        <div key={idx} className="text-sm">
                          <span className="text-green-500 font-medium">{tag}</span>
                          <p className="text-gray-500">{Math.floor(Math.random() * 100)}k posts</p>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="dms">
              <div className="grid grid-cols-3 gap-6">
                {/* Message List */}
                <div className="col-span-1 bg-white border-2 border-green-500 rounded-lg shadow-lg shadow-green-500/20 overflow-hidden">
                  <div className="p-4 border-b">
                    <h3 className="font-bold text-black">Messages</h3>
                  </div>
                  <div className="divide-y">
                    {messages.map((msg, index) => (
                      <button
                        key={index}
                        className="w-full p-4 hover:bg-gray-50 text-left transition-colors"
                      >
                        <div className="flex items-center gap-3 mb-2">
                          <div className="w-10 h-10 bg-green-500 rounded-full flex-shrink-0"></div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between mb-1">
                              <span className="font-semibold text-black text-sm">{msg.name}</span>
                              {msg.unread && (
                                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                              )}
                            </div>
                            <p className="text-xs text-gray-600 truncate">{msg.preview}</p>
                            <p className="text-xs text-gray-400 mt-1">{msg.time}</p>
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Message View */}
                <div className="col-span-2 bg-white border-2 border-green-500 rounded-lg shadow-lg shadow-green-500/20 flex flex-col h-[600px]">
                  <div className="p-4 border-b">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-green-500 rounded-full"></div>
                      <div>
                        <h3 className="font-bold text-black">Alex Johnson</h3>
                        <p className="text-xs text-gray-500">Active now</p>
                      </div>
                    </div>
                  </div>
                  <div className="flex-1 p-4 space-y-4 overflow-y-auto">
                    <div className="flex gap-3">
                      <div className="w-8 h-8 bg-green-500 rounded-full flex-shrink-0"></div>
                      <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                        <p className="text-sm text-gray-700">Hey! How's the project coming along?</p>
                        <p className="text-xs text-gray-500 mt-1">10:30 AM</p>
                      </div>
                    </div>
                    <div className="flex gap-3 justify-end">
                      <div className="bg-green-500 rounded-lg p-3 max-w-xs">
                        <p className="text-sm text-black">Great! Just finishing up the final details.</p>
                        <p className="text-xs text-gray-700 mt-1">10:32 AM</p>
                      </div>
                    </div>
                  </div>
                  <div className="p-4 border-t">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        placeholder="Type a message..."
                        className="flex-1 border rounded-lg px-4 py-2 focus:outline-none focus:border-green-500"
                      />
                      <Button className="bg-green-500 hover:bg-green-600 text-black">
                        <Send className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </motion.div>
  );
}
