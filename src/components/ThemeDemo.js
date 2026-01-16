import React from 'react';
import { useTheme } from '../contexts/ThemeContext';
import { useNotification } from '../contexts/NotificationContext';

function ThemeDemo() {
  const { state, toggleDarkMode, setPrimaryColor, setFontSize, resetTheme } =
    useTheme();
  const { addNotification } = useNotification();

  const handleColorChange = (color) => {
    setPrimaryColor(color);
    addNotification(`Color changed to ${color}`, 'success');
  };

  const handleFontSizeChange = (size) => {
    setFontSize(parseInt(size));
    addNotification(`Font size changed to ${size}px`, 'success');
  };

  return (
    <div className="card">
      <h2>🎨 Context API Demo - Theme Management</h2>
      <p>
        This demo showcases Context API with useReducer for managing application theme state.
        All changes are managed through context and persist across the application.
      </p>

      <div className="state-display">
        <strong>Current Theme State:</strong>
        <br />
        Dark Mode: {state.isDarkMode ? '✅ Enabled' : '❌ Disabled'}
        <br />
        Primary Color: {state.primaryColor}
        <br />
        Font Size: {state.fontSize}px
      </div>

      <button onClick={toggleDarkMode}>
        {state.isDarkMode ? '☀️ Light Mode' : '🌙 Dark Mode'}
      </button>

      <div style={{ margin: '10px 0' }}>
        <label style={{ marginRight: '10px' }}>Select Color:</label>
        <button onClick={() => handleColorChange('#667eea')}>Purple</button>
        <button onClick={() => handleColorChange('#e74c3c')}>Red</button>
        <button onClick={() => handleColorChange('#27ae60')}>Green</button>
        <button onClick={() => handleColorChange('#f39c12')}>Orange</button>
      </div>

      <div style={{ margin: '10px 0' }}>
        <label style={{ marginRight: '10px' }}>Font Size:</label>
        <input
          type="number"
          min="12"
          max="24"
          value={state.fontSize}
          onChange={(e) => handleFontSizeChange(e.target.value)}
          style={{ width: '80px' }}
        />
        px
      </div>

      <button onClick={() => {
        resetTheme();
        addNotification('Theme reset to defaults', 'info');
      }}>
        🔄 Reset Theme
      </button>

      <div className="info-badge">Context API with useReducer</div>
    </div>
  );
}

export default ThemeDemo;
