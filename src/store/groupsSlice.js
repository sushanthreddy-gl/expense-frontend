// src/redux/slices/groupsSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import API from "../api/axiosInstance";

export const fetchGroups = createAsyncThunk(
  "groups/fetchGroups",
  async (_, thunkAPI) => {
    try {
      const res = await API.get("/groups");
      const analytics = await API.get("/analytics/groups/");
      return {
        groups: res.data.groups || [],
        analyticsData: analytics.data.data || []
      };
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to load groups"
      );
    }
  }
);

export const createGroup = createAsyncThunk(
  "groups/createGroup",
  async (payload, thunkAPI) => {
    try {
      const res = await API.post("/groups", payload);
      await thunkAPI.dispatch(fetchGroups());
      return res.data.group;
    } catch (err) {
      return thunkAPI.rejectWithValue(
        err.response?.data?.message || "Failed to create group"
      );
    }
  }
);

const groupsSlice = createSlice({
  name: "groups",
  initialState: {
    list: [],
    analyticsData: [],
    loading: false,
    error: ""
  },
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGroups.pending, (state) => {
        state.loading = true;
        state.error = "";
      })
      .addCase(fetchGroups.fulfilled, (state, action) => {
        state.loading = false;
        state.list = action.payload.groups;
        state.analyticsData = action.payload.analyticsData;
      })
      .addCase(fetchGroups.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      })
      .addCase(createGroup.rejected, (state, action) => {
        state.error = action.payload;
      });
  }
});

export default groupsSlice.reducer;
