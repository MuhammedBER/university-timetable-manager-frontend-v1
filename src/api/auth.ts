import axiosInstance from "@/axios/axios";

const BASE = '/api/auth';

export interface LoginData {
  email: string;  
  password: string;
}

export interface RegisterData {
  last_name: string;
  first_name: string;
  password: string;
  email: string;
}

export interface User {
  id: number
  first_name: string;
  last_name: string;
  email: string;
}

export interface AuthResponse {
  token: string;
}

export const login = async (data: LoginData): Promise<AuthResponse> => {
  const resp = await axiosInstance.post<AuthResponse>(`${BASE}/login`, data);
  return resp.data;
};

export const getUser = async (): Promise<User> => {
  const resp = await axiosInstance.get<User>(`/api/user`);
  return resp.data;
};

export const registerUser = async (data: RegisterData): Promise<AuthResponse> => {
  const resp = await axiosInstance.post<AuthResponse>(`${BASE}/register`, data);
  return resp.data;
};