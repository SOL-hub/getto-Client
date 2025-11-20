import {
  LoginPayload,
  LoginResponse,
  UserInfo,
} from "@/props/api/service/auth.props";

export const authService = {
  login: async (payload: LoginPayload): Promise<LoginResponse> => {
    try {
      //TODO
      return {
        success: false,
        errorMessage: "Not implemented yet.",
      };
    } catch (error) {
      console.error("Login failed", error);
      return {
        success: false,
        errorMessage: "Login failed due to an unexpected error.",
      };
    }
  },

  forceLogin: async (payload: LoginPayload): Promise<LoginResponse> => {
    try {
      //TODO
      return {
        success: false,
        errorMessage: "Not implemented yet.",
      };
    } catch (error) {
      console.error("Force login failed", error);
      return {
        success: false,
        errorMessage: "Force login failed due to an unexpected error.",
      };
    }
  },

  refreshToken: async (): Promise<string> => {
    try {
      //TODO
    } catch (error) {
      console.error("Token refresh failed", error);
      throw new Error("Token refresh failed due to an unexpected error.");
    }
    return "";
  },

  signUp: async (): Promise<void> => {
    try {
      //TODO
    } catch (error) {
      console.error("Sign up failed", error);
      throw new Error("Sign up failed due to an unexpected error.");
    }
  },

  getUserInfo: async (): Promise<UserInfo> => {
    try {
      //TODO
      return {
        userId: "",
        password: "",
        rememberAccount: false,
        email: "",
        nickname: "",
        chatAlarm: 0,
        profileUrl: "",
      };
    } catch (error) {
      console.error("Get user info failed", error);
      throw new Error("Get user info failed due to an unexpected error.");
    }
  },

  updateUserInfo: async (userId: string): Promise<void> => {
    try {
    } catch (error) {
      console.error("Update user info failed", error);
      throw new Error("Update user info failed due to an unexpected error.");
    }
  },

  changePassword: async (): Promise<void> => {
    try {
      //TODO
    } catch (error) {
      console.error("Change password failed", error);
      throw new Error("Change password failed due to an unexpected error.");
    }
  },

  logout: async (): Promise<void> => {
    try {
      //TODO
    } catch (error) {
      console.error("Logout failed", error);
      throw new Error("Logout failed due to an unexpected error.");
    }
  },
};
