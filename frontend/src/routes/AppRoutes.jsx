import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/auth/ProtectedRoute/ProtectedRoute';
import { RoleRoute } from '../components/auth/RoleRoute/RoleRoute';
import { DashboardRedirect } from '../components/auth/DashboardRedirect/DashboardRedirect';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { ForgotPassword } from '../pages/Auth/ForgotPassword';
import { Login } from '../pages/Auth/Login';
import { Register } from '../pages/Auth/Register';
import { Landing } from '../pages/Landing/Landing';
import { NotFound } from '../pages/NotFound/NotFound';
import { Profile } from '../pages/Profile/Profile';
import { Settings } from '../pages/Settings/Settings';
import { StudentRoutes } from './StudentRoutes';
import { WorkingRoutes } from './WorkingRoutes';
import { BusinessRoutes } from './BusinessRoutes';
import { FinancialLiteracyRoutes } from './FinancialLiteracyRoutes';
import { LegalSupportRoutes } from './LegalSupportRoutes';

export const AppRoutes = () => (
  <Routes>
    <Route element={<Landing />} index />

    <Route element={<AuthLayout />}>
      <Route element={<Login />} path="/login" />
      <Route element={<Register />} path="/register" />
      <Route element={<ForgotPassword />} path="/forgot-password" />
    </Route>

    <Route element={<ProtectedRoute />}>
      <Route element={<DashboardLayout />}>
        <Route element={<DashboardRedirect />} index />
        <Route element={<DashboardRedirect />} path="/dashboard" />
        <Route element={<RoleRoute allowedRoles={['student']} />}>
          {StudentRoutes()}
        </Route>
        <Route element={<RoleRoute allowedRoles={['working-professional']} />}>
          {WorkingRoutes()}
        </Route>
        <Route element={<RoleRoute allowedRoles={['business']} />}>
          {BusinessRoutes()}
        </Route>
        {FinancialLiteracyRoutes()}
        {LegalSupportRoutes()}
        <Route element={<Profile />} path="/profile" />
        <Route element={<Settings />} path="/settings" />
      </Route>
    </Route>

    <Route element={<NotFound />} path="*" />
  </Routes>
);
