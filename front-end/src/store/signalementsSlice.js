import { createSlice, createAsyncThunk, isAnyOf } from '@reduxjs/toolkit'
import * as service from '../services/signalementsService.js'
import { deconnecter } from './authSlice.js'

export const chargerSignalements = createAsyncThunk('signalements/charger', () =>
  service.recupererSignalements(),
)

export const changerStatut = createAsyncThunk('signalements/changerStatut', ({ id, statut }) =>
  service.modifierStatus(id, statut),
)

export const creerSignalement = createAsyncThunk('signalements/creer', (signalement) =>
  service.creerSignalement(signalement),
)

const etatInitial = { items: [], statut: 'idle', erreur: null, erreurAction: null }

const signalementsSlice = createSlice({
  name: 'signalements',
  initialState: etatInitial,
  extraReducers(builder) {
    builder
      .addCase(chargerSignalements.pending, (state) => {
        state.statut = 'chargement'
        state.erreur = null
      })
      .addCase(chargerSignalements.fulfilled, (state, action) => {
        state.statut = 'succes'
        state.items = action.payload
      })
      .addCase(chargerSignalements.rejected, (state, action) => {
        state.statut = 'erreur'
        state.erreur = action.error.message
      })
      .addCase(changerStatut.fulfilled, (state, action) => {
        const i = state.items.findIndex((s) => s.id === action.payload.id)
        state.items[i] = action.payload
      })
      .addCase(creerSignalement.fulfilled, (state, action) => {
        state.items.unshift(action.payload)
      })
      .addCase(deconnecter, () => etatInitial)
      .addMatcher(isAnyOf(changerStatut.pending, creerSignalement.pending), (state) => {
        state.erreurAction = null
      })
      .addMatcher(isAnyOf(changerStatut.rejected, creerSignalement.rejected), (state, action) => {
        state.erreurAction = action.error.message
      })
  },
})

export default signalementsSlice.reducer