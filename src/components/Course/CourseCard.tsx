import React from 'react';
import { Book, Clock, Users } from 'lucide-react';
import { Course } from '@/types';
import { useAuth } from '@/hooks/useAuth';

interface CourseCardProps {
    course: Course;
    onEnroll?: (courseId: string) => void;
    onEdit?: (course: Course) => void;
    onDelete?: (courseId: string) => void;
    isEnrolled?: boolean;
    enrollmentCount?: number;
}

export const CourseCard: React.FC<CourseCardProps> = ({
    course,
    onEnroll,
    onDelete,
    isEnrolled = false,
    enrollmentCount = 0
}) => {
    const { user, isAuthenticated, isStudent } = useAuth();

    const getDifficultyColor = (difficulty: string) => {
        switch (difficulty) {
            case 'Beginner':
                return 'badge-success';
            case 'Intermediate':
                return 'badge-warning';
            case 'Advanced':
                return 'badge-error';
            default:
                return 'badge-success';
        }
    };

    const handleEnroll = () => {
        if (onEnroll && user) {
            onEnroll(course.id);
        }
    };

    return (
        <div className="card hover:shadow-md transition-shadow">
            <div className="flex justify-between items-start mb-4">
                <div className="flex items-center space-x-2">
                    <Book className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-semibold text-gray-900">{course.title}</h3>
                </div>
                <span className={`badge ${getDifficultyColor(course.difficulty)}`}>
                    {course.difficulty}
                </span>
            </div>

            <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                {course.description}
            </p>

            <div className="flex items-center justify-between text-sm text-gray-500 mb-4">
                <div className="flex items-center space-x-4">
                    <div className="flex items-center space-x-1">
                        <Users className="h-4 w-4" />
                        <span>{course._count?.enrollments || enrollmentCount} enrolled</span>
                    </div>
                    <div className="flex items-center space-x-1">
                        <Clock className="h-4 w-4" />
                        <span>{new Date(course.createdAt).toLocaleDateString()}</span>
                    </div>
                </div>
            </div>

            <div className="flex justify-between items-center">
                <div className="flex space-x-2">
                    {isAuthenticated && isStudent && !isEnrolled && (
                        <button
                            onClick={handleEnroll}
                            className="btn-primary text-sm"
                        >
                            Enroll Now
                        </button>
                    )}

                    {isEnrolled && (
                        <span className="badge badge-success">Enrolled</span>
                    )}

                    {!isAuthenticated && (
                        <span className="text-sm text-gray-500">Login to enroll</span>
                    )}
                </div>

                {(user?.role === 'instructor' || user?.role === 'admin') && (
                    <div className="flex space-x-2 items-center">
                        {course.isActive ? (
                            <button
                                onClick={() => onDelete && onDelete(course.id)}
                                className="bg-yellow-500 hover:bg-yellow-600 text-white px-3 py-1 rounded-md text-sm shadow"
                            >
                                Delete
                            </button>
                        ) : (
                            <button
                                onClick={() => onDelete && onDelete(course.id)}
                                className="bg-red-600 hover:bg-red-700 text-white px-3 py-1 rounded-md text-sm shadow"
                            >
                                Hard Delete
                            </button>
                        )}
                    </div>
                )}


            </div>
        </div>
    );
};