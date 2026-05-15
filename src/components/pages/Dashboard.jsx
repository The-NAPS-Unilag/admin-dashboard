import { useEffect, useState } from 'react';
import { AppSidebar } from "@/components/app-sidebar";
import { SiteHeader } from "@/components/site-header";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { Outlet, useLocation } from "react-router-dom";
import { getAnalyticsSummary } from '../../apiCalls/admin';
import { Users, BookOpen, Calendar, Heart } from 'lucide-react';

const StatCard = ({ title, value, sub, icon: Icon, color }) => (
  <div className="bg-white rounded-xl border border-gray-200 p-6 flex items-start gap-4">
    <div className={`p-3 rounded-lg ${color}`}>
      <Icon className="h-5 w-5 text-white" />
    </div>
    <div>
      <div className="text-2xl font-bold text-gray-900">{value ?? '—'}</div>
      <div className="text-sm font-medium text-gray-600">{title}</div>
      {sub && <div className="text-xs text-gray-400 mt-1">{sub}</div>}
    </div>
  </div>
);

const DashboardHome = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getAnalyticsSummary()
      .then((res) => setStats(res.data.stats))
      .catch(() => setError('Could not load statistics.'));
  }, []);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold text-gray-900 mb-6">Dashboard</h1>
      {error && <p className="text-red-500 text-sm mb-4">{error}</p>}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Users"
          value={stats?.users?.total}
          sub={`+${stats?.users?.new_last_30_days ?? 0} this month`}
          icon={Users}
          color="bg-blue-600"
        />
        <StatCard
          title="Pending Resources"
          value={stats?.resources?.pending}
          sub={`${stats?.resources?.total ?? 0} total`}
          icon={BookOpen}
          color="bg-amber-500"
        />
        <StatCard
          title="Upcoming Events"
          value={stats?.events?.upcoming}
          sub={`${stats?.events?.total ?? 0} total`}
          icon={Calendar}
          color="bg-green-600"
        />
        <StatCard
          title="Active Mentorships"
          value={stats?.mentorships?.active_pairings}
          icon={Heart}
          color="bg-purple-600"
        />
      </div>
    </div>
  );
};

const Dashboard = () => {
  const location = useLocation();
  const isMainDashboard = location.pathname === '/admin' || location.pathname === '/admin/';

  return (
    <div className="[--header-height:calc(theme(spacing.14))]">
      <SidebarProvider className="flex flex-col">
        <SiteHeader />
        <div className="flex flex-1">
          <AppSidebar />
          <SidebarInset>
            {isMainDashboard ? <DashboardHome /> : <Outlet />}
          </SidebarInset>
        </div>
      </SidebarProvider>
    </div>
  );
};

export default Dashboard;
