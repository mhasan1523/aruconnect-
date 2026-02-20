import { useState } from 'react';
import { motion } from 'motion/react';
import { Facebook, Twitter, Instagram, Linkedin, ChevronRight } from 'lucide-react';
import { Button } from './ui/button';
import { NewsTicker } from './NewsTicker';

interface LandingPageProps {
  onContinueAsGuest: () => void;
  onSignUp: () => void;
}

export function LandingPage({ onContinueAsGuest, onSignUp }: LandingPageProps) {
  const [showMoreAbout, setShowMoreAbout] = useState(false);

  const reviews = [
    { name: "Sarah M.", text: "Incredible service! The custom design exceeded my expectations.", rating: 5 },
    { name: "James K.", text: "Professional team, great communication throughout the process.", rating: 5 },
    { name: "Emily R.", text: "Best platform for connecting with talented creators.", rating: 5 },
    { name: "Michael T.", text: "Quality work and fast delivery. Highly recommend!", rating: 5 },
  ];

  const creators = [
    { name: "Alex Design Studio", specialty: "Graphic Design", projects: 127 },
    { name: "Maria Creations", specialty: "Product Design", projects: 89 },
    { name: "Tech Innovators", specialty: "Digital Solutions", projects: 203 },
    { name: "Creative Minds Co.", specialty: "Branding", projects: 156 },
  ];

  const products = [
    { title: "Custom Apparel", category: "Fashion" },
    { title: "Tech Accessories", category: "Electronics" },
    { title: "Home Decor", category: "Interior" },
    { title: "Promotional Items", category: "Marketing" },
  ];

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      {/* Top Navigation */}
      <nav className="bg-white border-b-2 border-green-500">
        <div className="max-w-[1440px] mx-auto px-8 py-4">
          <div className="flex items-center justify-center">
            <h1 className="text-2xl font-bold text-black">CLTC / Aruconnect</h1>
          </div>
        </div>
      </nav>

      <NewsTicker />

      {/* Hero Section */}
      <div className="max-w-[1440px] mx-auto px-8 py-16">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-16"
        >
          <h2 className="text-5xl font-bold text-white mb-4">
            Connect. Create. Collaborate.
          </h2>
          <p className="text-xl text-gray-300 mb-8">
            Your platform for meaningful creator-client relationships
          </p>
        </motion.div>

        {/* About Section */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="bg-white border-2 border-green-500 rounded-lg p-8 mb-12 shadow-lg shadow-green-500/20"
        >
          <h3 className="text-2xl font-bold text-black mb-4">About CLTC / Aruconnect</h3>
          <p className="text-gray-700 mb-4">
            We're building a platform that brings together creators and clients in a meaningful way. 
            Our mission is to facilitate authentic connections and quality collaborations.
          </p>
          
          {showMoreAbout && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              className="space-y-4 mb-4"
            >
              <p className="text-gray-700">
                CLTC (Create, Learn, Teach, Connect) is more than just a marketplace. We're a community 
                dedicated to fostering genuine relationships between creative professionals and clients who 
                value quality work.
              </p>
              <p className="text-gray-700">
                Our platform features identity verification, secure transactions, and a reward system 
                that recognizes both creators and clients for their contributions to the community.
              </p>
            </motion.div>
          )}

          <div className="flex items-center gap-6 mb-6">
            <Button 
              onClick={() => setShowMoreAbout(!showMoreAbout)}
              variant="outline"
              className="border-green-500 text-green-600 hover:bg-green-50"
            >
              {showMoreAbout ? 'Show Less' : 'I want more'}
              <ChevronRight className="ml-2 h-4 w-4" />
            </Button>
          </div>

          <div className="flex gap-4">
            <a href="#" className="text-gray-600 hover:text-green-500 transition-colors">
              <Facebook className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500 transition-colors">
              <Twitter className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500 transition-colors">
              <Instagram className="h-6 w-6" />
            </a>
            <a href="#" className="text-gray-600 hover:text-green-500 transition-colors">
              <Linkedin className="h-6 w-6" />
            </a>
          </div>
        </motion.div>

        {/* Client Reviews */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Client Reviews</h3>
          <div className="flex gap-6 overflow-x-auto pb-4">
            {reviews.map((review, index) => (
              <div
                key={index}
                className="bg-white border-2 border-green-500 rounded-lg p-6 min-w-[350px] shadow-lg shadow-green-500/20"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <span key={i} className="text-green-500">★</span>
                  ))}
                </div>
                <p className="text-gray-700 mb-4">"{review.text}"</p>
                <p className="text-sm font-semibold text-black">— {review.name}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Creator Profiles */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Featured Creators</h3>
          <div className="flex gap-6 overflow-x-auto pb-4">
            {creators.map((creator, index) => (
              <div
                key={index}
                className="bg-white border-2 border-green-500 rounded-lg p-6 min-w-[300px] shadow-lg shadow-green-500/20"
              >
                <div className="w-16 h-16 bg-green-500 rounded-full mb-4"></div>
                <h4 className="font-bold text-black mb-2">{creator.name}</h4>
                <p className="text-sm text-gray-600 mb-1">{creator.specialty}</p>
                <p className="text-xs text-gray-500">{creator.projects} projects completed</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Product Showcase */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Product Showcase</h3>
          <div className="flex gap-6 overflow-x-auto pb-4">
            {products.map((product, index) => (
              <div
                key={index}
                className="bg-white border-2 border-green-500 rounded-lg overflow-hidden min-w-[280px] shadow-lg shadow-green-500/20"
              >
                <div className="h-48 bg-gray-200"></div>
                <div className="p-6">
                  <h4 className="font-bold text-black mb-1">{product.title}</h4>
                  <p className="text-sm text-gray-600">{product.category}</p>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="flex justify-center gap-6"
        >
          <Button
            onClick={onSignUp}
            size="lg"
            className="bg-green-500 hover:bg-green-600 text-black font-bold px-12 py-6 text-lg"
          >
            Sign Up
          </Button>
          <Button
            onClick={onContinueAsGuest}
            size="lg"
            variant="outline"
            className="border-2 border-green-500 text-green-500 hover:bg-green-500 hover:text-black font-bold px-12 py-6 text-lg"
          >
            Continue as Guest
          </Button>
        </motion.div>

        <p className="text-center text-gray-400 text-sm mt-6">
          Note: Guests can explore the platform but cannot enter prize draws until they sign up
        </p>
      </div>
    </motion.div>
  );
}
