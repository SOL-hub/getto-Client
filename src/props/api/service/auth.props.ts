export interface LoginPayload {
  userId: string;
  password: string;
  rememberAccount: boolean;
}

export interface LoginResponse {
  success: boolean;
  token?: string;
  errorMessage?: string;
}

export interface UserInfo extends LoginPayload {
  email: string;
  nickname: string;
  chatAlarm: number;
  profileUrl: string;
}
