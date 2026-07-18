import { Route } from 'react-router-dom';
import { LegalBusiness } from '../pages/LegalFinancialSupport/Business/Business';
import { LegalSupport } from '../pages/LegalFinancialSupport/LegalSupport';
import { LegalLoan } from '../pages/LegalFinancialSupport/Loan/Loan';

export const LegalSupportRoutes = () => (
  <>
    <Route element={<LegalSupport />} path="/legal-support" />
    <Route element={<LegalBusiness />} path="/legal-support/business" />
    <Route element={<LegalLoan />} path="/legal-support/loan" />
  </>
);
