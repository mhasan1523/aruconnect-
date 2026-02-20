import { motion } from 'motion/react';
import { PageType } from '../../App';
import { Calendar, Clock } from 'lucide-react';
import { Button } from '../ui/button';
import { useState } from 'react';

interface MeetingSchedulerProps {
  onNavigate: (page: PageType) => void;
}

export function MeetingScheduler({ onNavigate }: MeetingSchedulerProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTime, setSelectedTime] = useState<string | null>(null);

  const timeSlots = [
    '09:00 AM', '10:00 AM', '11:00 AM', '01:00 PM', 
    '02:00 PM', '03:00 PM', '04:00 PM', '05:00 PM'
  ];

  return (
    <div className="min-h-screen pt-24 md:pt-28 pb-8">
      <div className="max-w-[1000px] mx-auto px-6 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Schedule <span className="text-[#39D353]">Meeting</span>
          </h1>
          <p className="text-xl text-gray-300">
            Choose a convenient time to discuss your project with the creator
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Calendar Section */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Calendar className="h-5 w-5 text-[#39D353]" />
              <h3 className="text-xl font-bold text-white">Select Date</h3>
            </div>

            <div className="grid grid-cols-7 gap-2">
              {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((day, idx) => (
                <div key={idx} className="text-center text-sm text-gray-400 font-medium mb-2">
                  {day}
                </div>
              ))}
              
              {Array.from({ length: 35 }, (_, i) => i + 1).map((day) => (
                <button
                  key={day}
                  onClick={() => setSelectedDate(`2026-02-${day}`)}
                  className={`aspect-square rounded-xl flex items-center justify-center text-sm transition-all ${
                    selectedDate === `2026-02-${day}`
                      ? 'bg-[#39D353] text-black font-bold'
                      : day > 16
                      ? 'text-white hover:bg-[#2a2d34]'
                      : 'text-gray-600 cursor-not-allowed'
                  }`}
                  disabled={day <= 16}
                >
                  {day}
                </button>
              ))}
            </div>
          </motion.div>

          {/* Time Slots Section */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-[#1a1d24] border border-[#2a2d34] rounded-2xl p-6"
          >
            <div className="flex items-center gap-2 mb-6">
              <Clock className="h-5 w-5 text-[#39D353]" />
              <h3 className="text-xl font-bold text-white">Select Time</h3>
            </div>

            <div className="grid grid-cols-2 gap-3">
              {timeSlots.map((time) => (
                <button
                  key={time}
                  onClick={() => setSelectedTime(time)}
                  className={`py-3 px-4 rounded-xl text-sm font-medium transition-all ${
                    selectedTime === time
                      ? 'bg-[#39D353] text-black'
                      : 'bg-[#0B0D10] border border-[#2a2d34] text-white hover:border-[#39D353]/50'
                  }`}
                >
                  {time}
                </button>
              ))}
            </div>

            <div className="mt-8 bg-[#39D353]/10 border border-[#39D353]/30 rounded-xl p-4">
              <p className="text-sm text-gray-300 mb-2">Selected Meeting:</p>
              {selectedDate && selectedTime ? (
                <p className="text-white font-semibold">
                  {new Date(selectedDate).toLocaleDateString('en-US', { 
                    month: 'long', 
                    day: 'numeric', 
                    year: 'numeric' 
                  })} at {selectedTime}
                </p>
              ) : (
                <p className="text-gray-500 italic">Please select a date and time</p>
              )}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-8 flex gap-4"
        >
          <Button
            onClick={() => onNavigate('creator-selection')}
            variant="outline"
            className="flex-1 border-[#2a2d34] text-white hover:bg-[#2a2d34] rounded-xl"
          >
            Back
          </Button>
          <Button
            onClick={() => onNavigate('project-dashboard')}
            disabled={!selectedDate || !selectedTime}
            className="flex-1 bg-[#39D353] hover:bg-[#2ec248] text-black font-semibold rounded-xl disabled:opacity-50 disabled:cursor-not-allowed"
          >
            Confirm Meeting
          </Button>
        </motion.div>
      </div>
    </div>
  );
}