import { Route } from 'react-router-dom';
import { FamilyDashboard } from '../pages/Family/FamilyDashboard';
import { HouseholdBudget } from '../pages/Family/HouseholdBudget/HouseholdBudget';
import { HouseLoan } from '../pages/Family/HouseLoan/HouseLoan';
import { InsuranceManagement } from '../pages/Family/InsuranceManagement/InsuranceManagement';
import { MedicalExpenses } from '../pages/Family/SeniorCitizen/MedicalExpenses/MedicalExpenses';
import { PensionPlanner } from '../pages/Family/SeniorCitizen/PensionPlanner/PensionPlanner';
import { SeniorCitizen } from '../pages/Family/SeniorCitizen/SeniorCitizen';

export const FamilyRoutes = () => (
  <>
    <Route element={<FamilyDashboard />} path="/family" />
    <Route element={<HouseholdBudget />} path="/family/household-budget" />
    <Route element={<HouseLoan />} path="/family/house-loan" />
    <Route element={<InsuranceManagement />} path="/family/insurance-management" />
    <Route element={<SeniorCitizen />} path="/family/senior-citizen" />
    <Route element={<PensionPlanner />} path="/family/senior-citizen/pension-planner" />
    <Route element={<MedicalExpenses />} path="/family/senior-citizen/medical-expenses" />
  </>
);
