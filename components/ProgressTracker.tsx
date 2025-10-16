
import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';
import { Task, ProgressData } from '../types';

interface ProgressTrackerProps {
  tasks: Task[];
}

const ProgressTracker: React.FC<ProgressTrackerProps> = ({ tasks }) => {
  const completedTasks = tasks.filter(task => task.isCompleted).length;
  const pendingTasks = tasks.length - completedTasks;

  if (tasks.length === 0) {
    return (
      <div className="p-6 bg-card rounded-lg shadow-md text-center">
        <h3 className="text-xl font-semibold text-textDark mb-2">Progreso de Tareas</h3>
        <p className="text-textMedium">Aún no hay tareas para mostrar el progreso.</p>
      </div>
    );
  }
  
  const data: ProgressData[] = [
    { name: 'Completadas', value: completedTasks },
    { name: 'Pendientes', value: pendingTasks },
  ];

  const COLORS = ['#34d399', '#f87171']; // Emerald for completed, Red for pending

  return (
    <div className="p-6 bg-card rounded-lg shadow-md">
      <h3 className="text-xl font-semibold text-textDark mb-4 text-center">Tu Progreso</h3>
      <div style={{ width: '100%', height: 250 }}>
        <ResponsiveContainer>
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              labelLine={false}
              outerRadius={80}
              fill="#8884d8"
              dataKey="value"
              label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
              ))}
            </Pie>
            <Tooltip formatter={(value: number) => [`${value} tareas`, undefined]} />
            <Legend />
          </PieChart>
        </ResponsiveContainer>
      </div>
      <p className="text-center text-textMedium mt-4">
        Has completado {completedTasks} de {tasks.length} tareas.
      </p>
    </div>
  );
};

export default ProgressTracker;
