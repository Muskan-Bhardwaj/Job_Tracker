import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { FaFileAlt, FaCalendarAlt, FaTrophy, FaTimesCircle, FaBookmark, FaChartLine } from 'react-icons/fa';
import { useApplications } from '../context/AppContext';
import AnalyticsChart from '../components/AnalyticsChart';
import EmptyState from '../components/EmptyState';

function Dashboard() {
  const { stats, applications } = useApplications();

  const rejectionCount = useMemo(() => {
    return applications.filter((app) => app.status === 'Rejected').length;
  }, [applications]);

  const metrics = [
    {
      label: 'Total Applications',
      value: stats.total,
      icon: FaFileAlt,
      color: '#5c7cfa',
      bgColor: 'rgba(92, 124, 250, 0.12)',
    },
    {
      label: 'Interviews Scheduled',
      value: stats.interviews,
      icon: FaCalendarAlt,
      color: '#10b981',
      bgColor: 'rgba(16, 185, 129, 0.12)',
    },
    {
      label: 'Offers Received',
      value: stats.offers,
      icon: FaTrophy,
      color: '#f59e0b',
      bgColor: 'rgba(245, 158, 11, 0.12)',
    },
    {
      label: 'Rejections',
      value: rejectionCount,
      icon: FaTimesCircle,
      color: '#f97316',
      bgColor: 'rgba(249, 115, 22, 0.12)',
    },
  ];

  const metricVariants = {
    hidden: { opacity: 0, y: 16 },
    visible: (i) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: i * 0.1,
        duration: 0.4,
      },
    }),
  };

  return (
    <div>
      <header style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem', alignItems: 'flex-start' }}>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.5 }}>
          <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
            Overview
          </p>
          <h1 className="page-title">Dashboard</h1>
          <p style={{ margin: '0.5rem 0 0', color: '#9aa5c8' }}>Track your job application progress</p>
        </motion.div>
      </header>

      {applications.length === 0 ? (
        <EmptyState
          icon={FaChartLine}
          title="Your dashboard is waiting for data"
          message="Start adding job applications to see your progress, pipelines, and success metrics on this dashboard."
          actionLink="/applications/new"
          actionText="Add your first application"
        />
      ) : (
        <>
          <motion.section
            className="metrics-grid"
            style={{ marginTop: '1.75rem' }}
            initial="hidden"
            animate="visible"
          >
            {metrics.map((metric, index) => {
              const Icon = metric.icon;
              return (
                <motion.div
                  key={metric.label}
                  className="metric-card"
                  custom={index}
                  variants={metricVariants}
                  whileHover={{ y: -4 }}
                >
                  <div className="metric-icon-wrap" style={{ backgroundColor: metric.bgColor }}>
                    <Icon style={{ color: metric.color, fontSize: '1.5rem' }} />
                  </div>
                  <div className="metric-content">
                    <p className="metric-label">{metric.label}</p>
                    <h3 className="metric-value">{metric.value}</h3>
                  </div>
                </motion.div>
              );
            })}
          </motion.section>

          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))', gap: '1.5rem', marginTop: '1.75rem' }}>
            <motion.section
              className="card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.4 }}
            >
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h2 style={{ margin: 0 }}>Pipeline overview</h2>
                <span style={{ color: '#7c8cff', fontWeight: 700, fontSize: '0.95rem' }}>{applications.length} total</span>
              </div>
              <AnalyticsChart />
            </motion.section>

            <motion.section
              className="card"
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: 0.5 }}
            >
              <h2 style={{ margin: '0 0 1.25rem' }}>Quick summary</h2>
              <div style={{ display: 'grid', gap: '0.9rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: '#9aa5c8' }}>Success rate</span>
                  <span style={{ fontWeight: 700 }}>{stats.total > 0 ? Math.round(((stats.offers + stats.interviews) / stats.total) * 100) : 0}%</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: '#9aa5c8' }}>Active applications</span>
                  <span style={{ fontWeight: 700 }}>{stats.active}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', paddingBottom: '0.9rem', borderBottom: '1px solid rgba(255,255,255,0.08)' }}>
                  <span style={{ color: '#9aa5c8' }}>Bookmarked</span>
                  <span style={{ fontWeight: 700 }}>{stats.bookmarked}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ color: '#9aa5c8' }}>Rejection rate</span>
                  <span style={{ fontWeight: 700 }}>{stats.total > 0 ? Math.round((rejectionCount / stats.total) * 100) : 0}%</span>
                </div>
              </div>
            </motion.section>
          </div>
        </>
      )}
    </div>
  );
}

export default Dashboard;
