import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';

// Simulated API call
export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async (_, { rejectWithValue }) => {
    try {
      // Simulate API delay
      await new Promise((resolve) => setTimeout(resolve, 1000));

      const mockUsers = [
        { id: 1, name: 'Alice Johnson', email: 'alice@example.com', role: 'Admin' },
        { id: 2, name: 'Bob Smith', email: 'bob@example.com', role: 'User' },
        { id: 3, name: 'Charlie Davis', email: 'charlie@example.com', role: 'Editor' },
      ];

      return mockUsers;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const initialState = {
  data: [],
  loading: false,
  error: null,
  filters: {
    searchTerm: '',
    sortBy: 'name',
  },
};

export const userSlice = createSlice({
  name: 'users',
  initialState,
  reducers: {
    setSearchTerm: (state, action) => {
      state.filters.searchTerm = action.payload;
    },
    setSortBy: (state, action) => {
      state.filters.sortBy = action.payload;
    },
    clearError: (state) => {
      state.error = null;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.data = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { setSearchTerm, setSortBy, clearError } = userSlice.actions;

// Selectors
export const selectUsers = (state) => state.users.data;
export const selectUsersLoading = (state) => state.users.loading;
export const selectUsersError = (state) => state.users.error;
export const selectSearchTerm = (state) => state.users.filters.searchTerm;
export const selectSortBy = (state) => state.users.filters.sortBy;

export const selectFilteredUsers = (state) => {
  const { data, filters } = state.users;
  let filtered = [...data];

  if (filters.searchTerm) {
    filtered = filtered.filter((user) =>
      user.name.toLowerCase().includes(filters.searchTerm.toLowerCase()) ||
      user.email.toLowerCase().includes(filters.searchTerm.toLowerCase())
    );
  }

  if (filters.sortBy === 'name') {
    filtered.sort((a, b) => a.name.localeCompare(b.name));
  } else if (filters.sortBy === 'email') {
    filtered.sort((a, b) => a.email.localeCompare(b.email));
  }

  return filtered;
};

export default userSlice.reducer;
