import { useState } from 'react';
import Sidebar from '../../components/Layout/Sidebar/Sidebar';
import Header from '../../components/Layout/Header/Header';
import LayoutDashboard from '../../components/Layout/Dashboard/Dashboard';

function DashboardPage() {
  // États du layout principal
  const [sideBarCollapsed, setSidebarCollapsed] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  return (
    <div className='min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50 dark:from-slate-900 dark:via-slate-800 dark:to-slate-900 transition-all duration-500'>
      <div className='flex h-screen overflow-hidden'>
        {/* Sidebar de navigation */}
        <Sidebar
          collapsed={sideBarCollapsed}
          onToggle={() => setSidebarCollapsed((value) => !value)}
          currentPage={currentPage}
          onPageChange={setCurrentPage}
        />

        <div className='flex-1 flex flex-col overflow-hidden'>
          {/* Topbar avec recherche et actions */}
          <Header
            sidebarCollapsed={sideBarCollapsed}
            onToggleSidebar={() => setSidebarCollapsed((value) => !value)}
          />

          {/* Contenu principal */}
          <main className='flex-1 overflow-y-auto bg-transparent'>
            <div className='p-6 space-y-6'>
              {currentPage === 'dashboard' && <LayoutDashboard />}
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}

export default DashboardPage;
