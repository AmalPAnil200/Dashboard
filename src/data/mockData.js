export const dashboardData = {
  revenue: 45231.89,
  projects: 12,
  tasks: 48,
  invoices: 8,
  revenueChange: 12.5,
  projectsChange: 4.3,
  tasksChange: -2.1,
  invoicesChange: 8.7
};

export const clientsData = [
  { id: 1, name: 'John Doe', company: 'Tech Corp', email: 'john@techcorp.com', phone: '+1 234 567 890' },
  { id: 2, name: 'Sarah Smith', company: 'Design Studio', email: 'sarah@designstudio.com', phone: '+1 234 567 891' },
  { id: 3, name: 'Mike Johnson', company: 'StartupXYZ', email: 'mike@startupxyz.com', phone: '+1 234 567 892' },
  { id: 4, name: 'Emily Brown', company: 'Marketing Pro', email: 'emily@marketingpro.com', phone: '+1 234 567 893' },
  { id: 5, name: 'David Wilson', company: 'Dev Solutions', email: 'david@devsolutions.com', phone: '+1 234 567 894' },
];

export const projectsData = [
  { id: 1, name: 'Website Redesign', client: 'Tech Corp', status: 'active', progress: 75, dueDate: '2026-04-01' },
  { id: 2, name: 'Mobile App Development', client: 'StartupXYZ', status: 'active', progress: 45, dueDate: '2026-05-15' },
  { id: 3, name: 'Brand Identity', client: 'Design Studio', status: 'completed', progress: 100, dueDate: '2026-03-10' },
  { id: 4, name: 'E-commerce Platform', client: 'Marketing Pro', status: 'active', progress: 30, dueDate: '2026-06-20' },
  { id: 5, name: 'Dashboard Analytics', client: 'Dev Solutions', status: 'completed', progress: 100, dueDate: '2026-02-28' },
];

export const tasksData = [
  { id: 1, title: 'Design homepage mockup', description: 'Create modern homepage design', status: 'todo', priority: 'high', assignee: 'Sarah' },
  { id: 2, title: 'Setup database schema', description: 'Design and implement DB structure', status: 'inprogress', priority: 'high', assignee: 'Mike' },
  { id: 3, title: 'Write API documentation', description: 'Document all REST endpoints', status: 'todo', priority: 'medium', assignee: 'John' },
  { id: 4, title: 'Implement authentication', description: 'Add JWT-based auth system', status: 'inprogress', priority: 'high', assignee: 'David' },
  { id: 5, title: 'Create unit tests', description: 'Write tests for core functions', status: 'done', priority: 'medium', assignee: 'Emily' },
  { id: 6, title: 'Optimize images', description: 'Compress and optimize all assets', status: 'done', priority: 'low', assignee: 'Sarah' },
  { id: 7, title: 'Setup CI/CD pipeline', description: 'Configure automated deployment', status: 'todo', priority: 'high', assignee: 'Mike' },
  { id: 8, title: 'Review pull requests', description: 'Code review for recent PRs', status: 'inprogress', priority: 'medium', assignee: 'John' },
];

export const invoicesData = [
  { id: 1, client: 'Tech Corp', amount: 5000, status: 'paid', date: '2026-03-01', dueDate: '2026-03-15' },
  { id: 2, client: 'StartupXYZ', amount: 3500, status: 'unpaid', date: '2026-03-05', dueDate: '2026-03-20' },
  { id: 3, client: 'Design Studio', amount: 2800, status: 'paid', date: '2026-02-20', dueDate: '2026-03-05' },
  { id: 4, client: 'Marketing Pro', amount: 4200, status: 'unpaid', date: '2026-03-10', dueDate: '2026-03-25' },
  { id: 5, client: 'Dev Solutions', amount: 6000, status: 'paid', date: '2026-02-15', dueDate: '2026-03-01' },
  { id: 6, client: 'Tech Corp', amount: 1500, status: 'unpaid', date: '2026-03-12', dueDate: '2026-03-27' },
];

export const revenueChartData = [
  { month: 'Jan', revenue: 32000 },
  { month: 'Feb', revenue: 38000 },
  { month: 'Mar', revenue: 45231 },
  { month: 'Apr', revenue: 42000 },
  { month: 'May', revenue: 48000 },
  { month: 'Jun', revenue: 52000 },
];
