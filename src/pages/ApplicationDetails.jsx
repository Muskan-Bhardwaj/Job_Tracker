import React, { useMemo } from 'react';
import { motion } from 'framer-motion';
import { useParams, Link } from 'react-router-dom';
import { useApplications } from '../context/AppContext';

function ApplicationDetails() {
  const { id } = useParams();
  const { getApplicationById } = useApplications();
  const application = useMemo(() => getApplicationById(id), [getApplicationById, id]);

  if (!application) {
    return (
      <div>
        <p style={{ color: '#f97316' }}>Application not found.</p>
        <Link to="/applications" style={{ color: '#5c7cfa' }}>Return to applications</Link>
      </div>
    );
  }

  return (
    <div>
      <motion.header
        style={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
      >
        <div>
          <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
            Application detail
          </p>
          <h1 className="page-title">{application.title}</h1>
        </div>
        <Link to="/applications" style={{ color: '#5c7cfa', fontWeight: 700 }}>
          Back to list
        </Link>
      </motion.header>

      <motion.section
        className="card"
        style={{ marginTop: '1.5rem' }}
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, delay: 0.2 }}
      >
        <div style={{ display: 'grid', gap: '1rem' }}>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Company</p>
            <strong>{application.company}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Location</p>
            <strong>{application.location}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Current stage</p>
            <strong>{application.stage}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Status</p>
            <strong>{application.status}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Salary</p>
            <strong>{application.salary}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Source</p>
            <strong>{application.source}</strong>
          </div>
          <div>
            <p style={{ margin: 0, color: '#9aa5c8' }}>Applied on</p>
            <strong>{application.appliedOn}</strong>
          </div>
          {application.description && (
            <div>
              <p style={{ margin: 0, color: '#9aa5c8' }}>Description</p>
              <p style={{ margin: '0.5rem 0 0', lineHeight: 1.8 }}>{application.description}</p>
            </div>
          )}
        </div>
      </motion.section>
    </div>
  );
}

export default ApplicationDetails;
