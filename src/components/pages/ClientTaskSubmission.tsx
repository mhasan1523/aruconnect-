import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Upload } from 'lucide-react';
import { Button } from '../ui/button';
import { Input } from '../ui/input';
import { Textarea } from '../ui/textarea';

interface ClientTaskSubmissionProps {
  onNavigate: (page: PageType) => void;
}

export function ClientTaskSubmission({ onNavigate }: ClientTaskSubmissionProps) {
  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8">
      <div className="max-w-[900px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Submit Your <span className="text-[#39D353]">Task</span>
          </h1>
          <p className="text-xl text-gray-300">
            Tell us about your project and we'll connect you with the perfect creator
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-8"
        >
          <form className="space-y-6">
            <div>
              <label className="block text-white font-medium mb-2">Project Title</label>
              <Input 
                placeholder="Enter a clear, descriptive title"
                className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Description</label>
              <Textarea 
                placeholder="Describe your project in detail..."
                rows={6}
                className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl resize-none"
              />
            </div>

            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <label className="block text-white font-medium mb-2">Category</label>
                <select className="w-full bg-[#0B0D10] border border-[#2a2d34] text-white rounded-xl px-4 py-3 focus:outline-none focus:border-[#39D353]">
                  <option>Select category</option>
                  <option>Graphic Design</option>
                  <option>Product Design</option>
                  <option>Marketing</option>
                  <option>Development</option>
                  <option>Other</option>
                </select>
              </div>

              <div>
                <label className="block text-white font-medium mb-2">Budget (USD)</label>
                <Input 
                  type="number"
                  placeholder="Enter your budget"
                  className="bg-[#0B0D10] border-[#2a2d34] text-white placeholder:text-gray-500 rounded-xl"
                />
              </div>
            </div>

            <div>
              <label className="block text-white font-medium mb-2">Deadline</label>
              <Input 
                type="date"
                className="bg-[#0B0D10] border-[#2a2d34] text-white rounded-xl"
              />
            </div>

            <div>
              <label className="block text-white font-medium mb-4">Upload Reference Files</label>
              <div className="border-2 border-dashed border-[#2a2d34] rounded-2xl p-12 text-center hover:border-[#39D353]/50 transition-all cursor-pointer">
                <Upload className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-300 mb-2">Click to upload or drag and drop</p>
                <p className="text-sm text-gray-500">PDF, PNG, JPG up to 10MB</p>
              </div>
            </div>

            <div className="flex gap-4 pt-6">
              <Button
                type="button"
                onClick={() => onNavigate('home')}
                variant="outline"
                className="flex-1 border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                onClick={(e) => {
                  e.preventDefault();
                  onNavigate('creator-interest');
                }}
                className="flex-1 bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl"
              >
                Submit Task
              </Button>
            </div>
          </form>
        </motion.div>
      </div>
    </div>
  );
}