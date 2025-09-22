export interface User {
    id: string;
    email: string;
    name?: string;
    role: 'admin' | 'instructor' | 'student';
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
}

export interface Course {
    id: string;
    title: string;
    description: string;
    difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    _count?: {
        enrollments: number;
    };
}

export interface Enrollment {
    id: string;
    studentEmail: string;
    courseId: string;
    enrolledAt: string;
    isActive: boolean;
    createdAt: string;
    updatedAt: string;
    course: Course;
}

export interface AuthResponse {
    user: User;
    token: string;
}

export interface ApiResponse<T = any> {
    success: boolean;
    message: string;
    data?: T;
    error?: string;
    errors?: Record<string, string>;
}

export interface PaginationResult<T> {
    data: T[];
    nextCursor?: string;
    hasMore: boolean;
    total?: number;
}

export interface LoginRequest {
    email: string;
    password: string;
}

export interface RegisterRequest {
    email: string;
    password: string;
    name?: string;
    role?: 'student' | 'instructor' | 'admin';
}

export interface CreateCourseRequest {
    title: string;
    description: string;
    difficulty?: 'Beginner' | 'Intermediate' | 'Advanced';
}

export interface CreateEnrollmentRequest {
    studentEmail: string;
    courseId: string;
}