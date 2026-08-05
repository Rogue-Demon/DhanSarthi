import { Outlet } from 'react-router-dom';
import { Footer } from '../components/navigation/Footer/Footer';
import { Navbar } from '../components/navigation/Navbar/Navbar';
import { RoleSidebar } from '../components/navigation/RoleSidebar/RoleSidebar';

export const DashboardLayout = () => (
  <div className="flex min-h-screen flex-col bg-slate-50">
    <Navbar dashboard />

    <div className="flex flex-1 flex-col md:flex-row">
      <RoleSidebar />
      <main className="min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
        <Outlet />
      </main>
    </div>

    <Footer />

  </div>
);
