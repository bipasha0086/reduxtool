# Advanced State Management with Context API & Redux Toolkit

A comprehensive React application demonstrating advanced state management patterns using both **Context API** and **Redux Toolkit** with practical, real-world examples.

## 🎯 Features

### Context API Demos
1. **Theme Management** - useReducer with Context for application-wide theme control
   - Toggle dark/light mode
   - Change primary colors
   - Adjust font sizes
   - Full state persistence across components

2. **Notification System** - useState with Context for managing notifications
   - Add/remove notifications
   - Auto-dismiss with configurable timeouts
   - Multiple notification types (success, error, warning, info)

### Redux Toolkit Demos
1. **Counter & Todo List** - Redux Toolkit slices for counter and item management
   - Increment/decrement counter
   - Add/remove todo items
   - Toggle item completion
   - Clear all items functionality
   - Increment by custom amount

2. **User Management** - Async data fetching with createAsyncThunk
   - Fetch users from simulated API
   - Search functionality
   - Sort by name or email
   - Loading and error states
   - Custom selectors for derived state

## 📁 Project Structure

```
src/
├── components/
│   ├── ThemeDemo.js          # Context API theme example
│   ├── NotificationDemo.js   # Context API notifications
│   ├── CounterDemo.js        # Redux counter & todos
│   ├── UserDemo.js           # Redux async data
│   └── NotificationList.js   # Notification display
├── contexts/
│   ├── ThemeContext.js       # Theme context provider
│   └── NotificationContext.js # Notification context provider
├── store/
│   ├── store.js              # Redux store configuration
│   └── slices/
│       ├── counterSlice.js   # Counter reducer logic
│       └── userSlice.js      # User reducer with async thunk
├── App.js                    # Main application component
├── App.css                   # App animations
└── index.js                  # Entry point
```

## 🚀 Getting Started

### Prerequisites
- Node.js (v14 or higher)
- npm or yarn

### Installation

1. **Install dependencies:**
```bash
npm install
```

2. **Start the development server:**
```bash
npm start
```

3. **Open your browser:**
Navigate to `http://localhost:3000` to see the application

## 💡 Key Concepts Explained

### Context API (When to Use)
- ✅ Simple global state (themes, authentication, notifications)
- ✅ Avoid prop drilling for deeply nested components
- ✅ State that doesn't change frequently
- ❌ Complex state with many transitions
- ❌ Large-scale applications with multiple features

**Pattern:** useContext + useReducer for more complex state logic

### Redux Toolkit (When to Use)
- ✅ Complex state management requirements
- ✅ Async operations and side effects
- ✅ Time-travel debugging needs
- ✅ Middleware requirements
- ✅ Large applications with multiple state domains

**Pattern:** Slices combining reducers, actions, and selectors in one place

### Best Practices Demonstrated

1. **Separation of Concerns**
   - Use Context API for application-wide settings
   - Use Redux for feature-specific state
   - Custom hooks for state logic encapsulation

2. **Selector Pattern**
   - Redux selectors for derived state
   - Prevents unnecessary re-renders
   - Centralized data transformation logic

3. **Async Operations**
   - createAsyncThunk for async Redux operations
   - Proper loading and error state handling
   - Simulated API calls with realistic delays

4. **Performance Optimization**
   - useCallback for memoized callbacks
   - Custom hooks to reduce boilerplate
   - Selectors for derived state

## 🎨 Components Breakdown

### Theme Demo
- Demonstrates Context API with useReducer
- Shows color selection and font size adjustment
- Includes state reset functionality

### Notification Demo
- Shows Context API with useState
- Demonstrates notification creation and management
- Auto-dismiss functionality with manual dismissal option

### Counter Demo
- Demonstrates Redux Toolkit slices
- Basic counter operations (increment, decrement, reset)
- Todo list management with Redux
- Custom amount increment

### User Demo
- Demonstrates Redux Toolkit with createAsyncThunk
- Async data fetching with loading states
- Search and sort functionality
- Custom selectors for filtered data

## 🛠️ Technologies Used

- **React** - UI library
- **Redux Toolkit** - State management
- **React-Redux** - Redux bindings for React
- **Context API** - Built-in React state management
- **Hooks** - Functional component patterns

## 📚 Available Scripts

- `npm start` - Run development server
- `npm build` - Create production build
- `npm test` - Run tests
- `npm eject` - Expose configuration files (irreversible)

## 🎓 Learning Resources

This project provides working examples of:
- Creating custom Context providers
- Using useContext and useReducer together
- Building Redux Toolkit slices with actions and reducers
- Creating async thunks for API calls
- Implementing selector patterns
- Combining multiple state management approaches

## 💬 Common Questions

**Q: When should I use Context API vs Redux?**
A: Use Context API for simple, local state (themes, auth). Use Redux for complex, shared state that needs advanced features like middleware and time-travel debugging.

**Q: Can I use both in the same app?**
A: Yes! This project demonstrates exactly that. Use Context for application settings and Redux for business logic state.

**Q: How do I prevent unnecessary re-renders?**
A: Use Redux selectors, split contexts by concern, and memoize components when needed.

## 📝 License

MIT

## 🤝 Contributing

Feel free to extend this project with more examples and patterns!

---

**Happy coding! 🎉**
