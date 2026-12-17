import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { connexion } from "../services/authService.js";

export const seConnecter = createAsyncThunk(
  "auth/seConnecter",
  // seConnecter : renvoyez simplement la réponse du serveur
  async ({ nom, motDePasse }) => {
    const agent = await connexion(nom, motDePasse);
    return agent;
  },
);

const etatInitial = { agent: "", token: null, statut: "idle", erreur: null };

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
      // pending
      .addCase(seConnecter.pending, (state) => {
        state.statut = "chargement";
        state.erreur = null;
      })
      // fulfilled
      .addCase(seConnecter.fulfilled, (state, action) => {
        state.statut = "succes";
        state.agent = action.payload.nom;
        state.token = action.payload.token;
      })
      // rejected
      .addCase(seConnecter.rejected, (state, action) => {
        state.statut = "erreur";
        state.erreur = action.error.message;
      });
  },
});

export const { connecter, deconnecter } = authSlice.actions;
export default authSlice.reducer;
