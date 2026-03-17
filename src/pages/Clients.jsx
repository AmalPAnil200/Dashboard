import { Plus, Mail, Phone, Building } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import Table from '../components/Table';
import { clientsData } from '../data/mockData';

const Clients = () => {
  const columns = [
    {
      header: 'Name',
      accessor: (row) => (
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-blue-100 dark:bg-blue-900 flex items-center justify-center">
            <span className="text-sm font-medium text-blue-600 dark:text-blue-400">
              {row.name.split(' ').map(n => n[0]).join('')}
            </span>
          </div>
          <span className="font-medium">{row.name}</span>
        </div>
      ),
    },
    {
      header: 'Company',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Building size={16} className="text-gray-400" />
          {row.company}
        </div>
      ),
    },
    {
      header: 'Email',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Mail size={16} className="text-gray-400" />
          {row.email}
        </div>
      ),
    },
    {
      header: 'Phone',
      accessor: (row) => (
        <div className="flex items-center gap-2">
          <Phone size={16} className="text-gray-400" />
          {row.phone}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Clients</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your client relationships</p>
        </div>
        <Button variant="primary">
          <Plus size={20} className="mr-2" />
          Add Client
        </Button>
      </div>

      <Card>
        <Table columns={columns} data={clientsData} />
      </Card>
    </div>
  );
};

export default Clients;
