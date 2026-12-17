import { configureStore } from '@reduxjs/toolkit'
import signalementsReducer from './signalementsSlice.js'
import authReducer from './authSlice.js'
import { chargerEtat, sauvegarderEtat } from './persistance.js'

export const store = configureStore({
  reducer: {
    signalements: signalementsReducer,
    auth: authReducer,
  },
  preloadedState: chargerEtat(),
})

store.subscribe(() => sauvegarderEtat(store.getState()))