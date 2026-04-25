import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
import axios from 'axios'

export const fetchUsers = createAsyncThunk(
  'users/fetchUsers',
  async () => {
    const res = await axios.get('https://jsonplaceholder.typicode.com/users')
    return res.data
  }
)

const usersSlice = createSlice({
  name: 'users',
  initialState: {
    data: [],
    status: 'idle'
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.status = 'success'
        state.data = action.payload
      })
      .addCase(fetchUsers.rejected, (state) => {
        state.status = 'error'
      })
  }
})

export default usersSlice.reducer