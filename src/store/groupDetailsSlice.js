// src/redux/slices/groupDetailsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosInstance";

export const fetchGroupDetails = createAsyncThunk(
  "groupDetails/fetchGroupDetails",
  async (groupId, thunkAPI) => {
    try {
      const res = await API.get(`/groups/${groupId}`);
      return res.data.group;
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to load group");
    }
  }
);

export const fetchGroupBalances = createAsyncThunk(
  "groupDetails/fetchBalances",
  async (groupId, thunkAPI) => {
    try {
      const res = await API.get(`/settlements/settleGroup/${groupId}`);
      return { settlements: res.data || []};
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to load balances");
    }
  }
);

export const fetchGroupTransactions = createAsyncThunk(
  "groupDetails/fetchTransactions",
  async (groupId, thunkAPI) => {
    try {
      const res = await API.get(`/settlements/group/${groupId}`);
      return res.data.settlements || [];
    } catch {
      return thunkAPI.rejectWithValue("Failed to load transactions");
    }
  }
);

export const addSettlement = createAsyncThunk(
  "groupDetails/addSettlement",
  async ({ groupId, fromUser, toUser, amount }, thunkAPI) => {
    try {
      await API.post("/settlements", { fromUser, toUser, amount, groupId });

      await thunkAPI.dispatch(fetchGroupBalances(groupId));
      await thunkAPI.dispatch(fetchGroupTransactions(groupId));
    } catch (err) {
      return thunkAPI.rejectWithValue("Failed to add settlement");
    }
  }
);

const groupDetailsSlice = createSlice({
  name: "groupDetails",
  initialState: {
    group: null,
    balances: [],
    settlements: [],
    transactions: [],
    loading: false,
    error: ""
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroupDetails.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchGroupDetails.fulfilled, (state, action) => {
        state.group = action.payload;
        state.loading = false;
      })
      .addCase(fetchGroupDetails.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(fetchGroupBalances.fulfilled, (state, action) => {
        state.balances = action.payload.balances;
        state.settlements = action.payload.settlements;
      })
      .addCase(fetchGroupTransactions.fulfilled, (state, action) => {
        state.transactions = action.payload;
      });
  }
});

export default groupDetailsSlice.reducer;
