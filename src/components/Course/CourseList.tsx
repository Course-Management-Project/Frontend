import React, { useState, useEffect } from 'react';
import { Search, Plus, Filter } from 'lucide-react';
import { Course } from '@/types';
import { courseApi, enrollmentApi } from '@/services/api';
import { useAuth } from '@/hooks/useAuth';
import { CourseCard } from './CourseCard';
import { CreateCourseModal } from './CreateCourseModal';
import { LoadingSpinner } from '@/components/Common/LoadingSpinner';
import { ErrorMessage } from '@/components/Common/ErrorMessage';
import toast from 'react-hot-toast';

export const CourseList: React.FC = () => {
    const [courses, setCourses] = useState<Course[]>([]);
    const [filteredCourses, setFilteredCourses] = useState<Course[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);
    const [searchQuery, setSearchQuery] = useState('');
    const [difficultyFilter, setDifficultyFilter] = useState<string>('all');
    const [showCreateModal, setShowCreateModal] = useState(false);
    const [userEnrollments, setUserEnrollments] = useState<string[]>([]);

    const { user, isAuthenticated, isInstructor, isAdmin } = useAuth();

    useEffect(() => {
        fetchCourses();
        if (isAuthenticated && user) {
            fetchUserEnrollments();
        }
    }, [isAuthenticated, user]);

    useEffect(() => {
        filterCourses();
    }, [courses, searchQuery, difficultyFilter]);

    const fetchCourses = async () => {
        try {
            setLoading(true);
            const data = await courseApi.getCourses();
            const courseList = Array.isArray(data) ? data : data.data;
            setCourses(courseList);
            setError(null);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch courses');
        } finally {
            setLoading(false);
        }
    };

    const fetchUserEnrollments = async () => {
        try {
            if (user) {
                const enrollments = await enrollmentApi.getStudentEnrollments(user.email);
                setUserEnrollments(enrollments.map(e => e.courseId));
            }
        } catch (err) {
            // Enrollments are optional, don't show error
        }
    };

    const filterCourses = () => {
        let filtered = courses;

        if (searchQuery) {
            filtered = filtered.filter(course =>
                course.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                course.description.toLowerCase().includes(searchQuery.toLowerCase())
            );
        }

        if (difficultyFilter !== 'all') {
            filtered = filtered.filter(course => course.difficulty === difficultyFilter);
        }

        setFilteredCourses(filtered);
    };

    const handleEnroll = async (courseId: string) => {
        if (!user) {
            toast.error('Please login to enroll');
            return;
        }

        try {
            await enrollmentApi.createEnrollment({
                studentEmail: user.email,
                courseId
            });
            setUserEnrollments([...userEnrollments, courseId]);
            toast.success('Successfully enrolled in course!');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to enroll');
        }
    };

    const handleDeleteCourse = async (courseId: string) => {
        if (!window.confirm('Are you sure you want to delete this course?')) {
            return;
        }

        try {
            await courseApi.deleteCourse(courseId);
            setCourses(courses.filter(course => course.id !== courseId));
            toast.success('Course deleted successfully');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to delete course');
        }
    };

    const handleCourseCreated = (newCourse: Course) => {
        setCourses([newCourse, ...courses]);
        setShowCreateModal(false);
        toast.success('Course created successfully!');
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="large" />
            </div>
        );
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={fetchCourses} />;
    }

    return (
        <div>
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-gray-900">Courses</h1>
                    <p className="mt-2 text-gray-600">
                        Discover and enroll in courses to enhance your skills
                    </p>
                </div>

                {(isInstructor || isAdmin) && (
                    <button
                        onClick={() => setShowCreateModal(true)}
                        className="btn-primary flex items-center space-x-2 mt-4 sm:mt-0"
                    >
                        <Plus className="h-4 w-4" />
                        <span>Create Course</span>
                    </button>
                )}
            </div>

            {/* Search and Filters */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <div className="flex-1 relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <input
                        type="text"
                        placeholder="Search courses..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        className="input pl-10"
                    />
                </div>

                <div className="relative">
                    <Filter className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <select
                        value={difficultyFilter}
                        onChange={(e) => setDifficultyFilter(e.target.value)}
                        className="input pl-10 pr-8"
                    >
                        <option value="all">All Levels</option>
                        <option value="Beginner">Beginner</option>
                        <option value="Intermediate">Intermediate</option>
                        <option value="Advanced">Advanced</option>
                    </select>
                </div>
            </div>

            {/* Course Grid */}
            {filteredCourses.length === 0 ? (
                <div className="text-center py-12">
                    <p className="text-gray-500">No courses found matching your criteria.</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredCourses.map((course) => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            onEnroll={handleEnroll}
                            onDelete={handleDeleteCourse}
                            isEnrolled={userEnrollments.includes(course.id)}
                        />
                    ))}
                </div>
            )}

            {/* Create Course Modal */}
            {showCreateModal && (
                <CreateCourseModal
                    isOpen={showCreateModal}
                    onClose={() => setShowCreateModal(false)}
                    onCourseCreated={handleCourseCreated}
                />
            )}
        </div>
    );
};
