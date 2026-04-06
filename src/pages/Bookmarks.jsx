import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaBookmark } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useApplications } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import ApplicationCard from '../components/ApplicationCard';
import EmptyState from '../components/EmptyState';

function Bookmarks() {
  const { applications } = useApplications();
  const [query, setQuery] = useState('');
  const debouncedQuery = useDebounce(query, 250);

  const gridVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.06,
        delayChildren: 0.1,
      },
    },
  };

  const bookmarkedApplications = useMemo(() => {
    return applications.filter((app) => app.bookmarked);
  }, [applications]);

  const filteredBookmarks = useMemo(() => {
    if (!debouncedQuery.trim()) {
      return bookmarkedApplications;
    }

    const normalized = debouncedQuery.toLowerCase();
    return bookmarkedApplications.filter(
      (app) =>
        app.company.toLowerCase().includes(normalized) ||
        app.title.toLowerCase().includes(normalized)
    );
  }, [bookmarkedApplications, debouncedQuery]);

  return (
    <div>
      <header style={{ display: 'grid', gap: '1.25rem' }}>
        <div>
          <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
            Saved
          </p>
          <h1 className="page-title">Bookmarked jobs</h1>
          <p style={{ margin: '0.75rem 0 0', color: '#9aa5c8' }}>
            {bookmarkedApplications.length} bookmarked job{bookmarkedApplications.length === 1 ? '' : 's'}
          </p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchBar value={query} onChange={setQuery} />
          <Link to="/applications/new" className="primary-button" style={{ whiteSpace: 'nowrap' }}>
            Add new application
          </Link>
        </div>
      </header>

      <section style={{ marginTop: '2rem' }}>
        {filteredBookmarks.length === 0 ? (
          bookmarkedApplications.length === 0 ? (
            <EmptyState
              icon={FaBookmark}
              title="No bookmarked jobs yet"
              message="Save jobs you're interested in to your bookmarks for quick reference. Go back to applications and click the bookmark icon."
              actionLink="/applications"
              actionText="Browse applications"
            />
          ) : (
            <EmptyState
              icon={FaBookmark}
              title="No results found"
              message="Try adjusting your search to find what you're looking for."
              action={() => setQuery('')}
              actionText="Clear search"
            />
          )
        ) : (
          <motion.div
            className="applications-grid"
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            key={debouncedQuery}
          >
            {filteredBookmarks.map((application) => (
              <ApplicationCard key={application.id} application={application} />
            ))}
          </motion.div>
        )}
      </section>
    </div>
  );
}

export default Bookmarks;
