// src/store/expensesSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../api/axiosInstance";

export const fetchGroupExpenses = createAsyncThunk(
  "expenses/fetchGroupExpenses",
  async (groupId, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/expenses/group/${groupId}`);
      return { groupId, expenses: res.data };
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

export const fetchPersonalExpenses = createAsyncThunk(
  "expenses/fetchPersonalExpenses",
  async (_, { rejectWithValue }) => {
    try {
      const res = await axios.get(`/expenses/personal`);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

export const addExpense = createAsyncThunk(
  "expenses/addExpense",
  async (payload, { rejectWithValue }) => {
    try {
      const res = await axios.post(`/expenses`, payload);
      return res.data;
    } catch (err) {
      return rejectWithValue(err.response?.data);
    }
  }
);

const expensesSlice = createSlice({
  name: "expenses",
  initialState: {
    personal: [],
    groupExpenses: {}, // keyed by groupId
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroupExpenses.fulfilled, (state, action) => {
        state.groupExpenses[action.payload.groupId] = action.payload.expenses;
      })
      .addCase(fetchPersonalExpenses.fulfilled, (state, action) => {
        state.personal = action.payload;
      })
      .addCase(addExpense.fulfilled, (state, action) => {
        const gId = action.payload.groupId;
        if (!state.groupExpenses[gId]) state.groupExpenses[gId] = [];
        state.groupExpenses[gId].push(action.payload);
      });
  },
});

export default expensesSlice.reducer;
