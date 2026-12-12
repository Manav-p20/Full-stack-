
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import api, { getErrorMessage } from "../../api/client";

// Get saved admin safely
let savedUser = null;

try {
  savedUser = JSON.parse(localStorage.getItem("adminUser") || "null");
} catch {
  localStorage.removeItem("adminUser");
}

// Admin Login
export const loginAdmin = createAsyncThunk(
  "auth/loginAdmin",
  async (credentials, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/postadminlogin", {
        email: credentials.email,
        password: credentials.password,
      });

      localStorage.setItem("adminToken", data.token);
      localStorage.setItem("adminUser", JSON.stringify(data.admin));
      localStorage.setItem("isAuthenticated", "true");

      return data.admin;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

// Change Admin Password
export const changeAdminPassword = createAsyncThunk(
  "auth/changePassword",
  async (values, { rejectWithValue }) => {
    try {
      const { data } = await api.post("/changepassword", {
        oldPassword: values.oldPassword,
        newPassword: values.newPassword,
      });

      return data;
    } catch (error) {
      return rejectWithValue(getErrorMessage(error));
    }
  }
);

const authSlice = createSlice({
  name: "auth",

  initialState: {
    name: savedUser?.name || "",
    email: savedUser?.email || "",
    password: "",
    user: savedUser,
    isAuthenticated: Boolean(localStorage.getItem("adminToken")),
    loading: false,
    error: null,
    passwordChangeLoading: false,
    passwordChangeError: null,
    passwordChangeSuccess: false,
  },

  reducers: {
    // Set Admin Name
    setName: (state, action) => {
      state.name = action.payload;
    },

    // Set Admin Email
    setEmail: (state, action) => {
      state.email = action.payload;
    },

    // Set Password
    setPassword: (state, action) => {
      state.password = action.payload;
    },

    // Logout
    logout: (state) => {
      state.isAuthenticated = false;
      state.name = "";
      state.email = "";
      state.password = "";
      state.user = null;

      localStorage.removeItem("adminToken");
      localStorage.removeItem("adminUser");
      localStorage.removeItem("isAuthenticated");
    },

    // Clear Login Error
    clearAuthError: (state) => {
      state.error = null;
    },

    // Clear Password Status
    clearPasswordChangeStatus: (state) => {
      state.passwordChangeError = null;
      state.passwordChangeSuccess = false;
    },
  },

  extraReducers: (builder) => {
    builder
      // Login Pending
      .addCase(loginAdmin.pending, (state) => {
        state.loading = true;
        state.error = null;
      })

      // Login Success
      .addCase(loginAdmin.fulfilled, (state, action) => {
        state.loading = false;
        state.user = action.payload;
        state.name = action.payload.name || "";
        state.email = action.payload.email || "";
        state.password = "";
        state.isAuthenticated = true;
        state.error = null;
      })

      // Login Failed
      .addCase(loginAdmin.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload || "Login failed";
      })

      // Change Password Pending
      .addCase(changeAdminPassword.pending, (state) => {
        state.passwordChangeLoading = true;
        state.passwordChangeError = null;
        state.passwordChangeSuccess = false;
      })

      // Change Password Success
      .addCase(changeAdminPassword.fulfilled, (state) => {
        state.passwordChangeLoading = false;
        state.passwordChangeSuccess = true;
        state.passwordChangeError = null;
      })

      // Change Password Failed
      .addCase(changeAdminPassword.rejected, (state, action) => {
        state.passwordChangeLoading = false;
        state.passwordChangeError =
          action.payload || "Password change failed";
      });
  },
});

// Export all actions
export const {
  setName,
  setEmail,
  setPassword,
  logout,
  clearAuthError,
  clearPasswordChangeStatus,
} = authSlice.actions;

export default authSlice.reducer;
