import React, { useState, useEffect } from 'react';
import { BookOpen, Users, Award, TrendingUp } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';
import { enrollmentApi } from '@/services/api';
import { Enrollment } from '@/types';
import { LoadingSpinner } from '@/components/Common/LoadingSpinner';
import { ErrorMessage } from '@/components/Common/ErrorMessage';

export const Dashboard: React.FC = () => {
    const { user, isAdmin, isStudent } = useAuth();
    const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
    const [stats, setStats] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        if (user) {
            if (isStudent) {
                fetchStudentEnrollments();
            } else if (isAdmin) {
                fetchAdminStats();
            }
        }
    }, [user, isStudent, isAdmin]);

    const fetchStudentEnrollments = async () => {
        try {
            setLoading(true);
            const data = await enrollmentApi.getStudentEnrollments(user!.email);
            setEnrollments(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch enrollments');
        } finally {
            setLoading(false);
        }
    };

    const fetchAdminStats = async () => {
        try {
            setLoading(true);
            const data = await enrollmentApi.getEnrollmentStats();
            setStats(data);
        } catch (err: any) {
            setError(err.response?.data?.message || 'Failed to fetch statistics');
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <LoadingSpinner size="large" />
            </div>
        );
    }

    if (error) {
        return <ErrorMessage message={error} onRetry={() => window.location.reload()} />;
    }

    return (
        <div>
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900">
                    Welcome back, {user?.name || user?.email}!
                </h1>
                <p className="mt-2 text-gray-600">
                    {isAdmin && 'Manage your platform from here.'}
                    {isStudent && 'Track your learning progress and enrolled courses.'}
                    {!isAdmin && !isStudent && 'Manage your courses and students.'}
                </p>
            </div>

            {/* Admin Dashboard */}
            {isAdmin && stats && (
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                        <div className="card">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-blue-100">
                                    <Users className="h-6 w-6 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Total Enrollments</p>
                                    <p className="text-2xl font-semibold text-gray-900">{stats.totalEnrollments}</p>
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-green-100">
                                    <TrendingUp className="h-6 w-6 text-green-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Active Enrollments</p>
                                    <p className="text-2xl font-semibold text-gray-900">{stats.activeEnrollments}</p>
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-yellow-100">
                                    <Award className="h-6 w-6 text-yellow-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Beginner Courses</p>
                                    <p className="text-2xl font-semibold text-gray-900">
                                        {stats.enrollmentsByDifficulty?.Beginner || 0}
                                    </p>
                                </div>
                            </div>
                        </div>

                        <div className="card">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-red-100">
                                    <BookOpen className="h-6 w-6 text-red-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Advanced Courses</p>
                                    <p className="text-2xl font-semibold text-gray-900">
                                        {stats.enrollmentsByDifficulty?.Advanced || 0}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-semibold mb-4">Enrollment Distribution</h3>
                        <div className="space-y-3">
                            {Object.entries(stats.enrollmentsByDifficulty || {}).map(([difficulty, count]) => (
                                <div key={difficulty} className="flex items-center justify-between">
                                    <span className="text-sm font-medium">{difficulty}</span>
                                    <span className="text-sm text-gray-600">{count as number} enrollments</span>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            )}

            {/* Student Dashboard */}
            {isStudent && (
                <div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <div className="card">
                            <div className="flex items-center">
                                <div className="p-3 rounded-full bg-blue-100">
                                    <BookOpen className="h-6 w-6 text-blue-600" />
                                </div>
                                <div className="ml-4">
                                    <p className="text-sm font-medium text-gray-600">Enrolled Courses</p>
                                    <p className="text-2xl font-semibold text-gray-900">{enrollments.length}</p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="card">
                        <h3 className="text-lg font-semibold mb-4">Your Enrolled Courses</h3>
                        {enrollments.length === 0 ? (
                            <p className="text-gray-500">You haven't enrolled in any courses yet.</p>
                        ) : (
                            <div className="space-y-4">
                                {enrollments.map((enrollment) => (
                                    <div
                                        key={enrollment.id}
                                        className="flex items-center justify-between p-4 border rounded-lg"
                                    >
                                        <div>
                                            <h4 className="font-medium text-gray-900">{enrollment.course.title}</h4>
                                            <p className="text-sm text-gray-600">{enrollment.course.description}</p>
                                            <div className="flex items-center space-x-2 mt-2">
                                                <span className={`badge ${enrollment.course.difficulty === 'Beginner' ? 'badge-success' :
                                                        enrollment.course.difficulty === 'Intermediate' ? 'badge-warning' :
                                                            'badge-error'
                                                    }`}>
                                                    {enrollment.course.difficulty}
                                                </span>
                                                <span className="text-xs text-gray-500">
                                                    Enrolled on {new Date(enrollment.enrolledAt).toLocaleDateString()}
                                                </span>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};