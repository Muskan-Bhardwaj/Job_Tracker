import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useApplications } from '../context/AppContext';
import AnalyticsChart from '../components/AnalyticsChart';

function Analytics() {
  const { applications } = useApplications();

  const data = useMemo(
    () => [
      { name: 'Applied', value: applications.filter((item) => item.stage === 'Applied').length },
      { name: 'Interview', value: applications.filter((item) => item.stage === 'Interview').length },
      { name: 'Offer', value: applications.filter((item) => item.stage === 'Offer').length },
      { name: 'Other', value: applications.length - applications.filter((item) => ['Applied', 'Interview', 'Offer'].includes(item.stage)).length },
    ],
    [applications]
  );

  return (
    <div>
      <motion.header initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
        <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
          Analytics
        </p>
        <h1 className="page-title">Hiring progress</h1>
      </motion.header>

      <motion.section
        className="card"
        style={{ marginTop: '1.5rem' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <h2 style={{ marginTop: 0 }}>Application stages</h2>
        <AnalyticsChart data={data} />
      </motion.section>
    </div>
  );
}

export default Analytics;
