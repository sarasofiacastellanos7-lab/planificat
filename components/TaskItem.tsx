
import React from 'react';
import { Task, Subject, Priority } from '../types';
import { PRIORITY_STYLES } from '../constants';
import Button from './Button';

interface TaskItemProps {
  task: Task;
  subject?: Subject;
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
}

const TaskItem: React.FC<TaskItemProps> = ({ task, subject, onToggleComplete, onEdit, onDelete }) => {
  const { id, title, description, dueDate, priority, isCompleted } = task;

  const formattedDueDate = new Date(dueDate + 'T00:00:00').toLocaleDateString('es-ES', {
    year: 'numeric', month: 'long', day: 'numeric'
  });

  return (
    <div className={`p-4 rounded-lg shadow-md transition-all duration-300 ${isCompleted ? 'bg-slate-100 opacity-70' : 'bg-card hover:shadow-lg'}`}>
      <div className="flex items-start justify-between">
        <div className="flex items-start space-x-3">
           <input
            type="checkbox"
            checked={isCompleted}
            onChange={() => onToggleComplete(id)}
            className="mt-1 h-5 w-5 text-primary focus:ring-primary border-slate-300 rounded cursor-pointer"
          />
          <div>
            <h3 className={`text-lg font-semibold ${isCompleted ? 'line-through text-textLight' : 'text-textDark'}`}>{title}</h3>
            {subject && (
              <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${subject.color} text-white`}>
                {subject.name}
              </span>
            )}
          </div>
        </div>
        <span className={`text-xs font-semibold px-2 py-1 rounded-md ${PRIORITY_STYLES[priority]}`}>
          {priority}
        </span>
      </div>
      
      {description && <p className={`mt-2 text-sm ${isCompleted ? 'line-through text-textLight' : 'text-textMedium'}`}>{description}</p>}
      
      <p className={`mt-2 text-sm ${isCompleted ? 'line-through text-textLight' : 'text-textMedium'}`}>
        Entrega: {formattedDueDate}
      </p>
      
      <div className="mt-4 flex justify-end space-x-2">
        <Button size="sm" variant="ghost" onClick={() => onEdit(task)} disabled={isCompleted}>Editar</Button>
        <Button size="sm" variant="danger" onClick={() => onDelete(id)}>Eliminar</Button>
      </div>
    </div>
  );
};

export default TaskItem;
