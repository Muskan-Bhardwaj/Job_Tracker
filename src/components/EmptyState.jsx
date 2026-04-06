import React from 'react';
import { Link } from 'react-router-dom';

function EmptyState({ icon: Icon, title, message, action, actionLink, actionText = 'Add new application' }) {
  return (
    <div className="empty-state">
      {Icon && <div className="empty-state-icon"><Icon /></div>}
      <div>
        <h3 className="empty-state-title">{title}</h3>
        <p className="empty-state-message">{message}</p>
      </div>
      {action || actionLink ? (
        actionLink ? (
          <Link to={actionLink} className="empty-state-action">
            + {actionText}
          </Link>
        ) : (
          <button className="empty-state-action" onClick={action}>
            + {actionText}
          </button>
        )
      ) : null}
    </div>
  );
}

export default EmptyState;
