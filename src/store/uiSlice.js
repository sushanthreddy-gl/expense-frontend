// src/store/uiSlice.js
import { createSlice } from "@reduxjs/toolkit";

const uiSlice = createSlice({
  name: "ui",
  initialState: {
    showAddExpense: false,
    showCreateGroup: false,
    showEditGroup: false,
  },
  reducers: {
    toggleAddExpense: (state) => {
      state.showAddExpense = !state.showAddExpense;
    },
    toggleCreateGroup: (state) => {
      state.showCreateGroup = !state.showCreateGroup;
    },
    toggleEditGroup: (state) => {
      state.showEditGroup = !state.showEditGroup;
    },
  },
});

export const {
  toggleAddExpense,
  toggleCreateGroup,
  toggleEditGroup,
} = uiSlice.actions;

export default uiSlice.reducer;
