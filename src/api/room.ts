// src/api/room.ts

import axiosInstance from '../axios/axios';

// --- Interfaces based on FastAPI Room schemas ---
export interface RoomCreate {
  name: string;
  capacity: number;
  // Add other fields if present in your FastAPI RoomCreate schema
}

export interface RoomUpdate {
  name?: string;
  capacity?: number;
  // Add other fields if present in your FastAPI RoomUpdate schema
}

export interface RoomRead {
  id: number;
  name: string;
  capacity: number;
  // Add other fields if present in your FastAPI RoomRead schema
}

// --- API Methods ---
const ROOMS_BASE_URL = '/rooms';

export const createRoom = async (roomData: RoomCreate): Promise<RoomRead> => {
  const response = await axiosInstance.post<RoomRead>(ROOMS_BASE_URL, roomData);
  return response.data;
};

export const getRoom = async (roomId: number): Promise<RoomRead> => {
  const response = await axiosInstance.get<RoomRead>(`${ROOMS_BASE_URL}/${roomId}`);
  return response.data;
};

export const getRooms = async (): Promise<RoomRead[]> => {
  const response = await axiosInstance.get<RoomRead[]>(ROOMS_BASE_URL);
  return response.data;
};

export const updateRoom = async (roomId: number, roomData: RoomUpdate): Promise<RoomRead> => {
  const response = await axiosInstance.patch<RoomRead>(`${ROOMS_BASE_URL}/${roomId}`, roomData);
  return response.data;
};

export const deleteRoom = async (roomId: number): Promise<{ message: string }> => {
  const response = await axiosInstance.delete<{ message: string }>(`${ROOMS_BASE_URL}/${roomId}`);
  return response.data;
};
