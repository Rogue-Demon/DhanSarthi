import { Route } from 'react-router-dom';
import { BusinessDashboard } from '../pages/Business/BusinessDashboard';
import { CashFlow } from '../pages/Business/CashFlow/CashFlow';
import { CropInvestment } from '../pages/Business/Farming/CropInvestment/CropInvestment';
import { Farming } from '../pages/Business/Farming/Farming';
import { GovernmentSchemes } from '../pages/Business/Farming/GovernmentSchemes/GovernmentSchemes';
import { FarmingLoan } from '../pages/Business/Farming/Loan/Loan';
import { SeasonalIncome } from '../pages/Business/Farming/SeasonalIncome/SeasonalIncome';
import { GSTManagement } from '../pages/Business/GSTManagement/GSTManagement';
import { ProfitAnalysis } from '../pages/Business/ProfitAnalysis/ProfitAnalysis';
import { TaxManagement } from '../pages/Business/TaxManagement/TaxManagement';

export const BusinessRoutes = () => (
  <>
    <Route element={<BusinessDashboard />} path="/business" />
    <Route element={<CashFlow />} path="/business/cash-flow" />
    <Route element={<TaxManagement />} path="/business/tax-management" />
    <Route element={<GSTManagement />} path="/business/gst-management" />
    <Route element={<ProfitAnalysis />} path="/business/profit-analysis" />
    <Route element={<Farming />} path="/business/farming" />
    <Route element={<FarmingLoan />} path="/business/farming/loan" />
    <Route element={<SeasonalIncome />} path="/business/farming/seasonal-income" />
    <Route element={<CropInvestment />} path="/business/farming/crop-investment" />
    <Route element={<GovernmentSchemes />} path="/business/farming/government-schemes" />
  </>
);
