import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { HashRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Vehicles } from './pages/Vehicles';
import { ECURepair } from './pages/ECURepair';
import { Bookings } from './pages/Bookings';
import { Customers } from './pages/Customers';
import { Inventory } from './pages/Inventory';
import { Reports } from './pages/Reports';
import { Settings } from './pages/Settings';
import { User, UserRole } from './types';
import client from './api/client';

// Authentication Context
interface AuthContextType {
  user: User | null;
  login: (email: string, role: UserRole, password?: string) => Promise<void>;
  logout: () => void;
  isLoading: boolean;
  error: string | null;
}

export const AuthContext = React.createContext<AuthContextType>({
  user: null,
  login: async () => { },
  logout: () => { },
  isLoading: false,
  error: null,
});

const ProtectedRoute = ({ children }: { children: React.ReactElement }) => {
  const { user, isLoading } = React.useContext(AuthContext);
  const location = useLocation();

  if (isLoading) {
    return <div>Loading...</div>; // Or a spinner
  }

  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }

  return children;
};

const RoleGuard = ({ children, allowedRoles }: { children: React.ReactElement, allowedRoles: UserRole[] }) => {
  const { user } = React.useContext(AuthContext);

  if (user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Check for existing session
  useEffect(() => {
    const storedUser = localStorage.getItem('ecu_app_user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setIsLoading(false);
  }, []);

  const login = async (email: string, role: UserRole, password?: string) => {
    setIsLoading(true);
    setError(null);
    try {
      // In a real app, we would send the password. For now, we simulate or use a default if not provided by the UI yet.
      // If the backend expects a password, we need to provide it.
      // Assuming the Login page is updated to send password, or we use a default for testing.
      const res = await client.post('/users/login', {
        email,
        password: password
      });

      const userData = res.data;
      // Map backend response to frontend User type if needed
      // Backend returns: { _id, name, email, role, token }
      const mappedUser: User = {
        id: userData._id,
        name: userData.name,
        email: userData.email,
        role: userData.role as UserRole,
        avatarUrl: userData.avatarUrl,
        token: userData.token // Add token to User type or store separately
      };

      setUser(mappedUser);
      localStorage.setItem('ecu_app_user', JSON.stringify(mappedUser));
    } catch (err: any) {
      console.error("Login failed", err);
      setError(err.response?.data?.message || 'Login failed');
      throw err;
    } finally {
      setIsLoading(false);
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('ecu_app_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, isLoading, error }}>
      <Toaster position="top-right" />
      <HashRouter>
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={
            <ProtectedRoute>
              <Layout />
            </ProtectedRoute>
          }>
            <Route index element={<Navigate to="/dashboard" replace />} />

            <Route path="dashboard" element={
              <Dashboard />
            } />

            <Route path="vehicles" element={
              <Vehicles />
            } />

            <Route path="ecu-repair" element={
              <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN]}>
                <ECURepair />
              </RoleGuard>
            } />

            <Route path="bookings" element={
              <Bookings />
            } />

            <Route path="customers" element={
              <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.MANAGER]}>
                <Customers />
              </RoleGuard>
            } />

            <Route path="inventory" element={
              <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.MANAGER, UserRole.TECHNICIAN]}>
                <Inventory />
              </RoleGuard>
            } />

            <Route path="reports" element={
              <RoleGuard allowedRoles={[UserRole.ADMIN, UserRole.MANAGER]}>
                <Reports />
              </RoleGuard>
            } />

            <Route path="settings" element={
              <Settings />
            } />
          </Route>
        </Routes>
      </HashRouter>
    </AuthContext.Provider>
  );
}