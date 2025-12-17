// src/api/course.ts

import axiosInstance from "../axios/axios";

// --- Interfaces based on FastAPI Course schemas ---

export interface ProfessorSimple {
  id: number;
  first_name: string;
  last_name: string;
}

export interface EnrollmentRead {
  id_type: number;
  id_course: number;
  nbr_hour: number;
  courses?: CourseSimple[];
  types?: TypeSimple[];
}

export interface CourseSimple {
  id: number;
  name: string;
}

export interface TypeSimple {
  id: number;
  name: string;
}

export interface CourseCreate {
  name: string;
  user_id: number;
  professor_ids?: number[];
  td_hours: number;
  tp_hours: number;
  cour_hours: number; // <-- UPDATED to cour_hours
}

export interface CourseUpdate {
  name?: string;
  professor_ids?: number[];
  td_hours?: number;
  tp_hours?: number;
  cour_hours?: number; // <-- UPDATED to cour_hours
}

export interface CourseRead {
  id: number;
  name: string;
  user_id: number;
  professors: ProfessorSimple[];
  enrollments: EnrollmentRead[];
}

// --- API Methods ---
const COURSES_BASE_URL = "/courses";

export const createCourse = async (
  courseData: CourseCreate
): Promise<CourseRead> => {
  const response = await axiosInstance.post<CourseRead>(
    COURSES_BASE_URL,
    courseData
  );
  return response.data;
};

export const getCourse = async (courseId: number): Promise<CourseRead> => {
  const response = await axiosInstance.get<CourseRead>(
    `${COURSES_BASE_URL}/${courseId}`
  );
  return response.data;
};

export const getCourses = async (): Promise<CourseRead[]> => {
  const response = await axiosInstance.get<CourseRead[]>(COURSES_BASE_URL);
  return response.data;
};

export const updateCourse = async (
  courseId: number,
  courseData: CourseUpdate
): Promise<CourseRead> => {
  const response = await axiosInstance.put<CourseRead>(
    `${COURSES_BASE_URL}/${courseId}`,
    courseData
  );
  return response.data;
};

export const deleteCourse = async (courseId: number): Promise<void> => {
  await axiosInstance.delete(`${COURSES_BASE_URL}/${courseId}`);
};
