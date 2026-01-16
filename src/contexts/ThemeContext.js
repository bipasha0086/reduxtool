import React, { createContext, useContext, useReducer, useCallback } from 'react';

// Create the context
const ThemeContext = createContext();

// Action types
export const ACTIONS = {
  TOGGLE_DARK_MODE: 'TOGGLE_DARK_MODE',
  SET_PRIMARY_COLOR: 'SET_PRIMARY_COLOR',
  SET_FONT_SIZE: 'SET_FONT_SIZE',
  RESET_THEME: 'RESET_THEME',
};

// Initial state
const initialState = {
  isDarkMode: false,
  primaryColor: '#667eea',
  fontSize: 16,
};

// Reducer function
function themeReducer(state, action) {
  switch (action.type) {
    case ACTIONS.TOGGLE_DARK_MODE:
      return { ...state, isDarkMode: !state.isDarkMode };
    case ACTIONS.SET_PRIMARY_COLOR:
      return { ...state, primaryColor: action.payload };
    case ACTIONS.SET_FONT_SIZE:
      return { ...state, fontSize: action.payload };
    case ACTIONS.RESET_THEME:
      return initialState;
    default:
      return state;
  }
}

// Context Provider Component
export function ThemeProvider({ children }) {
  const [state, dispatch] = useReducer(themeReducer, initialState);

  const toggleDarkMode = useCallback(() => {
    dispatch({ type: ACTIONS.TOGGLE_DARK_MODE });
  }, []);

  const setPrimaryColor = useCallback((color) => {
    dispatch({ type: ACTIONS.SET_PRIMARY_COLOR, payload: color });
  }, []);

  const setFontSize = useCallback((size) => {
    dispatch({ type: ACTIONS.SET_FONT_SIZE, payload: size });
  }, []);

  const resetTheme = useCallback(() => {
    dispatch({ type: ACTIONS.RESET_THEME });
  }, []);

  const value = {
    state,
    toggleDarkMode,
    setPrimaryColor,
    setFontSize,
    resetTheme,
  };

  return (
    <ThemeContext.Provider value={value}>
      {children}
    </ThemeContext.Provider>
  );
}

// Custom hook to use the context
export function useTheme() {
  const context = useContext(ThemeContext);
  if (!context) {
    throw new Error('useTheme must be used within ThemeProvider');
  }
  return context;
}
