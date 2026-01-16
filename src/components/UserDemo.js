import React, { useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchUsers,
  setSearchTerm,
  setSortBy,
  selectFilteredUsers,
  selectUsersLoading,
  selectUsersError,
  selectSearchTerm,
  selectSortBy,
} from '../store/slices/userSlice';
import { useNotification } from '../contexts/NotificationContext';

function UserDemo() {
  const dispatch = useDispatch();
  const filteredUsers = useSelector(selectFilteredUsers);
  const loading = useSelector(selectUsersLoading);
  const error = useSelector(selectUsersError);
  const searchTerm = useSelector(selectSearchTerm);
  const sortBy = useSelector(selectSortBy);
  const { addNotification } = useNotification();

  useEffect(() => {
    dispatch(fetchUsers());
    addNotification('Users loaded successfully!', 'success');
  }, [dispatch, addNotification]);

  const handleSearchChange = (value) => {
    dispatch(setSearchTerm(value));
  };

  const handleSortChange = (value) => {
    dispatch(setSortBy(value));
  };

  return (
    <div className="card">
      <h2>👥 Redux Toolkit Demo - Async Data with Selectors</h2>
      <p>
        This demo shows Redux Toolkit's createAsyncThunk for async operations,
        custom selectors for derived state, and filtering/sorting functionality.
      </p>

      {error && (
        <div className="state-display" style={{ borderColor: '#e74c3c' }}>
          <span className="error">Error: {error}</span>
        </div>
      )}

      {loading && (
        <div className="state-display">
          <span className="warning">⏳ Loading users...</span>
        </div>
      )}

      <div style={{ margin: '15px 0' }}>
        <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '10px' }}>Search:</label>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => handleSearchChange(e.target.value)}
            placeholder="Search by name or email..."
          />
        </div>

        <div style={{ marginBottom: '10px' }}>
          <label style={{ marginRight: '10px' }}>Sort By:</label>
          <select
            value={sortBy}
            onChange={(e) => handleSortChange(e.target.value)}
            style={{
              padding: '8px 12px',
              borderRadius: '5px',
              border: '2px solid #ddd',
              fontSize: '14px',
            }}
          >
            <option value="name">Name</option>
            <option value="email">Email</option>
          </select>
        </div>
      </div>

      <div className="state-display">
        <strong>Showing {filteredUsers.length} users</strong>
      </div>

      {!loading && filteredUsers.length > 0 ? (
        <table
          style={{
            width: '100%',
            borderCollapse: 'collapse',
            marginTop: '15px',
          }}
        >
          <thead>
            <tr style={{ backgroundColor: '#f5f5f5', borderBottom: '2px solid #ddd' }}>
              <th style={{ padding: '10px', textAlign: 'left' }}>Name</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Email</th>
              <th style={{ padding: '10px', textAlign: 'left' }}>Role</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.map((user) => (
              <tr
                key={user.id}
                style={{ borderBottom: '1px solid #ddd', ':hover': { backgroundColor: '#f9f9f9' } }}
              >
                <td style={{ padding: '10px' }}>{user.name}</td>
                <td style={{ padding: '10px' }}>{user.email}</td>
                <td style={{ padding: '10px' }}>
                  <span
                    style={{
                      backgroundColor: '#667eea',
                      color: 'white',
                      padding: '4px 8px',
                      borderRadius: '3px',
                      fontSize: '12px',
                    }}
                  >
                    {user.role}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        !loading && (
          <p style={{ color: '#999', textAlign: 'center', padding: '20px 0' }}>
            {searchTerm ? 'No users match your search.' : 'No users found.'}
          </p>
        )
      )}

      <div className="info-badge">Redux Toolkit with createAsyncThunk</div>
    </div>
  );
}

export default UserDemo;
