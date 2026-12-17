import { createSlice, createAsyncThunk, nanoid } from '@reduxjs/toolkit'
import { recupererSignalements } from '../api/fakeApi.js'

export const chargerSignalements = createAsyncThunk(
  'signalements/charger',
  async () => {
    return await recupererSignalements()
  },
)

const signalementsSlice = createSlice({
  name: 'signalements',
  initialState: { items: [], statut: 'idle', erreur: null },
  reducers: {
    prendreEnCharge(state, action) {
      const s = state.items.find((s) => s.id === action.payload)
      if (s && s.statut === 'Nouveau') {
        s.statut = 'En cours'
      }
    },
    resoudre(state, action) {
      const s = state.items.find((s) => s.id === action.payload)
      if (s && s.statut === 'En cours') {
        s.statut = 'Résolu'
      }
    },
    ajouter: {
      reducer(state, action) {
        state.items.unshift(action.payload)
      },
      prepare(titre, quartier, urgent) {
        return {
          payload: {
            id: 'SIG-' + nanoid(5),
            titre,
            quartier,
            urgent,
            categorie: 'Voirie',
            statut: 'Nouveau',
            anciennete: 0,
            photo: false,
            description: 'Signalement créé depuis le tableau de bord.',
          },
        }
      },
    },
  },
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
  },
})

export const { prendreEnCharge, resoudre, ajouter } = signalementsSlice.actions
export default signalementsSlice.reducer