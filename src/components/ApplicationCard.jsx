import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FaBookmark, FaRegBookmark, FaEdit, FaTrashAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { toast } from 'react-toastify';
import { useApplications } from '../context/AppContext';

function ApplicationCard({ application }) {
  const { deleteApplication, toggleBookmark } = useApplications();
  const [logoError, setLogoError] = useState(false);

  function buildLogoUrl(name) {
    const domain = name
      .toLowerCase()
      .replace(/[®.\s]/g, '')
      .replace(/[^a-z0-9]/g, '');
    return `https://logo.clearbit.com/${domain}.com?size=80`;
  }

  const handleToggleBookmark = () => {
    toggleBookmark(application.id);
    toast.success(
      application.bookmarked
        ? `Removed from bookmarks`
        : `Added to bookmarks`,
      { autoClose: 2000 }
    );
  };

  const handleDelete = () => {
    deleteApplication(application.id);
    toast.success(`Deleted ${application.company} application`, { autoClose: 2000 });
  };

  const logoUrl = buildLogoUrl(application.company);

  return (
    <motion.article
      className="app-card"
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -4, boxShadow: '0 8px 24px rgba(92, 124, 250, 0.16)' }}
    >
      <div className="app-card-header">
        <div className="app-card-badge">{application.status}</div>
        <motion.button
          type="button"
          className="icon-button"
          onClick={handleToggleBookmark}
          aria-label={application.bookmarked ? 'Remove bookmark' : 'Bookmark application'}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
        >
          {application.bookmarked ? <FaBookmark /> : <FaRegBookmark />}
        </motion.button>
      </div>

      <div className="app-card-top">
        <div className="company-logo-wrap">
          {!logoError ? (
            <img
              src={logoUrl}
              alt={`${application.company} logo`}
              className="company-logo"
              onError={() => setLogoError(true)}
            />
          ) : (
            <div className="company-logo-fallback">{application.company.charAt(0)}</div>
          )}
        </div>

        <div>
          <h3>{application.title}</h3>
          <p className="company-name">{application.company}</p>
        </div>
      </div>

      <div className="app-card-meta">
        <span>{application.appliedOn}</span>
        <span>{application.salary}</span>
      </div>

      <div className="app-card-tags">
        <span className="app-pill">{application.location}</span>
        <span className="app-pill">{application.source}</span>
      </div>

      <div className="app-card-actions">
        <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }} style={{ flexGrow: 1 }}>
          <Link to={`/applications/${application.id}`} className="secondary-button" style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', justifyContent: 'center' }}>
            <FaEdit />
            Edit
          </Link>
        </motion.div>
        <motion.button
          type="button"
          className="danger-button"
          onClick={handleDelete}
          whileHover={{ scale: 1.02 }}
          whileTap={{ scale: 0.98 }}
        >
          <FaTrashAlt />
          Delete
        </motion.button>
      </div>
    </motion.article>
  );
}

export default ApplicationCard;
