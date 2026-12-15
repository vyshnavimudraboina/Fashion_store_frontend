
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { authAPI } from "../services/api";

// Load login details from localStorage
const loadAuthFromStorage = () => ({
  isLoggedIn: localStorage.getItem("isLoggedIn") === "true",
  user:
    localStorage.getItem("isLoggedIn") === "true"
      ? {
          email: localStorage.getItem("userEmail") || "",
          name: localStorage.getItem("userName") || "Customer",
          role: localStorage.getItem("userRole") || "user",
        }
      : null,
  loading: false,
  error: null,
});

// LOGIN USER
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async ({ email, password }, { rejectWithValue }) => {
    const cleanEmail = email.trim().toLowerCase();

    try {
      // Get users from backend
      const response = await authAPI.getUsers();
      const apiUsers = Array.isArray(response.data)
        ? response.data
        : [];

      // Find matching user
      const foundUser = apiUsers.find(
        (u) =>
          u.email?.trim().toLowerCase() === cleanEmail &&
          u.password === password
      );

      if (!foundUser) {
        return rejectWithValue("Invalid Email or Password!");
      }

      return {
        ...foundUser,
        role: foundUser.role || "user",
      };
    } catch (error) {
      return rejectWithValue(
        "Unable to connect to backend. Please try again."
      );
    }
  }
);

// REGISTER USER
export const registerUser = createAsyncThunk(
  "auth/registerUser",
  async (userData, { rejectWithValue }) => {
    const cleanEmail = userData.email.trim().toLowerCase();

    try {
      // Get existing users from backend
      const response = await authAPI.getUsers();

      const apiUsers = Array.isArray(response.data)
        ? response.data
        : [];

      // Check duplicate email
      const emailExists = apiUsers.some(
        (u) => u.email?.trim().toLowerCase() === cleanEmail
      );

      if (emailExists) {
        return rejectWithValue(
          "Email already registered! Please log in."
        );
      }

      // Create new user
      const newUser = {
        ...userData,
        email: cleanEmail,
        id: Date.now(),
        role: "user",
      };

      // Save user in backend
      const registerResponse = await authAPI.register(newUser);

      // The backend database is the source of truth for registered users.
      return registerResponse.data;
    } catch (error) {
      return rejectWithValue(
        error.response?.data?.message ||
          "Registration failed. Please try again."
      );
    }
  }
);

// AUTH SLICE
const authSlice = createSlice({
  name: "auth",
  initialState: loadAuthFromStorage(),

  reducers: {
    // Logout user
    logoutUser: (state) => {
      state.isLoggedIn = false;
      state.user = null;
      state.error = null;

      localStorage.removeItem("isLoggedIn");
      localStorage.removeItem("userEmail");
      localStorage.removeItem("userName");
      localStorage.removeItem("userRole");
      localStorage.removeItem("isAdmin");
      localStorage.removeItem("authToken");

      window.dispatchEvent(new Event("authChange"));
    },
  },

  extraReducers: (builder) => {
    builder

      // LOGIN PENDING
      .addCase(loginUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // LOGIN SUCCESS
      .addCase(loginUser.fulfilled, (state, action) => {
        state.loading = false;
        state.isLoggedIn = true;
        state.user = action.payload;

        const role = action.payload.role || "user";

        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("userEmail", action.payload.email);
        localStorage.setItem(
          "userName",
          action.payload.name || "Customer"
        );
        localStorage.setItem("userRole", role);
        localStorage.setItem(
          "isAdmin",
          role === "admin" ? "true" : "false"
        );

        window.dispatchEvent(new Event("authChange"));
      })

      // LOGIN FAILED
      .addCase(loginUser.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // REGISTER PENDING
      .addCase(registerUser.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // REGISTER SUCCESS
      .addCase(registerUser.fulfilled, (state) => {
        state.loading = false;
      })

      // REGISTER FAILED
      .addCase(registerUser.rejected, (state, action) => {
        state.loading = false;
        state.error =
          action.payload || "Registration failed";
      });
  },
});

export const { logoutUser } = authSlice.actions;

export default authSlice.reducer;
