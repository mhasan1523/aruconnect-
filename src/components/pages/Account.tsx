import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { User, ShoppingBag, Package, ToggleLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface AccountProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function Account({ onNavigate, userMode, onLogout }: AccountProps) {
  const [accountMode, setAccountMode] = useState<'consumer' | 'business'>('consumer');

  const purchases = [
    { id: "ORD-1234", item: "Custom Apparel Design", date: "Feb 8, 2026", status: "In Production", amount: "$299" },
    { id: "ORD-1189", item: "Tech Accessories", date: "Jan 25, 2026", status: "Delivered", amount: "$149" },
    { id: "ORD-1156", item: "Marketing Materials", date: "Jan 15, 2026", status: "Completed", amount: "$449" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="account" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <div className="flex items-center justify-between mb-8">
            <h1 className="text-4xl font-bold text-white">Account</h1>
            
            {/* Mode Switcher */}
            <div className="flex items-center gap-4 bg-white border-2 border-green-500 rounded-lg p-2">
              <button
                onClick={() => setAccountMode('consumer')}
                className={`px-6 py-2 rounded font-medium transition-colors ${
                  accountMode === 'consumer'
                    ? 'bg-green-500 text-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                Consumer
              </button>
              <button
                onClick={() => setAccountMode('business')}
                className={`px-6 py-2 rounded font-medium transition-colors ${
                  accountMode === 'business'
                    ? 'bg-green-500 text-black'
                    : 'text-gray-600 hover:text-black'
                }`}
              >
                Business
              </button>
            </div>
          </div>

          <div className="grid grid-cols-3 gap-6 mb-8">
            {/* Profile Card */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <User className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-4">Profile</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><span className="font-semibold">Name:</span> John Doe</p>
                <p><span className="font-semibold">Email:</span> john@example.com</p>
                <p><span className="font-semibold">Member since:</span> Jan 2026</p>
                <p><span className="font-semibold">Status:</span> {userMode === 'verified' ? 'Verified' : 'Guest'}</p>
              </div>
              <Button className="w-full mt-4 bg-green-500 hover:bg-green-600 text-black font-bold">
                Edit Profile
              </Button>
            </motion.div>

            {/* Quick Stats */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <ShoppingBag className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-4">Quick Stats</h3>
              <div className="space-y-3">
                <div>
                  <p className="text-sm text-gray-600">Total Orders</p>
                  <p className="text-2xl font-bold text-black">12</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Active Projects</p>
                  <p className="text-2xl font-bold text-black">3</p>
                </div>
                <div>
                  <p className="text-sm text-gray-600">Rewards Points</p>
                  <p className="text-2xl font-bold text-green-500">1,240</p>
                </div>
              </div>
            </motion.div>

            {/* Quick Actions */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="bg-white border-2 border-green-500 rounded-lg p-6 shadow-lg shadow-green-500/20"
            >
              <Package className="h-8 w-8 text-green-500 mb-4" />
              <h3 className="font-bold text-black mb-4">Quick Actions</h3>
              <div className="space-y-3">
                <Button variant="outline" className="w-full border-green-500 text-green-600">
                  New Order
                </Button>
                <Button variant="outline" className="w-full border-green-500 text-green-600">
                  Track Package
                </Button>
                <Button variant="outline" className="w-full border-green-500 text-green-600">
                  Contact Support
                </Button>
              </div>
            </motion.div>
          </div>

          {/* Purchase History */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20"
          >
            <h2 className="text-2xl font-bold text-black mb-6">Purchase History</h2>
            <div className="space-y-4">
              {purchases.map((purchase, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-4 border-2 border-gray-200 rounded-lg hover:border-green-300 transition-colors"
                >
                  <div className="flex-1">
                    <h3 className="font-bold text-black">{purchase.item}</h3>
                    <p className="text-sm text-gray-600">Order ID: {purchase.id} • {purchase.date}</p>
                  </div>
                  <div className="flex items-center gap-6">
                    <span className={`px-3 py-1 rounded-full text-xs font-medium ${
                      purchase.status === 'Delivered' || purchase.status === 'Completed'
                        ? 'bg-green-100 text-green-700'
                        : 'bg-blue-100 text-blue-700'
                    }`}>
                      {purchase.status}
                    </span>
                    <span className="font-bold text-black">{purchase.amount}</span>
                    <Button variant="outline" size="sm" className="border-green-500 text-green-600">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
