import { motion } from 'motion/react';

export function NewsTicker() {
  const news = [
    "New creator tools launching next month",
    "Platform maintenance scheduled for Feb 15th",
    "Prize draw winners announced weekly",
    "Join our community discord server",
    "Creator spotlight: Featured designs this week",
  ];

  return (
    <div className="bg-black border-b border-green-500 overflow-hidden py-2">
      <motion.div
        animate={{ x: [0, -2000] }}
        transition={{
          duration: 30,
          repeat: Infinity,
          ease: "linear"
        }}
        className="whitespace-nowrap"
      >
        <span className="text-green-500 text-sm font-medium">
          {news.map((item, index) => (
            <span key={index}>
              {item}
              <span className="mx-8">•</span>
            </span>
          ))}
          {news.map((item, index) => (
            <span key={`repeat-${index}`}>
              {item}
              <span className="mx-8">•</span>
            </span>
          ))}
        </span>
      </motion.div>
    </div>
  );
}
