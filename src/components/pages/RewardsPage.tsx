import { motion, AnimatePresence } from 'motion/react';
import { PageType } from '../../App';
import { Trophy, Gift, Star, Award, ChevronLeft, ChevronRight, Play, Check, X, ArrowLeft } from 'lucide-react';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';

interface RewardsPageProps {
  onNavigate: (page: PageType) => void;
}

export function RewardsPage({ onNavigate }: RewardsPageProps) {
  const [isSpinning, setIsSpinning] = useState(false);
  const [rotation, setRotation] = useState(0);
  const [wonPrize, setWonPrize] = useState<string | null>(null);
  const [currentSlide, setCurrentSlide] = useState(0);
  const [winningIndex, setWinningIndex] = useState<number | null>(null);
  const [claimedRewards, setClaimedRewards] = useState<Set<number>>(new Set());
  const [claimingReward, setClaimingReward] = useState<number | null>(null);
  const [showClaimSuccess, setShowClaimSuccess] = useState(false);
  const [selectedReward, setSelectedReward] = useState<number | null>(null);

  const prizes = [
    { name: 'Sarah M.', fullName: 'Sarah M.', color: '#39D353' },
    { name: 'James K.', fullName: 'James K.', color: '#f59e0b' },
    { name: 'Emily R.', fullName: 'Emily R.', color: '#ef4444' },
    { name: 'Michael T.', fullName: 'Michael T.', color: '#8b5cf6' },
    { name: 'Jessica L.', fullName: 'Jessica L.', color: '#06b6d4' },
    { name: 'David P.', fullName: 'David P.', color: '#ec4899' },
  ];

  const winners = [
    { name: 'Sarah M.', prize: '$500 Credit', date: 'Feb 10, 2026' },
    { name: 'James K.', prize: 'Free Project', date: 'Feb 3, 2026' },
    { name: 'Emily R.', prize: '$250 Credit', date: 'Jan 27, 2026' },
    { name: 'Michael T.', prize: '$100 Credit', date: 'Jan 20, 2026' },
  ];

  const rewards = [
    { 
      icon: Gift, 
      title: '10% Off Coupon', 
      points: 500,
      description: 'Save on your next project',
      category: 'Discount',
      image: 'https://images.unsplash.com/photo-1563302111-eab4b145e6c9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxnaWZ0JTIwY2FyZCUyMGNvdXBvbnxlbnwxfHx8fDE3NzE2MTM3NDJ8MA&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      icon: Star, 
      title: 'Premium Support', 
      points: 1000,
      description: '24/7 priority assistance',
      category: 'Support Access',
      image: 'https://images.unsplash.com/photo-1741770067276-a10e15ff5197?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjdXN0b21lciUyMHN1cHBvcnQlMjBoZWFkcGhvbmVzfGVufDF8fHx8MTc3MTYxMzc0Mnww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      icon: Award, 
      title: 'Featured Badge', 
      points: 1500,
      description: 'Highlight your profile',
      category: 'Profile Badge',
      image: 'https://images.unsplash.com/photo-1613825787346-ef9c6189774b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmZWF0dXJlZCUyMGJhZGdlJTIwYXdhcmQlMjBtZWRhbCUyMGFjaGlldmVtZW50fGVufDF8fHx8MTc3MTYxMzczOHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
    { 
      icon: Trophy, 
      title: 'Priority Processing', 
      points: 2000,
      description: 'Fast-track your requests',
      category: 'Service Upgrade',
      image: 'https://images.unsplash.com/photo-1646920912229-bc0d5d94e68b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmYXN0JTIwcHJpb3JpdHklMjBleHByZXNzJTIwZGVsaXZlcnklMjBzZXJ2aWNlfGVufDF8fHx8MTc3MTYxMzczOHww&ixlib=rb-4.1.0&q=80&w=1080'
    },
  ];

  const mediaSlides = [
    {
      type: 'image' as const,
      url: 'https://images.unsplash.com/photo-1680974456835-ec0e9ecea995?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMGhvbGRpbmclMjBnaWZ0JTIwcHJpemUlMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NzE2MDA3OTZ8MA&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Sarah M. with her $500 prize',
      quote: 'I never thought I would win! This platform is incredible.',
    },
    {
      type: 'video' as const,
      url: 'https://images.unsplash.com/photo-1758518731027-78a22c8852ec?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxleGNpdGVkJTIwd2lubmVyJTIwY2VsZWJyYXRpbmclMjBzdWNjZXNzfGVufDF8fHx8MTc3MTYwMDc5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'James K. Video Testimonial',
      quote: 'Watch how winning changed my creative journey',
    },
    {
      type: 'testimonial' as const,
      name: 'Emily R.',
      image: 'https://images.unsplash.com/photo-1658909835269-e76abd3ffb5d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3aW5uZXIlMjB0ZXN0aW1vbmlhbCUyMHBvcnRyYWl0JTIwc21pbGluZ3xlbnwxfHx8fDE3NzE2MDA3OTd8MA&ixlib=rb-4.1.0&q=80&w=1080',
      quote: 'Winning on Aruconnect felt surreal. The prize wheel is fair and exciting!',
      prize: '$250 Credit',
    },
    {
      type: 'image' as const,
      url: 'https://images.unsplash.com/photo-1770223914240-37cd5d74e08a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBjZWxlYnJhdGluZyUyMGFjaGlldmVtZW50JTIwam95fGVufDF8fHx8MTc3MTYwMDc5N3ww&ixlib=rb-4.1.0&q=80&w=1080',
      caption: 'Michael T. celebrating his win',
      quote: 'The moment I saw my name on the wheel was unforgettable!',
    },
    {
      type: 'testimonial' as const,
      name: 'Jessica L.',
      image: 'https://images.unsplash.com/photo-1716749652823-92e7e6bf7623?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoYXBweSUyMHBlcnNvbiUyMHRlY2glMjBnYWRnZXQlMjBwcml6ZXxlbnwxfHx8fDE3NzE2MDA3OTh8MA&ixlib=rb-4.1.0&q=80&w=1080',
      quote: 'Not only did I win, but the entire experience on Aruconnect has been premium and professional.',
      prize: 'Premium Support Access',
    },
  ];

  const handleSpin = () => {
    if (isSpinning) return;
    setIsSpinning(true);
    setWonPrize(null);
    setWinningIndex(null);
    
    // Calculate which prize to land on (random)
    const randomPrizeIndex = Math.floor(Math.random() * prizes.length);
    const degreesPerSegment = 360 / prizes.length;
    
    // Calculate target angle - adjust to point at top marker
    // We need to account for the pointer at the top
    const targetAngle = (360 - (randomPrizeIndex * degreesPerSegment)) - (degreesPerSegment / 2);
    
    // Add multiple rotations for effect (6-8 full rotations)
    const fullRotations = 6 + Math.floor(Math.random() * 3);
    const finalRotation = rotation + (fullRotations * 360) + targetAngle;
    
    setRotation(finalRotation);
    
    // Set the won prize and stop spinning after animation (6 seconds)
    setTimeout(() => {
      setWonPrize(prizes[randomPrizeIndex].name);
      setWinningIndex(randomPrizeIndex);
      setIsSpinning(false);
    }, 6000);
  };

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % mediaSlides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + mediaSlides.length) % mediaSlides.length);
  };

  const handleClaim = (index: number) => {
    setClaimingReward(index);
    setTimeout(() => {
      setClaimedRewards(new Set([...claimedRewards, index]));
      setClaimingReward(null);
      setShowClaimSuccess(true);
      setTimeout(() => {
        setShowClaimSuccess(false);
      }, 3000);
    }, 1000);
  };

  // ESC key handler for closing reward details modal
  useEffect(() => {
    const handleEscKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && selectedReward !== null) {
        setSelectedReward(null);
      }
    };

    window.addEventListener('keydown', handleEscKey);
    return () => window.removeEventListener('keydown', handleEscKey);
  }, [selectedReward]);

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8 w-full max-w-full overflow-x-hidden">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8 w-full">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 w-full max-w-full min-w-0"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            <span className="text-[#39D353]">Rewards</span> & Prizes
          </h1>
          <p className="text-xl text-gray-300">
            Earn rewards and enter our weekly prize draw
          </p>
        </motion.div>

        {/* Winner Media Slideshow */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-12"
        >
          <h3 className="text-2xl font-bold text-white mb-6">Winner Stories</h3>
          
          <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl overflow-hidden">
            <div className="relative h-[600px]">
              {/* Slides */}
              {mediaSlides.map((slide, index) => (
                <motion.div
                  key={index}
                  initial={false}
                  animate={{
                    opacity: currentSlide === index ? 1 : 0,
                    x: currentSlide === index ? 0 : currentSlide < index ? 100 : -100,
                  }}
                  transition={{ duration: 0.5 }}
                  className="absolute inset-0"
                  style={{ pointerEvents: currentSlide === index ? 'auto' : 'none' }}
                >
                  {slide.type === 'image' && (
                    <div className="h-full flex flex-col">
                      <div className="flex-1 relative overflow-hidden">
                        <img
                          src={slide.url}
                          alt={slide.caption}
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/50 to-transparent"></div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <p className="text-white text-2xl font-bold mb-2">{slide.caption}</p>
                        <p className="text-gray-300 text-lg italic">"{slide.quote}"</p>
                      </div>
                    </div>
                  )}

                  {slide.type === 'video' && (
                    <div className="h-full flex flex-col">
                      <div className="flex-1 relative overflow-hidden bg-black flex items-center justify-center">
                        <img
                          src={slide.url}
                          alt={slide.caption}
                          className="w-full h-full object-cover opacity-60"
                        />
                        <div className="absolute inset-0 flex items-center justify-center">
                          <div className="w-24 h-24 bg-[#39D353] rounded-full flex items-center justify-center cursor-pointer hover:bg-[#2ec248] transition-all">
                            <Play className="h-12 w-12 text-black ml-1" fill="black" />
                          </div>
                        </div>
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent"></div>
                      </div>
                      <div className="absolute bottom-0 left-0 right-0 p-8">
                        <p className="text-white text-2xl font-bold mb-2">{slide.caption}</p>
                        <p className="text-gray-300 text-lg italic">"{slide.quote}"</p>
                      </div>
                    </div>
                  )}

                  {slide.type === 'testimonial' && (
                    <div className="h-full flex items-center justify-center p-12">
                      <div className="max-w-4xl mx-auto text-center">
                        <div className="mb-8">
                          <img
                            src={slide.image}
                            alt={slide.name}
                            className="w-32 h-32 rounded-full mx-auto object-cover border-4 border-[#39D353] shadow-[0_0_30px_rgba(57,211,83,0.3)]"
                          />
                        </div>
                        <p className="text-3xl md:text-4xl text-white font-bold mb-6 italic leading-relaxed">
                          "{slide.quote}"
                        </p>
                        <div className="flex items-center justify-center gap-3">
                          <p className="text-xl text-gray-300 font-semibold">{slide.name}</p>
                          <div className="w-2 h-2 bg-[#39D353] rounded-full"></div>
                          <p className="text-lg text-[#39D353]">{slide.prize}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}

              {/* Navigation Arrows */}
              <button
                onClick={prevSlide}
                className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#0A0A0F]/80 border border-[#2a2d34] rounded-full flex items-center justify-center hover:bg-[#39D353] hover:border-[#39D353] transition-all group z-10"
              >
                <ChevronLeft className="h-6 w-6 text-white" />
              </button>
              <button
                onClick={nextSlide}
                className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-[#0A0A0F]/80 border border-[#2a2d34] rounded-full flex items-center justify-center hover:bg-[#39D353] hover:border-[#39D353] transition-all group z-10"
              >
                <ChevronRight className="h-6 w-6 text-white" />
              </button>

              {/* Slide Indicators */}
              <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
                {mediaSlides.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentSlide(index)}
                    className={`w-2 h-2 rounded-full transition-all ${
                      currentSlide === index
                        ? 'bg-[#39D353] w-8'
                        : 'bg-gray-600 hover:bg-gray-400'
                    }`}
                  />
                ))}
              </div>
            </div>
          </div>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 mb-12">
          {/* Prize Wheel */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-white">Weekly Prize Wheel</h3>
              <div className="px-3 py-1 bg-[#39D353]/20 border border-[#39D353]/40 rounded-lg">
                <p className="text-xs font-semibold text-[#39D353]">ACTIVE</p>
              </div>
            </div>

            {/* Countdown & Last Winner */}
            <div className="grid grid-cols-2 gap-4 mb-6">
              <div className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">Next Spin In</p>
                <p className="text-2xl font-bold text-[#39D353]">3 Days</p>
              </div>
              <div className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4">
                <p className="text-xs text-gray-400 mb-1">Last Winner</p>
                <p className="text-sm font-semibold text-white">Sarah M.</p>
                <p className="text-xs text-[#39D353]">$500 Credit</p>
              </div>
            </div>
            
            <div className="relative mb-8 flex items-center justify-center">
              {/* Subtle glow animation around wheel */}
              <div className="absolute inset-0 rounded-full bg-[#39D353]/5 blur-3xl animate-pulse"></div>
              
              {/* Wheel container - Responsive sizing for mobile */}
              <div className="w-full max-w-[280px] md:max-w-none md:w-96 aspect-square relative mx-auto">
                {/* The rotating wheel */}
                <motion.div 
                  className={`w-full h-full rounded-full transition-all duration-700`}
                  style={{
                    filter: isSpinning ? 'blur(0.5px)' : 'blur(0px)',
                  }}
                  animate={{ rotate: rotation }}
                  transition={{
                    duration: 6,
                    ease: [0.16, 0.68, 0.38, 0.98],
                  }}
                >
                  {/* SVG Wheel with perfect circular segments */}
                  <svg 
                    viewBox="0 0 400 400" 
                    className={`w-full h-full rounded-full transition-all duration-700 ${
                      wonPrize && !isSpinning 
                        ? 'drop-shadow-[0_0_30px_rgba(57,211,83,0.6)]' 
                        : 'drop-shadow-[0_0_20px_rgba(57,211,83,0.3)]'
                    }`}
                  >
                    {/* Circular mask definition */}
                    <defs>
                      <clipPath id="wheelClip">
                        <circle cx="200" cy="200" r="190" />
                      </clipPath>
                    </defs>
                    
                    {/* Dark background circle */}
                    <circle cx="200" cy="200" r="200" fill="#0B0D10" />
                    
                    {/* Segments group with circular clipping */}
                    <g clipPath="url(#wheelClip)">
                      {prizes.map((prize, index) => {
                        const angle = index * 60;
                        const startAngle = angle - 90; // Start from top
                        const endAngle = startAngle + 60;
                        
                        // Convert to radians
                        const startRad = (startAngle * Math.PI) / 180;
                        const endRad = (endAngle * Math.PI) / 180;
                        
                        // Calculate path points
                        const x1 = 200 + 200 * Math.cos(startRad);
                        const y1 = 200 + 200 * Math.sin(startRad);
                        const x2 = 200 + 200 * Math.cos(endRad);
                        const y2 = 200 + 200 * Math.sin(endRad);
                        
                        const isWinner = winningIndex === index && !isSpinning;
                        
                        return (
                          <g key={index}>
                            {/* Pie segment */}
                            <path
                              d={`M 200 200 L ${x1} ${y1} A 200 200 0 0 1 ${x2} ${y2} Z`}
                              fill={prize.color}
                              className={`transition-all duration-700 ${
                                isWinner ? 'brightness-[1.3]' : ''
                              }`}
                            />
                            
                            {/* Subtle gradient overlay */}
                            <path
                              d={`M 200 200 L ${x1} ${y1} A 200 200 0 0 1 ${x2} ${y2} Z`}
                              fill="url(#segmentGradient)"
                              opacity="0.15"
                            />
                            
                            {/* Segment divider line */}
                            <line
                              x1="200"
                              y1="200"
                              x2={x1}
                              y2={y1}
                              stroke="#0B0D10"
                              strokeWidth="2"
                              opacity="0.5"
                            />
                          </g>
                        );
                      })}
                    </g>
                    
                    {/* Gradient definition */}
                    <defs>
                      <radialGradient id="segmentGradient" cx="70%" cy="30%">
                        <stop offset="0%" stopColor="white" stopOpacity="1" />
                        <stop offset="100%" stopColor="white" stopOpacity="0" />
                      </radialGradient>
                    </defs>
                    
                    {/* Green outer ring */}
                    <circle 
                      cx="200" 
                      cy="200" 
                      r="190" 
                      fill="none" 
                      stroke="#39D353"
                      strokeWidth="6"
                      className={`transition-all duration-700 ${
                        wonPrize && !isSpinning 
                          ? 'drop-shadow-[0_0_20px_rgba(57,211,83,0.8)]' 
                          : ''
                      }`}
                    />
                    
                    {/* Text labels */}
                    {prizes.map((prize, index) => {
                      const angle = index * 60;
                      const textAngle = angle + 30; // Center of segment
                      const textRad = ((textAngle - 90) * Math.PI) / 180;
                      
                      // Position text 60% from center
                      const textX = 200 + 110 * Math.cos(textRad);
                      const textY = 200 + 110 * Math.sin(textRad);
                      
                      return (
                        <text
                          key={`text-${index}`}
                          x={textX}
                          y={textY}
                          fill="white"
                          fontSize="14"
                          fontWeight="bold"
                          textAnchor="middle"
                          dominantBaseline="middle"
                          transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                          style={{
                            textShadow: '0 2px 8px rgba(0,0,0,0.8)',
                            filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.9))',
                          }}
                        >
                          {prize.name}
                        </text>
                      );
                    })}
                    
                    {/* Center white circle */}
                    <circle cx="200" cy="200" r="50" fill="white" />
                    
                    {/* Center inner circle with gradient */}
                    <circle cx="200" cy="200" r="45" fill="url(#centerGradient)" />
                    
                    <defs>
                      <linearGradient id="centerGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                        <stop offset="0%" stopColor="#0B0D10" />
                        <stop offset="100%" stopColor="#1a1d24" />
                      </linearGradient>
                    </defs>
                  </svg>
                  
                  {/* Center gift icon - positioned absolutely on top of SVG */}
                  <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                    <motion.div
                      animate={wonPrize && !isSpinning ? { 
                        scale: [1, 1.2, 1],
                        rotate: [0, 360]
                      } : {}}
                      transition={{ 
                        duration: 1.5, 
                        ease: "easeInOut",
                        repeat: wonPrize && !isSpinning ? 1 : 0
                      }}
                    >
                      {wonPrize && !isSpinning && (
                        <div className="absolute inset-0 rounded-full bg-[#39D353] blur-xl opacity-60 scale-150"></div>
                      )}
                      <Gift className="h-10 w-10 text-[#39D353] relative z-10" strokeWidth={2.5} />
                    </motion.div>
                  </div>
                </motion.div>
                
                {/* Pointer at top - outside the rotating wheel */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-3 z-30">
                  <div className="relative">
                    <div className="w-0 h-0 border-l-[12px] border-r-[12px] border-t-[18px] border-l-transparent border-r-transparent border-t-white drop-shadow-[0_3px_8px_rgba(0,0,0,0.4)]"></div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 w-3 h-3 bg-[#39D353] rounded-full shadow-[0_0_8px_rgba(57,211,83,0.8)]"></div>
                  </div>
                </div>
              </div>
            </div>

            <Button
              onClick={handleSpin}
              disabled={isSpinning}
              className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-bold py-6 text-base rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-[0_4px_20px_rgba(57,211,83,0.3)] hover:shadow-[0_6px_28px_rgba(57,211,83,0.4)] hover:scale-[1.01]"
            >
              {isSpinning ? (
                <span className="flex items-center justify-center gap-3">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="w-5 h-5 border-3 border-black border-t-transparent rounded-full"
                  />
                  Spinning...
                </span>
              ) : (
                'Spin the Wheel!'
              )}
            </Button>
            
            {/* Prize Result */}
            <AnimatePresence>
              {wonPrize && !isSpinning && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -5 }}
                  transition={{ 
                    type: "spring",
                    stiffness: 250,
                    damping: 18
                  }}
                  className="mt-6 bg-gradient-to-br from-[#39D353]/25 via-[#39D353]/10 to-[#39D353]/5 border-2 border-[#39D353] rounded-xl p-6 text-center relative overflow-hidden shadow-[0_8px_32px_rgba(57,211,83,0.2)]"
                >
                  <motion.div 
                    className="absolute inset-0 bg-gradient-to-r from-transparent via-[#39D353]/10 to-transparent"
                    animate={{ x: ['-100%', '100%'] }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                  />
                  <p className="text-[#39D353] font-bold text-xl relative z-10 flex items-center justify-center gap-2">
                    <span className="text-2xl">🎉</span>
                    <span>You won: {wonPrize}</span>
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
            
            <p className="text-center text-sm text-gray-400 mt-4 mb-6">
              Spins once per week through system coding.
            </p>

            {/* Clarification text */}
            <div className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 text-sm text-gray-400 space-y-2">
              <p>Each week, the system performs one automated draw.</p>
              <p>One segment represents your account.</p>
              <p>Other segments represent active users.</p>
              <p>The center displays the featured reward for that week.</p>
            </div>
          </motion.div>

          {/* Winner Gallery */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6">Winners History</h3>
            
            <div className="space-y-4">
              {winners.map((winner, index) => (
                <div
                  key={index}
                  className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4 flex items-center justify-between hover:border-[#39D353]/50 transition-all"
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full"></div>
                    <div>
                      <p className="text-white font-semibold">{winner.name}</p>
                      <p className="text-sm text-gray-400">{winner.date}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Trophy className="h-5 w-5 text-[#39D353] mb-1 ml-auto" />
                    <p className="text-sm font-medium text-[#39D353]">{winner.prize}</p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 bg-[#39D353]/10 border border-[#39D353]/30 rounded-xl p-4">
              <p className="text-center text-white font-medium">
                Next draw in 3 days
              </p>
            </div>
          </motion.div>
        </div>

        {/* Claimable Rewards */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-bold text-white mb-6">Rewards History</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {rewards.map((reward, index) => {
              const Icon = reward.icon;
              const isClaimed = claimedRewards.has(index);
              const isClaiming = claimingReward === index;
              
              return (
                <div
                  key={index}
                  className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl overflow-hidden hover:border-[#39D353]/50 transition-all"
                >
                  {/* Reward Image */}
                  <div className="aspect-video w-full bg-[#0B0D10] border-b border-[#2a2d34] overflow-hidden relative">
                    <img 
                      src={reward.image}
                      alt={reward.title}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent"></div>
                  </div>
                  
                  <div className="p-6">
                    <div className="w-16 h-16 bg-[#39D353]/20 rounded-2xl flex items-center justify-center mb-4">
                      <Icon className="h-8 w-8 text-[#39D353]" />
                    </div>
                    <h4 className="text-white font-bold mb-2">{reward.title}</h4>
                    <p className="text-sm text-gray-400 mb-1">{reward.description}</p>
                    <p className="text-xs text-[#39D353] font-semibold mb-4">{reward.points} points</p>
                    
                    {/* View Details Button */}
                    <button
                      onClick={() => setSelectedReward(index)}
                      className="w-full mb-2 px-4 py-2 text-sm text-[#39D353] hover:text-[#39D353]/80 border border-[#2a2d34] hover:border-[#39D353]/50 rounded-lg transition-all active:scale-[0.98]"
                    >
                      View Details
                    </button>
                    
                    <Button
                      className={`w-full font-semibold rounded-xl transition-all ${
                        isClaimed 
                          ? 'bg-[#39D353]/30 text-[#39D353] cursor-not-allowed hover:bg-[#39D353]/30' 
                          : 'bg-[#39D353] hover:bg-[#2ec248] text-black active:scale-[0.98]'
                      }`}
                      onClick={() => handleClaim(index)}
                      disabled={isClaimed || isClaiming}
                    >
                      {isClaiming ? (
                        <span className="flex items-center justify-center gap-2">
                          <motion.div
                            animate={{ rotate: 360 }}
                            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                            className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                          />
                          Claiming...
                        </span>
                      ) : isClaimed ? (
                        <span className="flex items-center justify-center gap-2">
                          <Check className="h-4 w-4" />
                          Claimed
                        </span>
                      ) : (
                        'Claim'
                      )}
                    </Button>
                  </div>
                </div>
              );
            })}
          </div>
          {showClaimSuccess && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
              className="mt-4 bg-[#39D353]/10 border border-[#39D353]/30 rounded-xl p-4 text-center"
            >
              <p className="text-white font-medium">
                Reward claimed successfully!
              </p>
            </motion.div>
          )}
        </motion.div>
      </div>
      
      {/* Prize Details Modal */}
      <AnimatePresence>
        {selectedReward !== null && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50"
              onClick={() => setSelectedReward(null)}
            />
            
            {/* Modal */}
            <div className="fixed inset-0 z-50 flex items-center justify-center p-4 md:p-6">
              <motion.div
                initial={{ opacity: 0, scale: 0.95, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, y: 20 }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
                className="w-full max-w-2xl mx-auto bg-[#1a1d24] border border-[#2a2d34] rounded-2xl overflow-hidden shadow-premium relative"
                onClick={(e) => e.stopPropagation()}
              >
                {(() => {
                  const reward = rewards[selectedReward];
                  const Icon = reward.icon;
                  return (
                    <>
                      {/* Hero Image */}
                      <div className="aspect-video w-full bg-[#0B0D10] border-b border-[#2a2d34] overflow-hidden relative">
                        {/* Blurred background */}
                        <img 
                          src={reward.image}
                          alt=""
                          className="absolute inset-0 w-full h-full object-cover blur-2xl opacity-30 scale-110"
                        />
                        
                        {/* Main image - centered and fully visible */}
                        <img 
                          src={reward.image}
                          alt={reward.title}
                          className="relative w-full h-full object-contain"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#0B0D10] via-transparent to-transparent pointer-events-none"></div>
                        
                        {/* Close button */}
                        <button
                          onClick={() => setSelectedReward(null)}
                          className="absolute top-4 right-4 w-10 h-10 bg-[#0B0D10]/80 border border-[#2a2d34] rounded-full flex items-center justify-center hover:bg-[#39D353] hover:border-[#39D353] transition-all active:scale-[0.95] z-10"
                        >
                          <svg className="w-5 h-5 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                      
                      {/* Content */}
                      <div className="p-6 md:p-8">
                        {/* Back Navigation */}
                        <button
                          onClick={() => setSelectedReward(null)}
                          className="flex items-center gap-2 text-gray-400 hover:text-[#39D353] transition-colors mb-6 group"
                        >
                          <ArrowLeft className="h-5 w-5 group-hover:-translate-x-1 transition-transform" />
                          <span className="font-medium">Back to Rewards</span>
                        </button>

                        <div className="flex items-start gap-4 mb-6">
                          <div className="w-16 h-16 bg-[#39D353]/20 rounded-2xl flex items-center justify-center flex-shrink-0">
                            <Icon className="h-8 w-8 text-[#39D353]" />
                          </div>
                          <div className="flex-1">
                            <h2 className="text-2xl md:text-3xl font-bold text-white mb-2">{reward.title}</h2>
                            <div className="flex items-center gap-3 flex-wrap">
                              <span className="px-3 py-1 bg-[#39D353]/10 border border-[#39D353]/30 rounded-lg text-sm font-semibold text-[#39D353]">
                                {reward.points} points
                              </span>
                              <span className="px-3 py-1 bg-white/5 border border-white/10 rounded-lg text-sm text-gray-300">
                                {reward.category}
                              </span>
                            </div>
                          </div>
                        </div>
                        
                        <div className="space-y-6">
                          {/* Description */}
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-2">Description</h3>
                            <p className="text-gray-300 leading-relaxed">
                              {reward.description}. This exclusive reward is available to all verified members who have accumulated enough points through platform activity.
                            </p>
                          </div>
                          
                          {/* Features */}
                          <div>
                            <h3 className="text-lg font-semibold text-white mb-3">What's Included</h3>
                            <ul className="space-y-2">
                              <li className="flex items-start gap-3 text-gray-300">
                                <Check className="h-5 w-5 text-[#39D353] flex-shrink-0 mt-0.5" />
                                <span>Full access to {reward.title} benefits</span>
                              </li>
                              <li className="flex items-start gap-3 text-gray-300">
                                <Check className="h-5 w-5 text-[#39D353] flex-shrink-0 mt-0.5" />
                                <span>Instant activation upon claiming</span>
                              </li>
                              <li className="flex items-start gap-3 text-gray-300">
                                <Check className="h-5 w-5 text-[#39D353] flex-shrink-0 mt-0.5" />
                                <span>Valid for 30 days from activation</span>
                              </li>
                              <li className="flex items-start gap-3 text-gray-300">
                                <Check className="h-5 w-5 text-[#39D353] flex-shrink-0 mt-0.5" />
                                <span>Can be combined with other rewards</span>
                              </li>
                            </ul>
                          </div>
                          
                          {/* How to Claim */}
                          <div className="bg-[#0B0D10] border border-[#2a2d34] rounded-xl p-4">
                            <h3 className="text-base font-semibold text-white mb-2">How to Claim</h3>
                            <ol className="space-y-2 text-sm text-gray-400">
                              <li className="flex gap-2">
                                <span className="text-[#39D353] font-semibold">1.</span>
                                <span>Ensure you have at least {reward.points} points in your account</span>
                              </li>
                              <li className="flex gap-2">
                                <span className="text-[#39D353] font-semibold">2.</span>
                                <span>Click the \"Claim\" button below</span>
                              </li>
                              <li className="flex gap-2">
                                <span className="text-[#39D353] font-semibold">3.</span>
                                <span>Points will be deducted automatically</span>
                              </li>
                              <li className="flex gap-2">
                                <span className="text-[#39D353] font-semibold">4.</span>
                                <span>Reward will be activated and visible in your account</span>
                              </li>
                            </ol>
                          </div>
                          
                          {/* Action Buttons */}
                          <div className="flex gap-3 pt-2">
                            <Button
                              onClick={() => {
                                handleClaim(selectedReward);
                                setTimeout(() => setSelectedReward(null), 1500);
                              }}
                              disabled={claimedRewards.has(selectedReward) || claimingReward === selectedReward}
                              className={`flex-1 font-semibold rounded-xl py-3 transition-all ${
                                claimedRewards.has(selectedReward)
                                  ? 'bg-[#39D353]/30 text-[#39D353] cursor-not-allowed hover:bg-[#39D353]/30'
                                  : 'bg-[#39D353] hover:bg-[#2ec248] text-black shadow-[0_4px_16px_rgba(57,211,83,0.25)] active:scale-[0.98]'
                              }`}
                            >
                              {claimingReward === selectedReward ? (
                                <span className="flex items-center justify-center gap-2">
                                  <motion.div
                                    animate={{ rotate: 360 }}
                                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                                    className="w-4 h-4 border-2 border-black border-t-transparent rounded-full"
                                  />
                                  Claiming...
                                </span>
                              ) : claimedRewards.has(selectedReward) ? (
                                <span className="flex items-center justify-center gap-2">
                                  <Check className="h-5 w-5" />
                                  Claimed
                                </span>
                              ) : (
                                `Claim for ${reward.points} Points`
                              )}
                            </Button>
                            <button
                              onClick={() => setSelectedReward(null)}
                              className="px-6 py-3 border border-[#2a2d34] text-white font-semibold rounded-xl hover:bg-white/5 transition-all active:scale-[0.98]"
                            >
                              Close
                            </button>
                          </div>
                        </div>
                      </div>
                    </>
                  );
                })()}
              </motion.div>
            </div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}