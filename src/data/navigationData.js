import { LayoutDashboard, Users, FolderKanban, KanbanSquare, FileText, BarChart3, Settings, Moon, Sun, Menu } from 'lucide-react';

export const navigationItems = [
  { name: 'Dashboard', icon: LayoutDashboard, path: '/' },
  { name: 'Clients', icon: Users, path: '/clients' },
  { name: 'Projects', icon: FolderKanban, path: '/projects' },
  { name: 'Tasks', icon: KanbanSquare, path: '/tasks' },
  { name: 'Invoices', icon: FileText, path: '/invoices' },
  { name: 'Analytics', icon: BarChart3, path: '/analytics' },
];

export const secondaryNavigationItems = [
  { name: 'Settings', icon: Settings, path: '/settings' },
];
