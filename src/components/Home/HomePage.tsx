import React from 'react';
import { Link } from 'react-router-dom';
import { BookOpen, Users, Award, ArrowRight } from 'lucide-react';
import { useAuth } from '@/hooks/useAuth';

export const HomePage: React.FC = () => {
    const { isAuthenticated } = useAuth();

    return (
        <div>
            {/* Hero Section */}
            <div className="relative overflow-hidden bg-white">
                <div className="mx-auto max-w-7xl">
                    <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:pb-28 xl:pb-32">
                        <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                            <div className="sm:text-center lg:text-left">
                                <h1 className="text-4xl tracking-tight font-extrabold text-gray-900 sm:text-5xl md:text-6xl">
                                    <span className="block xl:inline">Learn new skills with</span>{' '}
                                    <span className="block text-blue-600 xl:inline">CourseHub</span>
                                </h1>
                                <p className="mt-3 text-base text-gray-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0">
                                    Discover thousands of courses from expert instructors. Build your skills,
                                    advance your career, and achieve your learning goals.
                                </p>
                                <div className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start">
                                    <div className="rounded-md shadow">
                                        {isAuthenticated ? (
                                            <Link to="/courses" className="btn-primary flex items-center space-x-2">
                                                <span>Browse Courses</span>
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        ) : (
                                            <Link to="/register" className="btn-primary flex items-center space-x-2">
                                                <span>Get Started</span>
                                                <ArrowRight className="h-4 w-4" />
                                            </Link>
                                        )}
                                    </div>
                                    <div className="mt-3 sm:mt-0 sm:ml-3">
                                        <Link to="/courses" className="btn-outline">
                                            View Courses
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        </main>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="py-12 bg-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="lg:text-center">
                        <h2 className="text-base text-blue-600 font-semibold tracking-wide uppercase">
                            Features
                        </h2>
                        <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
                            Everything you need to learn and grow
                        </p>
                    </div>

                    <div className="mt-10">
                        <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <BookOpen className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Quality Courses
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Learn from expert instructors with high-quality, structured courses
                                    covering various difficulty levels.
                                </p>
                            </div>

                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <Users className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Active Community
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Join thousands of learners and instructors in our vibrant learning
                                    community.
                                </p>
                            </div>

                            <div className="relative">
                                <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-blue-500 text-white">
                                    <Award className="h-6 w-6" />
                                </div>
                                <p className="ml-16 text-lg leading-6 font-medium text-gray-900">
                                    Track Progress
                                </p>
                                <p className="mt-2 ml-16 text-base text-gray-500">
                                    Monitor your learning journey with detailed enrollment tracking
                                    and progress reports.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="bg-blue-50">
                <div className="max-w-2xl mx-auto text-center py-16 px-4 sm:py-20 sm:px-6 lg:px-8">
                    <h2 className="text-3xl font-extrabold text-gray-900 sm:text-4xl">
                        <span className="block">Ready to start learning?</span>
                        <span className="block">Join thousands of students today.</span>
                    </h2>
                    <p className="mt-4 text-lg leading-6 text-gray-500">
                        Create your account and start exploring courses that match your interests and goals.
                    </p>
                    <div className="mt-8 flex justify-center space-x-4">
                        {!isAuthenticated && (
                            <>
                                <Link to="/register" className="btn-primary">
                                    Sign up for free
                                </Link>
                                <Link to="/login" className="btn-outline">
                                    Sign in
                                </Link>
                            </>
                        )}
                        {isAuthenticated && (
                            <Link to="/dashboard" className="btn-primary">
                                Go to Dashboard
                            </Link>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};