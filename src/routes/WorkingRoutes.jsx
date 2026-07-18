import { Route } from 'react-router-dom';
import { FutureGoal } from '../pages/WorkingProfessional/FutureGoal/FutureGoal';
import { WorkingInsurance } from '../pages/WorkingProfessional/Insurance/Insurance';
import { InvestmentSaving } from '../pages/WorkingProfessional/InvestmentSaving/InvestmentSaving';
import { WorkingLoan } from '../pages/WorkingProfessional/Loan/Loan';
import { SalaryManagement } from '../pages/WorkingProfessional/SalaryManagement/SalaryManagement';
import { TaxSaving } from '../pages/WorkingProfessional/TaxSaving/TaxSaving';
import { WorkingDashboard } from '../pages/WorkingProfessional/WorkingDashboard';

export const WorkingRoutes = () => (
  <>
    <Route element={<WorkingDashboard />} path="/working-professional" />
    <Route element={<WorkingLoan />} path="/working-professional/loan" />
    <Route element={<TaxSaving />} path="/working-professional/tax-saving" />
    <Route element={<InvestmentSaving />} path="/working-professional/investment-saving" />
    <Route element={<SalaryManagement />} path="/working-professional/salary-management" />
    <Route element={<WorkingInsurance />} path="/working-professional/insurance" />
    <Route element={<FutureGoal />} path="/working-professional/future-goal" />
  </>
);
