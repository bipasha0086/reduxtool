import React from 'react';

function NotificationList() {
  return (
    <div style={{
      position: 'fixed',
      top: '20px',
      right: '20px',
      zIndex: 1000,
      maxWidth: '400px',
    }}>
      {/* Notifications will be rendered here by a parent component */}
    </div>
  );
}

export default NotificationList;
