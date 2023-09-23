import { User } from "@entities/User";

export interface LoginData {
  email: string;
  password: string;
}

export interface LoginResponse {
  token: string;
  results: User;
}
