import React from 'react';
import { motion } from 'framer-motion';

function PipelineTabs({ activeTab, onTabChange }) {
  const tabs = [
    'Applied',
    'Interview Scheduled',
    'Offer Received',
    'Rejected',
  ];

  const tabVariants = {
    hidden: { opacity: 0, y: -8 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.08,
        duration: 0.3,
      },
    }),
  };

  return (
    <motion.div className="pipeline-tabs" initial="hidden" animate="visible">
      {tabs.map((tab, index) => (
        <motion.button
          key={tab}
          type="button"
          className={`pipeline-tab ${activeTab === tab ? 'active' : ''}`}
          onClick={() => onTabChange(tab)}
          custom={index}
          variants={tabVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          layout
        >
          {tab}
        </motion.button>
      ))}
    </motion.div>
  );
}

export default PipelineTabs;
