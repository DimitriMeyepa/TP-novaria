import { createSlice } from '@reduxjs/toolkit'

const authSlice = createSlice({
  name: 'auth',
  initialState: { agent: '' },
  reducers: {
    connecter(state, action) {
      state.agent = action.payload
    },
    deconnecter(state) {
      state.agent = ''
    },
  },
})

export const { connecter, deconnecter } = authSlice.actions
export default authSlice.reducer