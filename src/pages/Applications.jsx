import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import { FaSortAmountDown, FaSortAmountUp, FaFolderOpen } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { useApplications } from '../context/AppContext';
import { useDebounce } from '../hooks/useDebounce';
import SearchBar from '../components/SearchBar';
import Filters from '../components/Filters';
import PipelineTabs from '../components/PipelineTabs';
import ApplicationCard from '../components/ApplicationCard';
import EmptyState from '../components/EmptyState';

function Applications() {
  const { applications } = useApplications();
  const [query, setQuery] = useState('');
  const [filters, setFilters] = useState({ status: [], platform: [], locationType: [] });
  const [activeTab, setActiveTab] = useState('Applied');
  const [sortBy, setSortBy] = useState('appliedDate');
  const [sortOrder, setSortOrder] = useState('desc');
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

  const getLocationType = (location) => {
    const normalized = location.toLowerCase();
    if (normalized.includes('remote')) return 'Remote';
    if (normalized.includes('hybrid')) return 'Hybrid';
    return 'Onsite';
  };

  const filteredApplications = useMemo(() => {
    const tabFilter = (application) => {
      if (activeTab === 'Applied') {
        return (
          application.stage === 'Applied' ||
          application.status === 'Applied' ||
          application.status === 'In Progress' ||
          application.status === 'Awaiting Response'
        );
      }
      if (activeTab === 'Interview Scheduled') {
        return application.stage === 'Interview' || application.status === 'Interview';
      }
      if (activeTab === 'Offer Received') {
        return application.status === 'Offer Received';
      }
      if (activeTab === 'Rejected') {
        return application.status === 'Rejected';
      }
      return true;
    };

    return applications.filter((application) => {
      const normalizedQuery = debouncedQuery.trim().toLowerCase();
      const matchesSearch =
        !normalizedQuery ||
        application.company.toLowerCase().includes(normalizedQuery) ||
        application.title.toLowerCase().includes(normalizedQuery);

      const matchesStatus =
        filters.status.length === 0 || filters.status.includes(application.status);

      const matchesPlatform =
        filters.platform.length === 0 || filters.platform.includes(application.source);

      const locationType = getLocationType(application.location);
      const matchesLocation =
        filters.locationType.length === 0 || filters.locationType.includes(locationType);

      return matchesSearch && matchesStatus && matchesPlatform && matchesLocation && tabFilter(application);
    });
  }, [applications, debouncedQuery, filters, activeTab]);

  const parseSalary = (salary) => {
    const normalized = String(salary).toLowerCase().trim();
    const hasK = normalized.includes('k');
    const raw = normalized.replace(/[^0-9.]/g, '');
    const parsed = parseFloat(raw) || 0;
    return hasK ? parsed * 1000 : parsed;
  };

  const parseAppliedDate = (application) => {
    const dateSource = application.appliedDate || application.appliedOn;
    const parsed = new Date(dateSource);
    if (!Number.isNaN(parsed.getTime())) {
      return parsed.getTime();
    }
    return new Date(application.appliedOn).getTime();
  };

  const sortedApplications = useMemo(() => {
    const appsCopy = [...filteredApplications];

    appsCopy.sort((a, b) => {
      if (sortBy === 'company') {
        return a.company.localeCompare(b.company, undefined, { sensitivity: 'base' });
      }
      if (sortBy === 'salary') {
        return parseSalary(a.salary) - parseSalary(b.salary);
      }
      return parseAppliedDate(a) - parseAppliedDate(b);
    });

    if (sortOrder === 'desc') {
      appsCopy.reverse();
    }

    return appsCopy;
  }, [filteredApplications, sortBy, sortOrder]);

  return (
    <div>
      <header style={{ display: 'grid', gap: '1.25rem' }}>
        <div>
          <p style={{ margin: 0, color: '#7c8cff', textTransform: 'uppercase', letterSpacing: '0.2em', fontWeight: 700 }}>
            Applications
          </p>
          <h1 className="page-title">Active opportunities</h1>
          <p style={{ margin: '0.75rem 0 0', color: '#9aa5c8' }}>{applications.length} tracked job applications</p>
        </div>

        <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center' }}>
          <SearchBar value={query} onChange={setQuery} />
          <Link to="/applications/new" className="primary-button" style={{ whiteSpace: 'nowrap' }}>
            Add new application
          </Link>
        </div>
      </header>

      <Filters applications={applications} filters={filters} onChange={setFilters} />

      <PipelineTabs activeTab={activeTab} onTabChange={setActiveTab} />

      <section style={{ marginTop: '1.5rem' }}>
        {sortedApplications.length === 0 ? (
          applications.length === 0 ? (
            <EmptyState
              icon={FaFolderOpen}
              title="No applications yet"
              message="Start tracking your job applications to manage your job search in one place."
              actionLink="/applications/new"
              actionText="Add your first application"
            />
          ) : (
            <EmptyState
              icon={FaFolderOpen}
              title="No results found"
              message="Try adjusting your filters or search to find what you're looking for."
              action={() => {
                setQuery('');
                setFilters({ status: [], platform: [], locationType: [] });
              }}
              actionText="Clear filters"
            />
          )
        ) : (
          <>
            <div className="sort-toolbar">
              <p style={{ margin: 0, color: '#9aa5c8' }}>{sortedApplications.length} result{sortedApplications.length === 1 ? '' : 's'}</p>

              <div className="sort-controls">
                <label className="sort-label">
                  Sort by
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="sort-select"
                  >
                    <option value="appliedDate">Applied Date</option>
                    <option value="salary">Salary</option>
                    <option value="company">Company Name</option>
                  </select>
                </label>

                <button
                  type="button"
                  className="sort-toggle"
                  onClick={() => setSortOrder((prev) => (prev === 'asc' ? 'desc' : 'asc'))}
                >
                  {sortOrder === 'asc' ? <FaSortAmountUp /> : <FaSortAmountDown />} {sortOrder === 'asc' ? 'Asc' : 'Desc'}
                </button>
              </div>
            </div>

            <motion.div
              className="applications-grid"
              style={{ marginTop: '1.25rem' }}
              variants={gridVariants}
              initial="hidden"
              animate="visible"
              key={activeTab + sortBy + sortOrder + debouncedQuery}
            >
              {sortedApplications.map((application) => (
                <ApplicationCard key={application.id} application={application} />
              ))}
            </motion.div>
          </>
        )}
      </section>
    </div>
  );
}

export default Applications;
