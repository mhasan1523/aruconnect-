import { motion } from 'motion/react';
import { PageType, UserMode } from '../../App';
import { Navigation } from '../Navigation';
import { NewsTicker } from '../NewsTicker';
import { ArrowRight, CheckCircle } from 'lucide-react';

interface CreatorClientSystemProps {
  onNavigate: (page: PageType) => void;
  userMode: UserMode;
  onLogout: () => void;
}

export function CreatorClientSystem({ onNavigate, userMode, onLogout }: CreatorClientSystemProps) {
  const steps = [
    {
      number: 1,
      title: "Client Request",
      description: "Client submits a detailed project request with specifications, timeline, and budget",
      details: ["Project brief", "Requirements document", "Timeline expectations", "Budget range"]
    },
    {
      number: 2,
      title: "Creator Response",
      description: "Verified creators submit proposals with designs, timelines, and quotes",
      details: ["Proposal submission", "Design concepts", "Pricing quote", "Timeline commitment"]
    },
    {
      number: 3,
      title: "Platform Approval",
      description: "CLTC team reviews submissions for quality and compliance",
      details: ["Quality check", "Compliance review", "Client notification", "Creator selection"]
    },
    {
      number: 4,
      title: "Manufacturing",
      description: "Approved creator begins production with milestone tracking",
      details: ["Production start", "Milestone updates", "Quality assurance", "Delivery preparation"]
    }
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="min-h-screen bg-black"
    >
      <Navigation onNavigate={onNavigate} currentPage="creator-client-system" userMode={userMode} />
      <NewsTicker />

      <div className="max-w-[1440px] mx-auto px-8 py-12">
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          <h1 className="text-4xl font-bold text-white mb-4">Creator–Client System</h1>
          <p className="text-gray-300 mb-12 text-lg">
            A transparent workflow connecting clients with talented creators
          </p>

          {/* Workflow Steps */}
          <div className="space-y-8">
            {steps.map((step, index) => (
              <motion.div
                key={index}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: 0.3 + index * 0.15 }}
                className="relative"
              >
                <div className="bg-white border-2 border-green-500 rounded-lg p-8 shadow-lg shadow-green-500/20">
                  <div className="flex items-start gap-6">
                    {/* Step Number */}
                    <div className="flex-shrink-0">
                      <div className="w-16 h-16 bg-green-500 rounded-full flex items-center justify-center">
                        <span className="text-2xl font-bold text-black">{step.number}</span>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      <h2 className="text-2xl font-bold text-black mb-2">{step.title}</h2>
                      <p className="text-gray-700 mb-4">{step.description}</p>
                      
                      <div className="grid grid-cols-2 gap-4">
                        {step.details.map((detail, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <CheckCircle className="h-4 w-4 text-green-500 flex-shrink-0" />
                            <span className="text-sm text-gray-600">{detail}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Arrow connector */}
                {index < steps.length - 1 && (
                  <div className="flex justify-center my-4">
                    <ArrowRight className="h-8 w-8 text-green-500" />
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Additional Info */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.9 }}
            className="mt-12 bg-gradient-to-r from-green-500/10 to-green-500/5 border-2 border-green-500 rounded-lg p-8"
          >
            <h3 className="text-xl font-bold text-white mb-4">Why Our System Works</h3>
            <div className="grid grid-cols-3 gap-6 text-white">
              <div>
                <h4 className="font-bold mb-2">Quality Assurance</h4>
                <p className="text-sm text-gray-300">Every project is reviewed by our team to ensure high standards</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Transparent Process</h4>
                <p className="text-sm text-gray-300">Track progress at every stage with real-time updates</p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Secure Transactions</h4>
                <p className="text-sm text-gray-300">Protected payments and milestone-based releases</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </motion.div>
  );
}
