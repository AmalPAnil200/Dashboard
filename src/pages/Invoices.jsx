import { DollarSign, Calendar, CheckCircle, XCircle } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Table from '../components/Table';
import { invoicesData } from '../data/mockData';

const StatusBadge = ({ status }) => {
  const styles = {
    paid: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
    unpaid: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
  };

  const icons = {
    paid: CheckCircle,
    unpaid: XCircle,
  };

  const Icon = icons[status];

  return (
    <div className={`flex items-center gap-2 px-3 py-1.5 rounded-full text-sm font-medium ${styles[status]}`}>
      <Icon size={16} />
      <span>{status.charAt(0).toUpperCase() + status.slice(1)}</span>
    </div>
  );
};

const Invoices = () => {
  const totalRevenue = invoicesData
    .filter((inv) => inv.status === 'paid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const pendingAmount = invoicesData
    .filter((inv) => inv.status === 'unpaid')
    .reduce((sum, inv) => sum + inv.amount, 0);

  const columns = [
    {
      header: 'Invoice ID',
      accessor: (row) => (
        <span className="font-medium text-blue-600 dark:text-blue-400">#{String(row.id).padStart(4, '0')}</span>
      ),
    },
    {
      header: 'Client',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-purple-100 dark:bg-purple-900 flex items-center justify-center">
            <span className="text-sm font-medium text-purple-600 dark:text-purple-400">
              {row.client.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <span className="font-medium">{row.client}</span>
        </div>
      ),
    },
    {
      header: 'Amount',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <DollarSign size={16} className="text-gray-400" />
          <span className="font-semibold">${row.amount.toLocaleString()}</span>
        </div>
      ),
    },
    {
      header: 'Status',
      accessor: (row) => <StatusBadge status={row.status} />,
    },
    {
      header: 'Due Date',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Calendar size={16} className="text-gray-400" />
          <span>{new Date(row.dueDate).toLocaleDateString()}</span>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Invoices</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Track and manage your invoices</p>
        </div>
        <Button variant="primary">
          Create Invoice
        </Button>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-gradient-to-br from-green-500 to-green-600 border-none">
          <div className="text-white">
            <p className="text-sm opacity-90">Total Paid</p>
            <h3 className="text-3xl font-bold mt-2">${totalRevenue.toLocaleString()}</h3>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-red-500 to-red-600 border-none">
          <div className="text-white">
            <p className="text-sm opacity-90">Pending Amount</p>
            <h3 className="text-3xl font-bold mt-2">${pendingAmount.toLocaleString()}</h3>
          </div>
        </Card>
        
        <Card className="bg-gradient-to-br from-blue-500 to-blue-600 border-none">
          <div className="text-white">
            <p className="text-sm opacity-90">Total Invoices</p>
            <h3 className="text-3xl font-bold mt-2">{invoicesData.length}</h3>
          </div>
        </Card>
      </div>

      {/* Invoices Table */}
      <Card>
        <Table columns={columns} data={invoicesData} />
      </Card>
    </div>
  );
};

export default Invoices;
