import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { Bell, Lock, Globe, LogOut } from 'lucide-react';
import { Button } from '../ui/button';
import { Switch } from '../ui/switch';

interface SettingsProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function Settings({ onNavigate, userMode, onLogout }: SettingsProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="settings" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-8">Settings</h1>

          <div className="grid grid-cols-2 gap-6">
            {/* Notification Settings */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <Bell className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-bold text-black">Notifications</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Email Notifications</h3>
                    <p className="text-sm text-gray-600">Receive updates via email</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Project Updates</h3>
                    <p className="text-sm text-gray-600">Get notified about project status</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Marketing Messages</h3>
                    <p className="text-sm text-gray-600">Promotional content and news</p>
                  </div>
                  <Switch />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Reward Alerts</h3>
                    <p className="text-sm text-gray-600">Prize draws and reward updates</p>
                  </div>
                  <Switch defaultChecked />
                </div>
              </div>
            </motion.div>

            {/* Privacy Controls */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <Lock className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-bold text-black">Privacy</h2>
              </div>
              
              <div className="space-y-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Profile Visibility</h3>
                    <p className="text-sm text-gray-600">Make profile public</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Show Activity</h3>
                    <p className="text-sm text-gray-600">Display your platform activity</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-black">Allow Messages</h3>
                    <p className="text-sm text-gray-600">Receive DMs from other users</p>
                  </div>
                  <Switch defaultChecked />
                </div>
                
                <div className="pt-4 border-t">
                  <Button variant="outline" className="w-full border-green-500 text-green-600">
                    Manage Privacy Settings
                  </Button>
                </div>
              </div>
            </motion.div>

            {/* Preferences */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <Globe className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-bold text-black">Preferences</h2>
              </div>
              
              <div className="space-y-6">
                <div>
                  <h3 className="font-semibold text-black mb-2">Language</h3>
                  <select className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500">
                    <option>English</option>
                    <option>Spanish</option>
                    <option>French</option>
                    <option>German</option>
                  </select>
                </div>
                
                <div>
                  <h3 className="font-semibold text-black mb-2">Time Zone</h3>
                  <select className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500">
                    <option>UTC-8 (Pacific)</option>
                    <option>UTC-5 (Eastern)</option>
                    <option>UTC+0 (GMT)</option>
                    <option>UTC+1 (CET)</option>
                  </select>
                </div>
                
                <div>
                  <h3 className="font-semibold text-black mb-2">Currency</h3>
                  <select className="w-full border-2 border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:border-green-500">
                    <option>USD ($)</option>
                    <option>EUR (€)</option>
                    <option>GBP (£)</option>
                    <option>JPY (¥)</option>
                  </select>
                </div>
              </div>
            </motion.div>

            {/* Account Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
            >
              <div className="flex items-center gap-3 mb-6">
                <LogOut className="h-6 w-6 text-green-500" />
                <h2 className="text-2xl font-bold text-black">Account</h2>
              </div>
              
              <div className="space-y-4">
                <Button variant="outline" className="w-full border-green-500 text-green-600">
                  Change Password
                </Button>
                
                <Button variant="outline" className="w-full border-green-500 text-green-600">
                  Download My Data
                </Button>
                
                <Button variant="outline" className="w-full border-yellow-500 text-yellow-600">
                  Deactivate Account
                </Button>
                
                <div className="pt-4 border-t">
                  <Button 
                    onClick={onLogout}
                    className="w-full bg-red-500 hover:bg-red-600 text-white font-bold"
                  >
                    Log Out
                  </Button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </motion.div>
  );
}
