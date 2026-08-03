import { Outlet } from 'react-router-dom';
import { ChatBot } from '../components/chatbot/ChatBot/ChatBot';
import { Footer } from '../components/navigation/Footer/Footer';
import { Navbar } from '../components/navigation/Navbar/Navbar';
import { Sidebar } from '../components/navigation/Sidebar/Sidebar';

export const DashboardLayout = () => (
  <div className="flex h-screen flex-col overflow-hidden">
    <Navbar dashboard />
    <div className="flex min-h-0 flex-1 flex-col md:flex-row">
      <Sidebar />
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto p-4 md:p-6">
        <Outlet />
        <Footer />
      </main>
    </div>
    <ChatBot />
  </div>
);
