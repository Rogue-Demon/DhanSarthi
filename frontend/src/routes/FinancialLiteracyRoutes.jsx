import { Route } from 'react-router-dom';
import { Articles } from '../pages/FinancialLiteracy/Articles';
import { Courses } from '../pages/FinancialLiteracy/Courses';
import { FinancialLiteracy } from '../pages/FinancialLiteracy/FinancialLiteracy';
import { Videos } from '../pages/FinancialLiteracy/Videos';

export const FinancialLiteracyRoutes = () => (
  <>
    <Route element={<FinancialLiteracy />} path="/financial-literacy" />
    <Route element={<Articles />} path="/financial-literacy/articles" />
    <Route element={<Videos />} path="/financial-literacy/videos" />
    <Route element={<Courses />} path="/financial-literacy/courses" />
  </>
);
