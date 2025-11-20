interface User {
  id: number;
  name: string;
  email: string;
  phoneNumber: string;
  profileImageUrl: string;
  isActive: boolean;
}

type UserStatus = "ACTIVE" | "INACTIVE" | "BANNED";

type ApiResponse<T> = {
  data: T | null;
  sucess: boolean;
  message?: string;
  status: number;
};

export type { User, UserStatus };

export type UserDetailsResponse = ApiResponse<User>;
