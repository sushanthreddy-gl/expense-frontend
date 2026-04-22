// src/store/store.js
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./userSlice";
import groupsReducer from "./groupsSlice";
import groupDetailsReducer from "./groupDetailsSlice";
import expensesReducer from "./expensesSlice";
import uiReducer from "./uiSlice";
import analyticsReducer from "./analyticsSlice";
import aiExpenseReducer from "./aiExpenseSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    groups: groupsReducer,
    expenses: expensesReducer,
    ui: uiReducer,
    groupDetails: groupDetailsReducer,
    analytics: analyticsReducer,
    aiExpense: aiExpenseReducer,
  }
});
