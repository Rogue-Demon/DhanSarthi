import { Route, Routes } from 'react-router-dom';
import { ProtectedRoute } from '../components/auth/ProtectedRoute/ProtectedRoute';
import { AuthLayout } from '../layouts/AuthLayout';
import { DashboardLayout } from '../layouts/DashboardLayout';
import { ForgotPassword } from '../pages/Auth/ForgotPassword';
import { Login } from '../pages/Auth/Login';
import { Register } from '../pages/Auth/Register';
import { Dashboard } from '../pages/Dashboard/Dashboard';
import { Landing } from '../pages/Landing/Landing';
import { NotFound } from '../pages/NotFound/NotFound';
import { Profile } from '../pages/Profile/Profile';
import { Settings } from '../pages/Settings/Settings';
import { BusinessRoutes } from './BusinessRoutes';
import { FamilyRoutes } from './FamilyRoutes';
import { FinancialLiteracyRoutes } from './FinancialLiteracyRoutes';
import { LegalSupportRoutes } from './LegalSupportRoutes';
import { StudentRoutes } from './StudentRoutes';
import { WorkingRoutes } from './WorkingRoutes';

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
        <Route element={<Dashboard />} path="/dashboard" />
        {StudentRoutes()}
        {WorkingRoutes()}
        {BusinessRoutes()}
        {FamilyRoutes()}
        {FinancialLiteracyRoutes()}
        {LegalSupportRoutes()}
        <Route element={<Profile />} path="/profile" />
        <Route element={<Settings />} path="/settings" />
      </Route>
    </Route>

    <Route element={<NotFound />} path="*" />
  </Routes>
);
