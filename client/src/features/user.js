import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import axios from "axios";
import Cookies from "js-cookie";

const initialState = {
  currentUser: undefined,
  isLoading: false
};

export const login = createAsyncThunk("auth/login", async (userData, thunkAPI) => {
  try {
    const response = await axios.post(
      "http://localhost:5555/api/user/auth/login",
      userData, 
      { withCredentials: true }
    );
    
    return response.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || "An error occurred");
  }
});

export const getCurrentUser = createAsyncThunk("auth/currentUser", async (_, thunkAPI) => {
  try {
    const token = Cookies.get("authToken") ?? "";
    const response = await axios.get("http://localhost:5555/api/user", {
      headers: {
        Authorization: `Bearer ${token}`,
      },
      withCredentials: true,
    });
    console.log(response.data)
    return response.data;
  } catch (err) {
    return thunkAPI.rejectWithValue(err.response?.data || "An error occurred");
  }
});

export const logout = createAsyncThunk("auth/logout", async (_, thunkAPI) => {
  try {
    Cookies.remove("authToken");
    return true;
  } catch (err) {
    return thunkAPI.rejectWithValue("An error occurred during logout");
  }
});


const authSlice = createSlice({
  name: "auth",
  initialState,
  extraReducers: builder => {
    builder
    .addCase(login.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(login.fulfilled, (state, action) => {
      state.isLoading = false;
      state.currentUser = action.payload;
    })
    .addCase(login.rejected, (state) => {
      state.isLoading = false;
    })
    .addCase(getCurrentUser.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(getCurrentUser.fulfilled, (state, action) => {
      state.isLoading = false;
      state.currentUser = action.payload;
    })
    .addCase(getCurrentUser.rejected, (state) => {
      state.isLoading = false;
      state.currentUser = null;
    })
    .addCase(logout.pending, (state) => {
      state.isLoading = true;
    })
    .addCase(logout.fulfilled, (state) => {
      state.isLoading = false;
      state.currentUser = null;
    })
    .addCase(logout.rejected, (state) => {
      state.isLoading = false;
    });
  }
})

export default authSlice.reducer;




