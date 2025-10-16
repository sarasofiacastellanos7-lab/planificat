
import React from 'react';
import { Task, Subject } from '../types';
import TaskItem from './TaskItem';

interface TaskListProps {
  tasks: Task[];
  subjects: Subject[];
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  title?: string;
  emptyMessage?: string;
}

const TaskList: React.FC<TaskListProps> = ({ tasks, subjects, onToggleComplete, onEdit, onDelete, title, emptyMessage = "No hay tareas aquí. ¡Buen trabajo o añade algunas!" }) => {
  const getSubjectById = (subjectId: string) => subjects.find(s => s.id === subjectId);

  return (
    <div className="space-y-6">
      {title && <h2 className="text-2xl font-semibold text-textDark mb-4">{title}</h2>}
      {tasks.length === 0 ? (
        <p className="text-textMedium text-center py-8">{emptyMessage}</p>
      ) : (
        <div className="space-y-4">
          {tasks.map(task => (
            <TaskItem
              key={task.id}
              task={task}
              subject={getSubjectById(task.subjectId)}
              onToggleComplete={onToggleComplete}
              onEdit={onEdit}
              onDelete={onDelete}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export default TaskList;
