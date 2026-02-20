import { motion } from 'motion/react';
import { PageType } from '../../App';
import { DollarSign, Calendar, Tag } from 'lucide-react';
import { Button } from '../ui/button';

interface CreatorInterestProps {
  onNavigate: (page: PageType) => void;
}

export function CreatorInterest({ onNavigate }: CreatorInterestProps) {
  const tasks = [
    {
      title: 'Modern Logo Design for Tech Startup',
      budget: 500,
      deadline: 'Feb 28, 2026',
      category: 'Graphic Design',
      description: 'Looking for a sleek, modern logo that represents innovation and technology.',
    },
    {
      title: 'E-commerce Website Design',
      budget: 1200,
      deadline: 'Mar 15, 2026',
      category: 'Web Design',
      description: 'Need a complete e-commerce website design with modern UI/UX.',
    },
    {
      title: 'Brand Identity Package',
      budget: 800,
      deadline: 'Mar 5, 2026',
      category: 'Branding',
      description: 'Complete brand identity including logo, colors, and style guide.',
    },
    {
      title: 'Product Packaging Design',
      budget: 600,
      deadline: 'Feb 25, 2026',
      category: 'Product Design',
      description: 'Creative packaging design for new product line launch.',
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
            Available <span className="text-[#39D353]">Tasks</span>
          </h1>
          <p className="text-xl text-gray-300">
            Browse projects and apply with your creative expertise
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6">
          {tasks.map((task, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6 hover:border-[#39D353]/50 transition-all"
            >
              <div className="flex items-start justify-between mb-4">
                <h3 className="text-xl font-bold text-white flex-1">{task.title}</h3>
                <span className="bg-[#39D353]/10 text-[#39D353] px-3 py-1 rounded-full text-sm font-medium">
                  <Tag className="inline h-3 w-3 mr-1" />
                  {task.category}
                </span>
              </div>

              <p className="text-gray-300 mb-4">{task.description}</p>

              <div className="flex items-center gap-6 mb-6 text-sm text-gray-400">
                <div className="flex items-center gap-2">
                  <DollarSign className="h-4 w-4 text-[#39D353]" />
                  <span className="text-white font-semibold">${task.budget}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-[#39D353]" />
                  <span>{task.deadline}</span>
                </div>
              </div>

              <Button
                onClick={() => onNavigate('creator-selection')}
                className="w-full bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl"
              >
                I'm Interested
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}