import { create } from "zustand";
import { authService } from "@/services/authService";
import type {
  LoginPayload,
  LoginResponse,
  UserInfo,
} from "@/props/api/service/auth.props";

export interface AuthState {
  isAuthenticated: boolean;
  token: string | null;
  userInfo: UserInfo | null;

  login: (payload: LoginPayload) => Promise<boolean>;
  forceLogin: (payload: LoginPayload) => Promise<boolean>;
  refreshToken: () => Promise<string>;
  signUp: () => Promise<void>;
  fetchUserInfo: () => Promise<UserInfo | null>;
  updateUserInfo: (userId: string) => Promise<void>;
  changePassword: () => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  isAuthenticated: false,
  token: null,
  userInfo: null,

  login: async (payload) => {
    try {
      const response: LoginResponse = await authService.login(payload);

      if (response.success && response.token) {
        set({
          isAuthenticated: true,
          token: response.token,
        });
        // TODO
        return true;
      }

      return false;
    } catch (error) {
      console.error("Login failed", error);
      return false;
    }
  },

  forceLogin: async (payload) => {
    try {
      const response: LoginResponse = await authService.forceLogin(payload);

      if (response.success && response.token) {
        set({
          isAuthenticated: true,
          token: response.token,
        });
        // TODO
        return true;
      }

      return false;
    } catch (error) {
      console.error("Force login failed", error);
      return false;
    }
  },

  refreshToken: async () => {
    try {
      const newToken: string = await authService.refreshToken();

      if (newToken) {
        set({
          token: newToken,
          isAuthenticated: true,
        });
      } else {
        set({
          token: null,
          isAuthenticated: false,
        });
      }

      return newToken;
    } catch (error) {
      console.error("Token refresh failed", error);
      throw error;
    }
  },

  fetchUserInfo: async () => {
    try {
      const userInfo = await authService.getUserInfo();
      set({ userInfo });
      return userInfo;
    } catch (error) {
      console.error("Fetch user info failed", error);
      return null;
    }
  },

  updateUserInfo: async (userId: string) => {
    try {
      await authService.updateUserInfo(userId);
      const updatedUserInfo = await authService.getUserInfo();
      set({ userInfo: updatedUserInfo });
    } catch (error) {
      console.error("Update user info failed", error);
      throw error;
    }
  },

  signUp: async () => {
    try {
      await authService.signUp();
    } catch (error) {
      console.error("Sign up failed", error);
      throw error;
    }
  },

  changePassword: async () => {
    try {
      await authService.changePassword();
    } catch (error) {
      console.error("Change password failed", error);
      throw error;
    }
  },

  logout: async () => {
    try {
      await authService.logout();
      // TODO
    } catch (error) {
      console.error("Logout failed", error);
    } finally {
      set({
        isAuthenticated: false,
        token: null,
        userInfo: null,
      });
      // TODO
    }
  },
}));
