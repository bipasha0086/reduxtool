import React from 'react';
import { Provider } from 'react-redux';
import store from './store/store';
import { ThemeProvider } from './contexts/ThemeContext';
import { NotificationProvider, useNotification } from './contexts/NotificationContext';
import ThemeDemo from './components/ThemeDemo';
import NotificationDemo from './components/NotificationDemo';
import CounterDemo from './components/CounterDemo';
import UserDemo from './components/UserDemo';
import './App.css';

function AppContent() {
  const { notifications } = useNotification();

  return (
    <div className="container">
      <h1>🚀 Advanced State Management</h1>
      <p style={{ color: 'white', textAlign: 'center', marginBottom: '20px', fontSize: '1.1rem' }}>
        Context API + Redux Toolkit - Complete Examples & Best Practices
      </p>

      {/* Notifications Display */}
      {notifications.length > 0 && (
        <div style={{
          position: 'fixed',
          top: '20px',
          right: '20px',
          zIndex: 1000,
          maxWidth: '400px',
        }}>
          {notifications.map((notif) => (
            <div
              key={notif.id}
              style={{
                backgroundColor: notif.type === 'success' ? '#27ae60' :
                              notif.type === 'error' ? '#e74c3c' :
                              notif.type === 'warning' ? '#f39c12' : '#3498db',
                color: 'white',
                padding: '15px 20px',
                borderRadius: '5px',
                marginBottom: '10px',
                boxShadow: '0 5px 15px rgba(0, 0, 0, 0.2)',
                animation: 'slideIn 0.3s ease-in-out',
              }}
            >
              {notif.message}
            </div>
          ))}
        </div>
      )}

      <div className="demo-grid">
        <ThemeDemo />
        <NotificationDemo />
        <CounterDemo />
        <UserDemo />
      </div>

      <div className="divider"></div>

      {/* Info Section */}
      <div style={{
        background: 'white',
        padding: '25px',
        borderRadius: '10px',
        marginTop: '30px',
        boxShadow: '0 10px 40px rgba(0, 0, 0, 0.2)',
      }}>
        <h2 style={{ color: '#667eea', marginBottom: '15px' }}>📚 Key Concepts</h2>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px' }}>
          <div>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Context API</h3>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#666' }}>
              <li>Simple state management for local/global state</li>
              <li>Built into React, no external dependencies</li>
              <li>Best for: themes, auth, notifications</li>
              <li>useContext + useReducer pattern</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Redux Toolkit</h3>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#666' }}>
              <li>Powerful state management for complex apps</li>
              <li>Slices, actions, reducers in one place</li>
              <li>Async thunks for API calls</li>
              <li>Built-in middleware and DevTools</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Best Practices</h3>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#666' }}>
              <li>Use Context API for simple global state</li>
              <li>Use Redux for complex state trees</li>
              <li>Create custom hooks for state logic</li>
              <li>Use selectors to derive state</li>
            </ul>
          </div>

          <div>
            <h3 style={{ color: '#667eea', marginBottom: '10px' }}>When to Use What</h3>
            <ul style={{ paddingLeft: '20px', lineHeight: '1.8', color: '#666' }}>
              <li><strong>Context API:</strong> Theme, language, auth</li>
              <li><strong>Redux:</strong> Counter, todo, user list, complex forms</li>
              <li><strong>Both:</strong> Large apps with multiple state domains</li>
            </ul>
          </div>
        </div>

        <div style={{
          marginTop: '20px',
          padding: '15px',
          backgroundColor: '#f5f5f5',
          borderRadius: '5px',
          borderLeft: '4px solid #667eea',
          color: '#666',
          lineHeight: '1.8',
        }}>
          <strong>💡 Tip:</strong> This project demonstrates both patterns in action.
          Context API handles themes and notifications, while Redux Toolkit manages counter and user data.
          Combine them strategically for optimal performance and maintainability!
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <Provider store={store}>
      <ThemeProvider>
        <NotificationProvider>
          <AppContent />
        </NotificationProvider>
      </ThemeProvider>
    </Provider>
  );
}

export default App;
