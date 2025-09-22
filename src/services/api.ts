import axios from 'axios';
import { 
  AuthResponse, 
  LoginRequest, 
  RegisterRequest, 
  Course, 
  CreateCourseRequest,
  Enrollment,
  CreateEnrollmentRequest,
  PaginationResult,
  ApiResponse 
} from '@/types';

const BASE_URL = '/api/';

// Create axios instance
const api = axios.create({
  baseURL: BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Handle response errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

export const authApi = {
  login: async (data: LoginRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/login', data);
    return response.data.data!;
  },

  register: async (data: RegisterRequest): Promise<AuthResponse> => {
    const response = await api.post<ApiResponse<AuthResponse>>('/auth/register', data);
    return response.data.data!;
  },

  getProfile: async () => {
    const response = await api.get<ApiResponse<AuthResponse['user']>>('/auth/profile');
    return response.data.data!;
  },
};

export const courseApi = {
  getCourses: async (params?: {
    difficulty?: string;
    search?: string;
    limit?: number;
    cursor?: string;
  }): Promise<Course[] | PaginationResult<Course>> => {
    const response = await api.get<ApiResponse<Course[] | PaginationResult<Course>>>(
      '/courses',
      { params }
    );
    return response.data.data!;
  },

  getCourseById: async (id: string): Promise<Course> => {
    const response = await api.get<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data!;
  },

  searchCourses: async (query: string): Promise<Course[]> => {
    const response = await api.get<ApiResponse<Course[]>>(`/courses/search?q=${query}`);
    return response.data.data!;
  },

  createCourse: async (data: CreateCourseRequest): Promise<Course> => {
    const response = await api.post<ApiResponse<Course>>('/courses', data);
    return response.data.data!;
  },

  deleteCourse: async (id: string): Promise<Course> => {
    const response = await api.delete<ApiResponse<Course>>(`/courses/${id}`);
    return response.data.data!;
  },
};

export const enrollmentApi = {
  createEnrollment: async (data: CreateEnrollmentRequest): Promise<Enrollment> => {
    const response = await api.post<ApiResponse<Enrollment>>('/enrollments', data);
    return response.data.data!;
  },

  getStudentEnrollments: async (email: string): Promise<Enrollment[]> => {
    const response = await api.get<ApiResponse<Enrollment[]>>(`/enrollments/student/${email}`);
    return response.data.data!;
  },

  getEnrollmentById: async (id: string): Promise<Enrollment> => {
    const response = await api.get<ApiResponse<Enrollment>>(`/enrollments/${id}`);
    return response.data.data!;
  },

  unenrollStudent: async (data: CreateEnrollmentRequest): Promise<Enrollment> => {
    const response = await api.delete<ApiResponse<Enrollment>>('/enrollments', { data });
    return response.data.data!;
  },

  getEnrollmentStats: async () => {
    const response = await api.get<ApiResponse<any>>('/enrollments/stats/overview');
    return response.data.data!;
  },
};

export default api;