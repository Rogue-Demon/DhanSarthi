import { Route } from 'react-router-dom';
import { RoleDashboard } from '../components/dashboard/RoleDashboard';
import { Profile } from '../pages/Profile/Profile';
import {
  AiAdvisor, BudgetPlanner, FinancePage, InvestmentsPage,
  Learning, Notifications, Reports, SettingsPage,
} from '../pages/WorkingProfessional/WorkingProfessionalModule';

export const WorkingRoutes = () => (
  <>
    <Route element={<RoleDashboard role="working-professional" />} path="/working-professional" />
    <Route element={<Profile />} path="/working-professional/profile" />
    <Route element={<FinancePage type="income" />} path="/working-professional/finances/income" />
    <Route element={<FinancePage type="expenses" />} path="/working-professional/finances/expenses" />
    <Route element={<FinancePage type="assets" />} path="/working-professional/finances/assets" />
    <Route element={<FinancePage type="liabilities" />} path="/working-professional/finances/liabilities" />
    <Route element={<InvestmentsPage type="sip" />} path="/working-professional/investments/sip" />
    <Route element={<InvestmentsPage type="mutualFunds" />} path="/working-professional/investments/mutual-funds" />
    <Route element={<InvestmentsPage type="fixedDeposits" />} path="/working-professional/investments/fixed-deposits" />
    <Route element={<InvestmentsPage type="insurance" />} path="/working-professional/investments/insurance" />
    <Route element={<BudgetPlanner />} path="/working-professional/budget" />
    <Route element={<Reports />} path="/working-professional/reports" />
    <Route element={<AiAdvisor />} path="/working-professional/ai-advisor" />
    <Route element={<Learning />} path="/working-professional/learning" />
    <Route element={<Notifications />} path="/working-professional/notifications" />
    <Route element={<SettingsPage />} path="/working-professional/settings" />
  </>
);
