import { Route } from 'react-router-dom';
import { StudentFinancialGoal } from '../pages/Student/FinancialGoal/FinancialGoal';
import { StudentInvestment } from '../pages/Student/Investment/Investment';
import { StudentLoan } from '../pages/Student/Loan/Loan';
import { StudentMoneyManagement } from '../pages/Student/MoneyManagement/MoneyManagement';
import { StudentDashboard } from '../pages/Student/StudentDashboard';

export const StudentRoutes = () => (
  <>
    <Route element={<StudentDashboard />} path="/student" />
    <Route element={<StudentLoan />} path="/student/loan" />
    <Route element={<StudentInvestment />} path="/student/investment" />
    <Route element={<StudentMoneyManagement />} path="/student/money-management" />
    <Route element={<StudentFinancialGoal />} path="/student/financial-goal" />
  </>
);
