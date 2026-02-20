import { motion } from 'motion/react';
import { PageType } from '../../App';
import { MessageSquare, FileText, Target, CheckCircle, Package, Truck, Home } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '../ui/tabs';
import { Button } from '../ui/button';

interface ProjectDashboardProps {
  onNavigate: (page: PageType) => void;
}

export function ProjectDashboard({ onNavigate }: ProjectDashboardProps) {
  const statusSteps = [
    { icon: FileText, label: 'Design', status: 'completed' },
    { icon: Package, label: 'Manufacturing', status: 'active' },
    { icon: Truck, label: 'Courier', status: 'pending' },
    { icon: Home, label: 'Delivered', status: 'pending' },
  ];

  const messages = [
    { sender: 'Alex Rivera', time: '2h ago', message: 'Just sent over the initial design concepts!' },
    { sender: 'You', time: '1h ago', message: 'These look great! Can we adjust the color scheme?' },
    { sender: 'Alex Rivera', time: '30m ago', message: "Absolutely! I'll have the revisions ready shortly." },
  ];

  const files = [
    { name: 'Logo_Concept_V1.pdf', size: '2.4 MB', date: 'Feb 14, 2026' },
    { name: 'Brand_Guidelines.pdf', size: '5.1 MB', date: 'Feb 15, 2026' },
    { name: 'Final_Assets.zip', size: '12.8 MB', date: 'Feb 16, 2026' },
  ];

  const milestones = [
    { title: 'Initial Consultation', status: 'completed', date: 'Feb 10, 2026' },
    { title: 'First Draft Delivery', status: 'completed', date: 'Feb 14, 2026' },
    { title: 'Revisions & Approval', status: 'active', date: 'Feb 18, 2026' },
    { title: 'Final Delivery', status: 'pending', date: 'Feb 25, 2026' },
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8">
      <div className="max-w-[1400px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Project <span className="text-[#39D353]">Dashboard</span>
          </h1>
          <p className="text-xl text-gray-300">
            Track your project progress and communicate with your creator
          </p>
        </motion.div>

        {/* Status Tracker */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8 mb-8"
        >
          <h3 className="text-xl font-bold text-white mb-6">Project Status</h3>
          <div className="flex items-center justify-between">
            {statusSteps.map((step, index) => {
              const Icon = step.icon;
              return (
                <div key={index} className="flex items-center flex-1">
                  <div className="flex flex-col items-center">
                    <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-2 ${
                      step.status === 'completed' 
                        ? 'bg-[#39D353] text-black'
                        : step.status === 'active'
                        ? 'bg-[#39D353]/20 border-2 border-[#39D353] text-[#39D353]'
                        : 'bg-[#0B0D10] border border-[#2a2d34] text-gray-500'
                    }`}>
                      <Icon className="h-6 w-6" />
                    </div>
                    <p className={`text-sm font-medium ${
                      step.status === 'pending' ? 'text-gray-500' : 'text-white'
                    }`}>
                      {step.label}
                    </p>
                  </div>
                  {index < statusSteps.length - 1 && (
                    <div className={`flex-1 h-0.5 mx-4 ${
                      step.status === 'completed' ? 'bg-[#39D353]' : 'bg-[#2a2d34]'
                    }`}></div>
                  )}
                </div>
              );
            })}
          </div>
        </motion.div>

        {/* Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Tabs defaultValue="dms" className="w-full">
            <TabsList className="bg-[#1a1d24] border border-[#2a2d34] mb-6 p-1 rounded-xl">
              <TabsTrigger value="dms" className="rounded-lg data-[state=active]:bg-[#39D353] data-[state=active]:text-black">
                <MessageSquare className="h-4 w-4 mr-2" />
                DMs
              </TabsTrigger>
              <TabsTrigger value="files" className="rounded-lg data-[state=active]:bg-[#39D353] data-[state=active]:text-black">
                <FileText className="h-4 w-4 mr-2" />
                Files
              </TabsTrigger>
              <TabsTrigger value="milestones" className="rounded-lg data-[state=active]:bg-[#39D353] data-[state=active]:text-black">
                <Target className="h-4 w-4 mr-2" />
                Milestones
              </TabsTrigger>
              <TabsTrigger value="approval" className="rounded-lg data-[state=active]:bg-[#39D353] data-[state=active]:text-black">
                <CheckCircle className="h-4 w-4 mr-2" />
                Approval
              </TabsTrigger>
            </TabsList>

            <TabsContent value="dms">
              <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6">
                <div className="space-y-4 mb-6 max-h-96 overflow-y-auto">
                  {messages.map((msg, idx) => (
                    <div key={idx} className={`flex ${msg.sender === 'You' ? 'justify-end' : 'justify-start'}`}>
                      <div className={`max-w-md rounded-2xl p-4 ${
                        msg.sender === 'You' 
                          ? 'bg-[#39D353] text-black' 
                          : 'bg-[#0B0D10] border border-[#2a2d34] text-white'
                      }`}>
                        <p className="text-sm mb-1">{msg.message}</p>
                        <p className="text-xs opacity-70">{msg.time}</p>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="flex gap-3">
                  <input
                    type="text"
                    placeholder="Type your message..."
                    className="flex-1 bg-[#0B0D10] border border-[#2a2d34] rounded-xl px-4 py-3 text-white placeholder:text-gray-500 focus:outline-none focus:border-[#39D353]"
                  />
                  <Button className="bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl px-8">
                    Send
                  </Button>
                </div>
              </div>
            </TabsContent>

            <TabsContent value="files">
              <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6">
                <div className="space-y-3">
                  {files.map((file, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-[#0B0D10] border border-[#2a2d34] rounded-xl hover:border-[#39D353]/50 transition-all">
                      <div>
                        <p className="text-white font-medium">{file.name}</p>
                        <p className="text-sm text-gray-400">{file.size} • {file.date}</p>
                      </div>
                      <Button variant="outline" className="border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-lg">
                        Download
                      </Button>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="milestones">
              <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6">
                <div className="space-y-4">
                  {milestones.map((milestone, idx) => (
                    <div key={idx} className="flex items-center gap-4 p-4 bg-[#0B0D10] border border-[#2a2d34] rounded-xl">
                      <div className={`w-10 h-10 rounded-xl flex items-center justify-center ${
                        milestone.status === 'completed' 
                          ? 'bg-[#39D353] text-black'
                          : milestone.status === 'active'
                          ? 'bg-[#39D353]/20 border-2 border-[#39D353] text-[#39D353]'
                          : 'bg-[#1a1d24] border border-[#2a2d34] text-gray-500'
                      }`}>
                        <CheckCircle className="h-5 w-5" />
                      </div>
                      <div className="flex-1">
                        <p className="text-white font-medium">{milestone.title}</p>
                        <p className="text-sm text-gray-400">{milestone.date}</p>
                      </div>
                      <span className={`text-xs font-medium px-3 py-1 rounded-full ${
                        milestone.status === 'completed'
                          ? 'bg-[#39D353]/20 text-[#39D353]'
                          : milestone.status === 'active'
                          ? 'bg-blue-500/20 text-blue-400'
                          : 'bg-gray-500/20 text-gray-400'
                      }`}>
                        {milestone.status.charAt(0).toUpperCase() + milestone.status.slice(1)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </TabsContent>

            <TabsContent value="approval">
              <div className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8 text-center">
                <div className="max-w-2xl mx-auto">
                  <div className="w-24 h-24 bg-[#39D353]/20 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-12 w-12 text-[#39D353]" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-4">Review & Approve Design</h3>
                  <p className="text-gray-300 mb-8">
                    Review the latest design submission and provide your approval or request changes.
                  </p>
                  <div className="flex gap-4 justify-center">
                    <Button variant="outline" className="border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl px-8">
                      Request Changes
                    </Button>
                    <Button className="bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl px-8">
                      Approve Design
                    </Button>
                  </div>
                </div>
              </div>
            </TabsContent>
          </Tabs>
        </motion.div>
      </div>
    </div>
  );
}