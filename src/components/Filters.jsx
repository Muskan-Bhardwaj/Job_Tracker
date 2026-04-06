import React, { useMemo } from 'react';

const statusOptions = ['Applied', 'Interview', 'Offer', 'Rejected'];
const locationOptions = ['Remote', 'Hybrid', 'Onsite'];

function Filters({ applications, filters, onChange }) {
  const platforms = useMemo(() => {
    return Array.from(new Set(applications.map((item) => item.source).filter(Boolean))).sort();
  }, [applications]);

  function toggleOption(group, value) {
    const selected = filters[group];
    const next = selected.includes(value)
      ? selected.filter((item) => item !== value)
      : [...selected, value];

    onChange({
      ...filters,
      [group]: next,
    });
  }

  function clearAll() {
    onChange({ status: [], platform: [], locationType: [] });
  }

  return (
    <section className="filters-panel">
      <div className="filters-header">
        <div>
          <p className="filters-title">Filters</p>
          <p className="filters-subtitle">Refine the list by status, platform, or location type.</p>
        </div>
        <button type="button" className="filters-clear" onClick={clearAll}>
          Clear all
        </button>
      </div>

      <div className="filter-group">
        <p className="filter-label">Status</p>
        <div className="filter-options">
          {statusOptions.map((status) => (
            <button
              key={status}
              type="button"
              className={`filter-pill ${filters.status.includes(status) ? 'active' : ''}`}
              onClick={() => toggleOption('status', status)}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p className="filter-label">Platform</p>
        <div className="filter-options">
          {platforms.map((platform) => (
            <button
              key={platform}
              type="button"
              className={`filter-pill ${filters.platform.includes(platform) ? 'active' : ''}`}
              onClick={() => toggleOption('platform', platform)}
            >
              {platform}
            </button>
          ))}
        </div>
      </div>

      <div className="filter-group">
        <p className="filter-label">Location type</p>
        <div className="filter-options">
          {locationOptions.map((type) => (
            <button
              key={type}
              type="button"
              className={`filter-pill ${filters.locationType.includes(type) ? 'active' : ''}`}
              onClick={() => toggleOption('locationType', type)}
            >
              {type}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Filters;
