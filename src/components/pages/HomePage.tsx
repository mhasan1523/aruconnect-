import { motion } from 'motion/react';
import { PageType } from '../../App';
import { ArrowRight, Star, Shield, CheckCircle2, Play, TrendingUp, Users, Package } from 'lucide-react';
import { Button } from '../ui/button';
import { useState, useEffect } from 'react';
import { VerifiedBadge } from '../VerifiedBadge';

interface HomePageProps {
  onNavigate: (page: PageType) => void;
  isVerified: boolean;
}

export function HomePage({ onNavigate, isVerified }: HomePageProps) {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => setIsMobile(window.innerWidth < 768);
    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  const processSteps = [
    { 
      number: '1', 
      label: 'Client submits project',
      icon: Package,
      description: 'Define scope, budget, and timeline'
    },
    { 
      number: '2', 
      label: 'Relevant creators notified',
      icon: Users,
      description: 'Matched by skills and availability'
    },
    { 
      number: '3', 
      label: 'Creators express interest',
      icon: TrendingUp,
      description: 'Proposals and portfolios reviewed'
    },
    { 
      number: '4', 
      label: 'Client selects creators',
      icon: CheckCircle2,
      description: 'Choose the perfect match'
    },
    { 
      number: '5', 
      label: 'Automated setup',
      icon: Shield,
      description: 'Meetings & milestones configured'
    },
    { 
      number: '6', 
      label: 'Production & tracking',
      icon: Package,
      description: 'Live updates through delivery'
    },
  ];

  const trustFeatures = [
    {
      icon: Shield,
      title: 'Identity Verification',
      description: 'Secure third-party document verification for all creators',
    },
    {
      icon: CheckCircle2,
      title: 'Verified Badges',
      description: 'Displayed on profiles, tasks, and all communications',
    },
    {
      icon: Package,
      title: 'Protected Workflow',
      description: 'Milestone-based approvals with manufacturing & courier tracking',
    },
  ];

  const testimonials = [
    {
      name: 'Sarah Chen',
      role: 'CEO, TechVentures',
      avatar: 'SC',
      rating: 5,
      text: 'The structured workflow and verified creators gave us complete confidence. Exceeded our expectations.',
      verified: true,
    },
    {
      name: 'Marcus Rodriguez',
      role: 'Creative Director, BrandLab',
      avatar: 'MR',
      rating: 5,
      text: 'Professional platform with incredible talent. The transparency throughout the process is unmatched.',
      verified: true,
    },
    {
      name: 'Emily Lawson',
      role: 'Founder, DesignCo',
      avatar: 'EL',
      rating: 5,
      text: 'From concept to delivery, every step was seamless. This is how creative collaboration should work.',
      verified: true,
    },
  ];

  // Mobile version
  if (isMobile) {
    return (
      <div className="min-h-screen pt-24 pb-20 bg-[#0A0A0F] w-full max-w-full overflow-x-hidden">
        {/* Subtle background gradient */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(57,211,83,0.03),transparent_60%)] pointer-events-none"></div>
        
        {/* 1. About Us Section - Enhanced */}
        <div className="relative px-6 py-12 w-full">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8 w-full max-w-full min-w-0"
          >
            <h1 className="text-4xl font-semibold text-white mb-4 tracking-tight leading-tight">
              Empowering Creators to Bring Ideas to Life
            </h1>
            <p className="text-base text-[#71717A] leading-relaxed">
              A structured platform connecting verified creators and clients from concept to delivery.
            </p>
          </motion.div>
        </div>

        {/* 2. Browse Creators Banner - Enhanced with visuals */}
        <div className="relative px-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ y: [0, -4, 0] }}
            viewport={{ once: false }}
            transition={{ delay: 0.1, y: { duration: 2, repeat: Infinity, ease: "easeInOut" } }}
            className="glass rounded-2xl overflow-hidden shadow-premium relative"
          >
            {/* Background image with overlay */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1740128041074-7fc1593e7851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGNyZWF0aXZlJTIwZGVzaWduZXJ8ZW58MXx8fHwxNzcxNjEzNDIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Creator"
                className="w-full h-full object-cover opacity-10"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F]/95 to-[#0A0A0F]/80"></div>
            </div>
            
            <div className="relative p-6">
              {/* Floating badge */}
              <div className="absolute top-4 right-4 px-2 py-1 bg-[#39D353]/20 border border-[#39D353]/40 rounded-lg flex items-center gap-1">
                <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] animate-pulse"></div>
                <span className="text-[10px] font-semibold text-[#39D353]">VERIFIED</span>
              </div>
              
              <h2 className="text-2xl font-semibold text-white mb-2">
                Browse Creators
              </h2>
              <p className="text-sm text-[#71717A] mb-6">
                Explore verified creators ready to bring your vision to life with expertise and trust.
              </p>
              <Button 
                onClick={() => onNavigate('creator-interest')}
                className="w-full px-6 py-3.5 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg shadow-[0_4px_16px_rgba(57,211,83,0.25)] active:scale-[0.98] transition-all"
              >
                Explore Creators
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* 3. Browse Products Banner - Enhanced with visuals */}
        <div className="relative px-6 mb-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileInView={{ y: [0, -4, 0] }}
            viewport={{ once: false }}
            transition={{ delay: 0.2, y: { duration: 2.5, repeat: Infinity, ease: "easeInOut" } }}
            className="glass rounded-2xl overflow-hidden shadow-premium relative"
          >
            {/* Background image with overlay */}
            <div className="absolute inset-0">
              <img 
                src="https://images.unsplash.com/photo-1770200574989-a4cca2c70c00?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBkZXNpZ24lMjBwcm9qZWN0JTIwd29ya3NwYWNlfGVufDF8fHx8MTc3MTYxNDQ1MXww&ixlib=rb-4.1.0&q=80&w=1080"
                alt="Projects"
                className="w-full h-full object-cover opacity-10"
              />
              <div className="absolute inset-0 bg-gradient-to-br from-[#0A0A0F]/95 to-[#0A0A0F]/80"></div>
            </div>
            
            <div className="relative p-6">
              {/* Floating badge */}
              <div className="absolute top-4 right-4 px-2 py-1 bg-white/10 border border-white/20 rounded-lg">
                <span className="text-[10px] font-semibold text-white">NEW</span>
              </div>
              
              <h2 className="text-2xl font-semibold text-white mb-2">
                Browse Products
              </h2>
              <p className="text-sm text-[#71717A] mb-6">
                Discover completed projects and product showcases from our creator community.
              </p>
              <Button 
                onClick={() => onNavigate('community')}
                variant="outline"
                className="w-full px-6 py-3.5 glass border-white/10 text-white rounded-lg hover:bg-white/[0.06] active:scale-[0.98] transition-all"
              >
                View Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </motion.div>
        </div>

        {/* 4. Client Reviews Banner - Enhanced */}
        <div className="relative px-6 mb-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-center mb-6"
          >
            <h2 className="text-3xl font-semibold text-white mb-2">
              Trusted by Our Clients
            </h2>
          </motion.div>

          <div className="space-y-3">
            {testimonials.slice(0, 3).map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                whileInView={{ y: [0, -3, 0] }}
                viewport={{ once: false }}
                transition={{ 
                  delay: 0.6 + index * 0.1,
                  y: { duration: 2 + index * 0.3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="glass rounded-xl p-5 shadow-premium hover:bg-white/[0.04] transition-all active:scale-[0.98]"
              >
                <div className="flex gap-1 mb-3">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#39D353] text-[#39D353]" />
                  ))}
                </div>
                <p className="text-white/90 mb-5 leading-relaxed text-sm">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] font-semibold text-sm shadow-[0_2px_12px_rgba(57,211,83,0.3)]">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                      {testimonial.verified && <VerifiedBadge size="sm" />}
                    </div>
                    <p className="text-xs text-[#71717A]">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  // Desktop version
  return (
    <div className="min-h-screen pt-20 bg-[#0A0A0F]">
      {/* 1. CREATOR BANNER - Featured First */}
      <section className="relative overflow-hidden py-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(57,211,83,0.03),transparent_50%)]"></div>
        
        <div className="relative max-w-[1400px] mx-auto px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <h1 className="text-6xl font-semibold text-white mb-6 tracking-tight leading-[1.1]">
                Empowering Creators to Bring Ideas to Life.
              </h1>
              
              <p className="text-xl text-[#71717A] mb-10 leading-relaxed">
                A structured platform connecting verified creators and clients from concept to delivery.
              </p>

              <div className="flex items-center gap-4">
                <Button 
                  onClick={() => onNavigate('submit-task')}
                  className="px-6 py-3 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg transition-all"
                >
                  Start a Project
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
                <Button 
                  onClick={() => onNavigate('creator-interest')}
                  variant="outline"
                  className="px-6 py-3 glass border-white/10 text-white rounded-lg hover:bg-white/[0.06]"
                >
                  Explore Creators
                </Button>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              <div className="glass rounded-2xl p-8 shadow-premium relative overflow-hidden">
                {/* Project Preview Image */}
                <div className="aspect-[4/3] bg-gradient-to-br from-white/[0.03] to-white/[0.01] rounded-xl mb-6 border border-white/[0.06] relative overflow-hidden">
                  <img 
                    src="https://images.unsplash.com/photo-1616205255812-c07c8102cc02?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxicmFuZCUyMGlkZW50aXR5JTIwZGVzaWduJTIwbW9ja3VwfGVufDF8fHx8MTc3MTU3NzA4N3ww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Brand Identity Design Project"
                    className="w-full h-full object-cover"
                  />
                  {/* Gradient overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-[#0A0A0F]/40 to-transparent"></div>
                  
                  {/* Floating status badges */}
                  <div className="absolute top-4 right-4 flex flex-col gap-2">
                    <div className="glass px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-md">
                      <div className="flex items-center gap-1.5">
                        <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] animate-pulse"></div>
                        <span className="text-xs text-white font-medium">Live</span>
                      </div>
                    </div>
                    <div className="glass px-3 py-1.5 rounded-lg border border-[#39D353]/30 backdrop-blur-md flex items-center gap-1.5">
                      <CheckCircle2 className="h-3 w-3 text-[#39D353]" />
                      <span className="text-xs text-[#39D353] font-medium">Verified</span>
                    </div>
                  </div>
                  
                  {/* Progress badge at bottom */}
                  <div className="absolute bottom-4 left-4 glass px-3 py-1.5 rounded-lg border border-white/10 backdrop-blur-md">
                    <span className="text-xs text-[#39D353] font-medium">In Progress - 65%</span>
                  </div>
                </div>
                
                {/* Live Project Preview */}
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-semibold text-[#71717A] tracking-wide">LIVE PROJECT</span>
                    <div className="flex items-center gap-1.5">
                      <div className="w-1.5 h-1.5 rounded-full bg-[#39D353] animate-pulse"></div>
                      <span className="text-xs text-[#39D353] font-medium">Active Now</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-white/[0.06]">
                    <div className="flex items-center gap-2 mb-3">
                      <img 
                        src="https://images.unsplash.com/photo-1740128041074-7fc1593e7851?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwcm9mZXNzaW9uYWwlMjBwb3J0cmFpdCUyMGNyZWF0aXZlJTIwZGVzaWduZXJ8ZW58MXx8fHwxNzcxNjEzNDIyfDA&ixlib=rb-4.1.0&q=80&w=1080"
                        alt="Alex Rivera"
                        className="w-8 h-8 rounded-full object-cover border-2 border-[#39D353]/30"
                      />
                      <span className="text-sm font-medium text-white">Alex Rivera</span>
                      <VerifiedBadge size="sm" />
                    </div>
                    <p className="text-base font-semibold text-white mb-1">Brand Identity Design</p>
                    <p className="text-xs text-[#71717A]">Updated 2h ago</p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06]">
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs text-[#71717A]">Progress</span>
                      <span className="text-xs font-medium text-white">65%</span>
                    </div>
                    <div className="h-1.5 bg-white/[0.06] rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: '65%' }}
                        transition={{ duration: 1, delay: 0.8 }}
                        className="h-full bg-gradient-to-r from-[#39D353] to-[#2ec248]"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. PRODUCT PROCESS SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              How Aruconnect Works
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              A seamless process from concept to delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 mb-12">
            {processSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-6 shadow-premium hover:bg-white/[0.04] transition-all"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-lg bg-[#39D353]/10 flex items-center justify-center flex-shrink-0">
                      <Icon className="h-5 w-5 text-[#39D353]" />
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <span className="text-xs font-semibold text-[#71717A]">STEP {step.number}</span>
                      </div>
                      <h3 className="text-base font-semibold text-white mb-1">{step.label}</h3>
                      <p className="text-sm text-[#71717A]">{step.description}</p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. TRUST & VERIFICATION SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Built on Trust and Transparency
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              Every interaction is verified and protected
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {trustFeatures.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="glass rounded-xl p-8 shadow-premium text-center hover:bg-white/[0.04] transition-all"
                >
                  <div className="w-12 h-12 rounded-xl bg-[#39D353]/10 flex items-center justify-center mx-auto mb-4">
                    <Icon className="h-6 w-6 text-[#39D353]" />
                  </div>
                  <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-[#71717A] leading-relaxed">{feature.description}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. CLIENT TESTIMONIAL SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Trusted by Our Clients
            </h2>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass rounded-xl p-8 shadow-premium hover:bg-white/[0.04] transition-all"
              >
                <div className="flex gap-1 mb-6">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-[#39D353] text-[#39D353]" />
                  ))}
                </div>
                <p className="text-white/90 mb-8 leading-relaxed text-base">
                  "{testimonial.text}"
                </p>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] font-semibold text-sm">
                    {testimonial.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-semibold text-white text-sm">{testimonial.name}</p>
                      {testimonial.verified && <VerifiedBadge size="sm" />}
                    </div>
                    <p className="text-xs text-[#71717A]">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. REWARDS SECTION */}
      <section className="py-24 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Weekly Prize Draw
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto">
              All verified accounts are automatically entered into our weekly prize draw.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-12 items-start max-w-5xl mx-auto">
            {/* LEFT SIDE - SPIN AREA */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="glass rounded-2xl p-8 shadow-premium relative"
            >
              {/* Status and Countdown */}
              <div className="mb-6">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-semibold text-[#71717A] tracking-wide">WEEKLY DRAW STATUS</span>
                  <div className="px-3 py-1 bg-[#39D353]/20 border border-[#39D353]/40 rounded-lg">
                    <span className="text-xs font-semibold text-[#39D353]">ACTIVE</span>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-3 mb-4">
                  <div className="glass rounded-lg p-3 border border-white/[0.06]">
                    <p className="text-xs text-[#71717A] mb-1">Next Spin In</p>
                    <p className="text-xl font-bold text-[#39D353]">3 Days</p>
                  </div>
                  <div className="glass rounded-lg p-3 border border-white/[0.06]">
                    <p className="text-xs text-[#71717A] mb-1">Entries</p>
                    <p className="text-xl font-bold text-white">1,247</p>
                  </div>
                </div>
                <div className="glass rounded-lg p-3 border border-white/[0.06]">
                  <p className="text-xs text-[#71717A] mb-1">Last Winner</p>
                  <p className="text-sm font-semibold text-white">Sarah M. — <span className="text-[#39D353]">$500 Credit</span></p>
                </div>
              </div>

              {/* Prize Wheel with Subtle Glow */}
              <div className="relative flex items-center justify-center mb-6">
                {/* Glow animation */}
                <div className="absolute inset-0 rounded-full bg-[#39D353]/5 blur-3xl animate-pulse"></div>
                
                <div className="relative w-80 h-80">
                  <svg viewBox="0 0 400 400" className="w-full h-full">
                    {/* Wheel segments */}
                    <defs>
                      <clipPath id="wheelClip">
                        <circle cx="200" cy="200" r="180" />
                      </clipPath>
                    </defs>
                    
                    {/* Background circle */}
                    <circle cx="200" cy="200" r="190" fill="#0A0A0F" />
                    
                    {/* Segments */}
                    <g clipPath="url(#wheelClip)">
                      {[
                        { name: '$500', color: '#39D353' },
                        { name: '$250', color: '#f59e0b' },
                        { name: '$100', color: '#ef4444' },
                        { name: 'Badge', color: '#8b5cf6' },
                        { name: 'Tools', color: '#06b6d4' },
                        { name: 'Support', color: '#ec4899' },
                      ].map((prize, index) => {
                        const angle = index * 60;
                        const startAngle = angle - 90;
                        const endAngle = startAngle + 60;
                        const startRad = (startAngle * Math.PI) / 180;
                        const endRad = (endAngle * Math.PI) / 180;
                        const x1 = 200 + 190 * Math.cos(startRad);
                        const y1 = 200 + 190 * Math.sin(startRad);
                        const x2 = 200 + 190 * Math.cos(endRad);
                        const y2 = 200 + 190 * Math.sin(endRad);
                        
                        // Text position
                        const textAngle = angle + 30;
                        const textRad = ((textAngle - 90) * Math.PI) / 180;
                        const textX = 200 + 120 * Math.cos(textRad);
                        const textY = 200 + 120 * Math.sin(textRad);
                        
                        return (
                          <g key={index}>
                            <path
                              d={`M 200 200 L ${x1} ${y1} A 190 190 0 0 1 ${x2} ${y2} Z`}
                              fill={prize.color}
                              opacity="0.9"
                            />
                            <text
                              x={textX}
                              y={textY}
                              fill="#FFFFFF"
                              fontSize="16"
                              fontWeight="bold"
                              textAnchor="middle"
                              dominantBaseline="middle"
                              transform={`rotate(${textAngle}, ${textX}, ${textY})`}
                            >
                              {prize.name}
                            </text>
                          </g>
                        );
                      })}
                    </g>
                    
                    {/* Outer ring */}
                    <circle 
                      cx="200" 
                      cy="200" 
                      r="180" 
                      fill="none" 
                      stroke="#39D353"
                      strokeWidth="4"
                    />
                    
                    {/* Center circle */}
                    <circle cx="200" cy="200" r="50" fill="#0A0A0F" />
                    <circle cx="200" cy="200" r="50" fill="none" stroke="#39D353" strokeWidth="3" />
                    
                    {/* Pointer at top */}
                    <path
                      d="M 200 10 L 190 35 L 210 35 Z"
                      fill="#39D353"
                      stroke="#0A0A0F"
                      strokeWidth="2"
                    />
                  </svg>
                </div>
              </div>

              <p className="text-center text-xs text-[#71717A]">
                One automatic entry per verified account per week
              </p>
            </motion.div>

            {/* RIGHT SIDE - THIS WEEK'S PRIZE & RECENT WINNERS */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              {/* This Week's Prize */}
              <div className="glass rounded-xl p-6 shadow-premium">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-white">This Week's Prize</h3>
                  <div className="px-2 py-1 bg-[#39D353]/20 border border-[#39D353]/40 rounded">
                    <span className="text-xs font-semibold text-[#39D353]">$500</span>
                  </div>
                </div>
                
                {/* Prize Preview Image */}
                <div className="aspect-video bg-gradient-to-br from-white/[0.03] to-white/[0.01] rounded-lg border border-white/[0.06] mb-4 overflow-hidden relative">
                  <img 
                    src="https://images.unsplash.com/photo-1758553662509-c53bca75aac6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwdGFibGV0JTIwc3R5bHVzJTIwZGVzaWdufGVufDF8fHx8MTc3MTYxNDAyOHww&ixlib=rb-4.1.0&q=80&w=1080"
                    alt="Premium Creator Toolkit"
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0F] via-transparent to-transparent"></div>
                </div>
                
                <div className="space-y-3">
                  <div>
                    <h4 className="text-base font-semibold text-white mb-1">Premium Creator Toolkit</h4>
                    <p className="text-sm text-[#71717A]">Professional-grade design tools and resources</p>
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <div className="px-2 py-1 glass rounded border border-white/[0.06]">
                      <span className="text-xs text-[#71717A]">Category: </span>
                      <span className="text-xs text-white font-medium">Tools & Equipment</span>
                    </div>
                  </div>
                  
                  <button className="text-xs text-[#39D353] hover:text-[#39D353]/80 font-medium transition-colors">
                    View Details →
                  </button>
                </div>
              </div>

              {/* Recent Winners */}
              <div className="glass rounded-xl p-6 shadow-premium">
                <h3 className="text-lg font-semibold text-white mb-4">Recent Winners</h3>
                <div className="space-y-3">
                  {[
                    { name: 'Sarah M.', prize: '$500 Credit', date: 'Feb 10' },
                    { name: 'James K.', prize: '$250 Credit', date: 'Feb 3' },
                    { name: 'Emily R.', prize: 'Premium Badge', date: 'Jan 27' },
                    { name: 'Alex T.', prize: '$100 Credit', date: 'Jan 20' },
                  ].map((winner, index) => (
                    <div 
                      key={index}
                      className="flex items-center justify-between p-3 glass rounded-lg border border-white/[0.06] hover:bg-white/[0.04] transition-all"
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] text-xs font-semibold">
                          {winner.name.charAt(0)}
                        </div>
                        <div>
                          <p className="text-sm font-medium text-white">{winner.name}</p>
                          <p className="text-xs text-[#71717A]">{winner.date}</p>
                        </div>
                      </div>
                      <span className="text-xs font-medium text-[#39D353]">{winner.prize}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Button 
                onClick={() => onNavigate('rewards')}
                className="w-full px-6 py-3 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg"
              >
                View All Rewards
              </Button>
            </motion.div>
          </div>
        </div>
      </section>

      {/* WEEKLY PRIZE DRAW - Desktop Only CTA */}
      <section className="hidden md:block py-32 relative border-t border-white/[0.06]">
        <div className="max-w-[1400px] mx-auto px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-5xl font-semibold text-white mb-4 tracking-tight">
              Weekly Prize Draw
            </h2>
            <p className="text-lg text-[#71717A] max-w-2xl mx-auto mb-8">
              All verified accounts are automatically entered into our weekly prize draw.
            </p>
            
            <Button 
              onClick={() => onNavigate('rewards')}
              className="px-8 py-4 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg text-base shadow-[0_4px_20px_rgba(57,211,83,0.3)]">
              View Rewards & Spin the Wheel
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </motion.div>

          {/* Recent Winners Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="max-w-4xl mx-auto"
          >
            <div className="glass rounded-2xl p-8 shadow-premium">
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">Recent Winners</h3>
              <div className="grid md:grid-cols-2 gap-4">
                {[
                  { name: 'Sarah M.', prize: '$500 Credit', date: 'Feb 10, 2026' },
                  { name: 'James K.', prize: '$250 Credit', date: 'Feb 3, 2026' },
                  { name: 'Emily R.', prize: 'Premium Badge', date: 'Jan 27, 2026' },
                  { name: 'Alex T.', prize: '$100 Credit', date: 'Jan 20, 2026' },
                ].map((winner, index) => (
                  <div 
                    key={index}
                    className="flex items-center justify-between p-4 glass rounded-xl border border-white/[0.06] hover:bg-white/[0.04] transition-all"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-full flex items-center justify-center text-[#0A0A0F] text-sm font-semibold shadow-[0_2px_12px_rgba(57,211,83,0.3)]">
                        {winner.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">{winner.name}</p>
                        <p className="text-xs text-[#71717A]">{winner.date}</p>
                      </div>
                    </div>
                    <span className="text-sm font-medium text-[#39D353]">{winner.prize}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-32 relative border-t border-white/[0.06]">
        <div className="max-w-2xl mx-auto px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className="text-5xl font-semibold text-white mb-6 tracking-tight">
              Ready to get started?
            </h2>
            <p className="text-lg text-[#71717A] mb-10">
              {isVerified 
                ? 'Start your next project today'
                : 'Join the verified creator-client ecosystem'
              }
            </p>
            <Button 
              onClick={() => onNavigate(isVerified ? 'submit-task' : 'signup')}
              className="px-8 py-4 bg-[#39D353] hover:bg-[#39D353]/90 text-[#0A0A0F] font-semibold rounded-lg text-base"
            >
              {isVerified ? 'Start a Project' : 'Sign Up Now'}
              <ArrowRight className="ml-2 h-4 w-4" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}