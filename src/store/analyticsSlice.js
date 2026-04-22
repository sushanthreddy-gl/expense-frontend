import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import axios from "../api/axiosInstance";

export const fetchUserGroupAnalytics = createAsyncThunk(
  "analytics/fetch",
  async (_, thunkAPI) => {
    try {
      const res = await axios.get("/analytics/groups");
      // console.log("Analytics response:", res.data.analytics);
      return res.data.analytics;
    } catch (err) {
      return thunkAPI.rejectWithValue(err.response?.data?.message || "Failed");
    }
  }
);

const analyticsSlice = createSlice({
  name: "analytics",
  initialState: {
    groups: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUserGroupAnalytics.pending, (state) => {
        state.loading = true;
      })
      .addCase(fetchUserGroupAnalytics.fulfilled, (state, action) => {
        state.loading = false;
        state.groups = action.payload;
      })
      .addCase(fetchUserGroupAnalytics.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export default analyticsSlice.reducer;
