import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { connexion } from "../services/authService.js";

export const seConnecter = createAsyncThunk(
  "auth/seConnecter",
  async ({ nom, motDePasse }) => {
    const agent = await connexion(nom, motDePasse);
    return agent;
  },
);

const etatInitial = { agent: "", statut: "idle", erreur: null };

const authSlice = createSlice({
  name: "auth",
  initialState: etatInitial,
  reducers: {
    deconnecter() {
      return etatInitial;
    },
  },
  extraReducers(builder) {
    builder
      .addCase(seConnecter.pending, (state) => {
        state.statut = "chargement";
        state.erreur = null;
      })
      .addCase(seConnecter.fulfilled, (state, action) => {
        state.statut = "succes";
        state.nom = action.payload.nom;
        state.token = action.payload.token;
      })
      .addCase(seConnecter.rejected, (state, action) => {
        state.statut = "erreur";
        state.erreur = action.error.message;
      });
  },
});

export const { connecter, deconnecter } = authSlice.actions;
export default authSlice.reducer;
