import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Star, Eye, Award } from 'lucide-react';
import { Button } from '../ui/button';

interface CreatorSelectionProps {
  onNavigate: (page: PageType) => void;
}

export function CreatorSelection({ onNavigate }: CreatorSelectionProps) {
  const creators = [
    {
      name: 'Alex Rivera',
      rating: 4.9,
      projects: 127,
      specialty: 'Brand & Logo Design',
      price: 450,
      portfolio: ['Design 1', 'Design 2', 'Design 3'],
    },
    {
      name: 'Maria Santos',
      rating: 5.0,
      projects: 203,
      specialty: 'UI/UX Design',
      price: 520,
      portfolio: ['Project A', 'Project B', 'Project C'],
    },
    {
      name: 'James Chen',
      rating: 4.8,
      projects: 156,
      specialty: 'Graphic Design',
      price: 480,
      portfolio: ['Work 1', 'Work 2', 'Work 3'],
    },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8">
      <div className="max-w-[1200px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Select Your <span className="text-[#39D353]">Creator</span>
          </h1>
          <p className="text-xl text-gray-300">
            {creators.length} creators have shown interest in your project
          </p>
        </motion.div>

        <div className="space-y-6">
          {creators.map((creator, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 hover:border-[#39D353]/50 transition-all"
            >
              <div className="flex flex-col md:flex-row gap-6">
                <div className="flex-shrink-0">
                  <div className="w-24 h-24 bg-gradient-to-br from-[#39D353] to-[#2ec248] rounded-2xl"></div>
                </div>

                <div className="flex-1">
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <h3 className="text-2xl font-bold text-white mb-1">{creator.name}</h3>
                      <p className="text-gray-400">{creator.specialty}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-2 text-[#39D353] mb-1">
                        <Star className="h-5 w-5 fill-[#39D353]" />
                        <span className="font-bold">{creator.rating}</span>
                      </div>
                      <p className="text-sm text-gray-400">{creator.projects} projects</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 mb-4 text-sm text-gray-400">
                    <div className="flex items-center gap-2">
                      <Award className="h-4 w-4 text-[#39D353]" />
                      <span>Top Rated</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-semibold">${creator.price}</span>
                      <span>estimated</span>
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm text-gray-400 mb-2">Portfolio Preview:</p>
                    <div className="flex gap-3">
                      {creator.portfolio.map((item, idx) => (
                        <div
                          key={idx}
                          className="w-20 h-20 bg-[#0B0D10] border border-[#2a2d34] rounded-xl flex items-center justify-center hover:border-[#39D353]/50 transition-all cursor-pointer"
                        >
                          <Eye className="h-5 w-5 text-gray-500" />
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="flex gap-3">
                    <Button
                      variant="outline"
                      className="flex-1 border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl"
                    >
                      View Full Portfolio
                    </Button>
                    <Button
                      onClick={() => onNavigate('meeting-scheduler')}
                      className="flex-1 bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl"
                    >
                      Select Creator
                    </Button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}