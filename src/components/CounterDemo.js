import React, { useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  increment,
  decrement,
  incrementByAmount,
  reset,
  addItem,
  removeItem,
  toggleItemCompletion,
  clearItems,
} from '../store/slices/counterSlice';
import { useNotification } from '../contexts/NotificationContext';

function CounterDemo() {
  const dispatch = useDispatch();
  const { count, items } = useSelector((state) => state.counter);
  const [inputValue, setInputValue] = useState('');
  const [customAmount, setCustomAmount] = useState('5');
  const { addNotification } = useNotification();

  const handleAddItem = () => {
    if (inputValue.trim()) {
      dispatch(addItem(inputValue));
      setInputValue('');
      addNotification(`Item "${inputValue}" added!`, 'success');
    }
  };

  const handleIncrement = () => {
    dispatch(increment());
  };

  const handleDecrement = () => {
    dispatch(decrement());
  };

  const handleIncrementByAmount = () => {
    const amount = parseInt(customAmount);
    if (!isNaN(amount)) {
      dispatch(incrementByAmount(amount));
      addNotification(`Counter increased by ${amount}`, 'success');
    }
  };

  const handleReset = () => {
    dispatch(reset());
    addNotification('Counter reset to 0', 'info');
  };

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
    addNotification('Item removed!', 'info');
  };

  const handleToggleCompletion = (id) => {
    dispatch(toggleItemCompletion(id));
  };

  const handleClearItems = () => {
    if (items.length > 0) {
      dispatch(clearItems());
      addNotification('All items cleared!', 'warning');
    }
  };

  const completedCount = items.filter((item) => item.completed).length;

  return (
    <div className="card">
      <h2>📊 Redux Toolkit Demo - Counter & Todo List</h2>
      <p>
        This demo showcases Redux Toolkit for state management with slices,
        actions, and selectors. Perfect for managing complex application state.
      </p>

      {/* Counter Section */}
      <div style={{ marginBottom: '20px' }}>
        <h3 style={{ color: '#667eea', marginBottom: '10px' }}>Counter</h3>
        <div className="state-display">
          <strong>Current Count: {count}</strong>
        </div>

        <button onClick={handleIncrement}>➕ Increment</button>
        <button onClick={handleDecrement}>➖ Decrement</button>
        <button onClick={handleReset}>🔄 Reset</button>

        <div style={{ margin: '10px 0' }}>
          <input
            type="number"
            value={customAmount}
            onChange={(e) => setCustomAmount(e.target.value)}
            placeholder="Amount"
          />
          <button onClick={handleIncrementByAmount}>Add Amount</button>
        </div>
      </div>

      {/* Todo List Section */}
      <div style={{ borderTop: '2px solid #eee', paddingTop: '15px' }}>
        <h3 style={{ color: '#667eea', marginBottom: '10px' }}>
          Todo List ({items.length} items, {completedCount} completed)
        </h3>

        <div style={{ margin: '10px 0', display: 'flex', gap: '5px' }}>
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && handleAddItem()}
            placeholder="Add a new item..."
            style={{ flex: 1 }}
          />
          <button onClick={handleAddItem}>Add Item</button>
        </div>

        {items.length > 0 ? (
          <>
            <ul style={{ listStyle: 'none', padding: 0, margin: '10px 0' }}>
              {items.map((item) => (
                <li
                  key={item.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    padding: '10px',
                    borderRadius: '5px',
                    backgroundColor: item.completed ? '#f0f0f0' : '#fff',
                    marginBottom: '5px',
                    border: '1px solid #ddd',
                  }}
                >
                  <input
                    type="checkbox"
                    checked={item.completed}
                    onChange={() => handleToggleCompletion(item.id)}
                    style={{ marginRight: '10px', cursor: 'pointer' }}
                  />
                  <span
                    style={{
                      textDecoration: item.completed ? 'line-through' : 'none',
                      color: item.completed ? '#999' : '#333',
                      flex: 1,
                    }}
                  >
                    {item.text}
                  </span>
                  <button
                    onClick={() => handleRemoveItem(item.id)}
                    style={{
                      padding: '5px 10px',
                      fontSize: '12px',
                      background: '#e74c3c',
                    }}
                  >
                    Delete
                  </button>
                </li>
              ))}
            </ul>
            <button
              onClick={handleClearItems}
              style={{
                background: '#e74c3c',
                width: '100%',
              }}
            >
              🗑️ Clear All Items
            </button>
          </>
        ) : (
          <p style={{ color: '#999', textAlign: 'center', padding: '20px 0' }}>
            No items yet. Add one to get started!
          </p>
        )}
      </div>

      <div className="info-badge">Redux Toolkit with Slices</div>
    </div>
  );
}

export default CounterDemo;
