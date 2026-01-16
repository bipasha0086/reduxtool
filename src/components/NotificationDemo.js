import React from 'react';
import { useNotification } from '../contexts/NotificationContext';

function NotificationDemo() {
  const { notifications, addNotification, removeNotification } =
    useNotification();

  const handleAddNotification = (type) => {
    const messages = {
      success: '✅ Operation completed successfully!',
      error: '❌ An error occurred!',
      warning: '⚠️ Warning: Please be careful!',
      info: 'ℹ️ This is informational!',
    };

    addNotification(messages[type], type, 4000);
  };

  return (
    <div className="card">
      <h2>🔔 Context API Demo - Notifications</h2>
      <p>
        This demo shows how to manage notifications globally using Context API.
        Notifications are automatically removed after a timeout or can be manually dismissed.
      </p>

      <div className="state-display">
        <strong>Active Notifications: {notifications.length}</strong>
        {notifications.length > 0 && (
          <ul style={{ marginTop: '10px', paddingLeft: '20px' }}>
            {notifications.map((notif) => (
              <li key={notif.id}>
                <span className={notif.type}>{notif.message}</span>
                <button
                  onClick={() => removeNotification(notif.id)}
                  style={{
                    marginLeft: '10px',
                    padding: '5px 10px',
                    fontSize: '12px',
                  }}
                >
                  Dismiss
                </button>
              </li>
            ))}
          </ul>
        )}
        {notifications.length === 0 && <p>No active notifications</p>}
      </div>

      <button onClick={() => handleAddNotification('success')}>
        ✅ Success
      </button>
      <button onClick={() => handleAddNotification('error')}>
        ❌ Error
      </button>
      <button onClick={() => handleAddNotification('warning')}>
        ⚠️ Warning
      </button>
      <button onClick={() => handleAddNotification('info')}>
        ℹ️ Info
      </button>

      <div className="info-badge">Context API with useState</div>
    </div>
  );
}

export default NotificationDemo;
