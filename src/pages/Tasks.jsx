import { useState } from 'react';
import { Plus, Trash2, Calendar, User } from 'lucide-react';
import Card from '../components/Card';
import Button from '../components/Button';
import { tasksData } from '../data/mockData';

const PriorityBadge = ({ priority }) => {
  const styles = {
    high: 'bg-red-100 text-red-700 dark:bg-red-900/30 dark:text-red-400',
    medium: 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900/30 dark:text-yellow-400',
    low: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  };

  return (
    <span className={`px-2 py-1 rounded text-xs font-medium ${styles[priority]}`}>
      {priority}
    </span>
  );
};

const TaskCard = ({ task, onDelete }) => {
  return (
    <div className="bg-white dark:bg-gray-800 p-4 rounded-lg shadow-sm border border-gray-200 dark:border-gray-700 hover:shadow-md transition-all duration-200">
      <div className="flex items-start justify-between mb-2">
        <h4 className="font-semibold text-gray-900 dark:text-white">{task.title}</h4>
        <button
          onClick={() => onDelete(task.id)}
          className="p-1 text-gray-400 hover:text-red-600 transition-colors"
        >
          <Trash2 size={16} />
        </button>
      </div>
      
      <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{task.description}</p>
      
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <PriorityBadge priority={task.priority} />
          <div className="flex items-center gap-1 text-xs text-gray-500 dark:text-gray-400">
            <User size={12} />
            <span>{task.assignee}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

const TaskColumn = ({ title, tasks, status, onDelete, count }) => {
  const columnColors = {
    todo: 'border-t-blue-500',
    inprogress: 'border-t-yellow-500',
    done: 'border-t-green-500',
  };

  return (
    <div className={`bg-gray-50 dark:bg-gray-900 p-4 rounded-xl border-t-4 ${columnColors[status]}`}>
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-white">{title}</h3>
        <span className="px-2 py-1 bg-gray-200 dark:bg-gray-700 rounded text-xs font-medium">
          {count}
        </span>
      </div>
      <div className="space-y-3">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onDelete={onDelete} />
        ))}
      </div>
    </div>
  );
};

const Tasks = () => {
  const [tasks, setTasks] = useState(tasksData);

  const handleDeleteTask = (taskId) => {
    setTasks(tasks.filter((task) => task.id !== taskId));
  };

  const todoTasks = tasks.filter((t) => t.status === 'todo');
  const inProgressTasks = tasks.filter((t) => t.status === 'inprogress');
  const doneTasks = tasks.filter((t) => t.status === 'done');

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Tasks</h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your tasks with Kanban board</p>
        </div>
        <Button variant="primary">
          <Plus size={20} className="mr-2" />
          Add Task
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <TaskColumn
          title="To Do"
          tasks={todoTasks}
          status="todo"
          onDelete={handleDeleteTask}
          count={todoTasks.length}
        />
        <TaskColumn
          title="In Progress"
          tasks={inProgressTasks}
          status="inprogress"
          onDelete={handleDeleteTask}
          count={inProgressTasks.length}
        />
        <TaskColumn
          title="Done"
          tasks={doneTasks}
          status="done"
          onDelete={handleDeleteTask}
          count={doneTasks.length}
        />
      </div>
    </div>
  );
};

export default Tasks;
