import { TrendingUp, TrendingDown, DollarSign, Folder, CheckSquare, FileText } from 'lucide-react';
import Card from '../components/Card';
import { dashboardData } from '../data/mockData';
import RevenueChart from '../features/RevenueChart';

const StatCard = ({ title, value, icon: Icon, change, color }) => {
  const isPositive = change >= 0;
  
  return (
    <Card className="hover:shadow-lg transition-all duration-300">
      <div className="flex items-start justify-between">
        <div className="flex-1">
          <p className="text-sm font-medium text-gray-600 dark:text-gray-400">{title}</p>
          <h3 className="text-3xl font-bold text-gray-900 dark:text-white mt-2">{value}</h3>
          <div className={`flex items-center gap-1 mt-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
            {isPositive ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
            <span className="text-sm font-medium">{Math.abs(change)}%</span>
            <span className="text-gray-500 dark:text-gray-400 text-xs">vs last month</span>
          </div>
        </div>
        <div className={`p-4 rounded-xl ${color}`}>
          <Icon size={28} className="text-white" />
        </div>
      </div>
    </Card>
  );
};

const Dashboard = () => {
  const statCards = [
    {
      title: 'Total Revenue',
      value: `$${dashboardData.revenue.toLocaleString()}`,
      icon: DollarSign,
      change: dashboardData.revenueChange,
      color: 'bg-blue-600',
    },
    {
      title: 'Active Projects',
      value: dashboardData.projects,
      icon: Folder,
      change: dashboardData.projectsChange,
      color: 'bg-purple-600',
    },
    {
      title: 'Total Tasks',
      value: dashboardData.tasks,
      icon: CheckSquare,
      change: dashboardData.tasksChange,
      color: 'bg-orange-600',
    },
    {
      title: 'Invoices',
      value: dashboardData.invoices,
      icon: FileText,
      change: dashboardData.invoicesChange,
      color: 'bg-green-600',
    },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Overview of your business metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((card) => (
          <StatCard key={card.title} {...card} />
        ))}
      </div>

      {/* Chart Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Revenue Overview</h3>
          <RevenueChart />
        </Card>

        <Card>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-4">Recent Activity</h3>
          <div className="space-y-4">
            {[
              { action: 'New project started', time: '2 hours ago', type: 'project' },
              { action: 'Invoice #123 paid', time: '4 hours ago', type: 'invoice' },
              { action: 'Task completed', time: '6 hours ago', type: 'task' },
              { action: 'Client meeting', time: '1 day ago', type: 'meeting' },
              { action: 'New invoice created', time: '2 days ago', type: 'invoice' },
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-gray-700 rounded-lg">
                <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
                <div className="flex-1">
                  <p className="text-sm font-medium text-gray-900 dark:text-white">{activity.action}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
