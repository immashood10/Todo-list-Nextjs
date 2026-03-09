import api from "./api";

export interface LoginResponse {
  success?: boolean;
  accessToken?: string;
  refreshToken?: string;
  user?: any;
}

export const login = async (email: string, password: string): Promise<LoginResponse> => {
  // login endpoint is mounted at /api/v1/login
  const res = await api.post("/login", { email, password });
  // the backend wraps the payload under `data`, so return that directly
  return res.data.data;
};

// full registration payload matches backend expectations
export interface RegisterPayload {
  name: string;
  email: string;
  password: string;
  phoneNumber: string;
  consent: boolean;
}

export const register = async (data: RegisterPayload): Promise<LoginResponse> => {
  const res = await api.post("/register", data);
  return res.data.data; // same unwrap for consistency
};
