import React from 'react';
import { Link } from 'react-router-dom';

function NotFound() {
  return (
    <div style={{ padding: '2rem', maxWidth: '680px' }}>
      <p style={{ margin: 0, color: '#f97316', fontWeight: 700 }}>404 • Not found</p>
      <h1 className="page-title">Page not available</h1>
      <p style={{ color: '#9aa5c8', lineHeight: 1.75 }}>
        The page you are looking for doesn’t exist. Use the navigation to return to the dashboard or application list.
      </p>
      <Link to="/dashboard" style={{ display: 'inline-block', marginTop: '1.5rem', padding: '0.95rem 1.25rem', borderRadius: '14px', background: '#5c7cfa', color: '#fff', fontWeight: 700 }}>
        Go back home
      </Link>
    </div>
  );
}

export default NotFound;
