import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { AuthContext, useAuthProvider } from '@/hooks/useAuth';
import { Layout } from '@/components/Layout/Layout';
import { ProtectedRoute } from '@/components/Auth/ProtectedRoute';

// Page Components
import { HomePage } from '@/components/Home/HomePage';
import { LoginForm } from '@/components/Auth/LoginForm';
import { RegisterForm } from '@/components/Auth/RegisterForm';
import { CourseList } from '@/components/Course/CourseList';
import { Dashboard } from '@/components/Dashboard/Dashboard';

// Create a client
const queryClient = new QueryClient();

const AppContent: React.FC = () => {
    const auth = useAuthProvider();

    return (
        <AuthContext.Provider value={auth}>
            <Router>
                <Layout>
                    <Routes>
                        {/* Public Routes */}
                        <Route path="/" element={<HomePage />} />
                        <Route path="/login" element={<LoginForm />} />
                        <Route path="/register" element={<RegisterForm />} />
                        <Route path="/courses" element={<CourseList />} />

                        {/* Protected Routes */}
                        <Route
                            path="/dashboard"
                            element={
                                <ProtectedRoute>
                                    <Dashboard />
                                </ProtectedRoute>
                            }
                        />

                        {/* 404 Page */}
                        <Route path="*" element={<NotFoundPage />} />
                    </Routes>
                </Layout>
            </Router>
        </AuthContext.Provider>
    );
};

// 404 Page Component
const NotFoundPage: React.FC = () => {
    return (
        <div className="text-center py-12">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">404</h1>
            <p className="text-gray-600 mb-8">Page not found</p>
            <a href="/" className="btn-primary">
                Go Home
            </a>
        </div>
    );
};

const App: React.FC = () => {
    return (
        <QueryClientProvider client={queryClient}>
            <AppContent />
        </QueryClientProvider>
    );
};

export default App;