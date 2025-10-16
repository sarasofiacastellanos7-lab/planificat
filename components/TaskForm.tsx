import React, { useState, useEffect } from 'react';
import { Task, Subject, Priority } from '../types';
import { PRIORITY_OPTIONS } from '../constants';
import Button from './Button';

interface TaskFormProps {
  onSubmit: (task: Omit<Task, 'id' | 'isCompleted' | 'createdAt'> | Task) => void;
  onCancel: () => void;
  subjects: Subject[];
  initialTask?: Task | null;
  defaultSubjectId?: string | null;
  defaultDueDate?: string | null;
}

const TaskForm: React.FC<TaskFormProps> = ({ onSubmit, onCancel, subjects, initialTask, defaultSubjectId, defaultDueDate }) => {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [subjectId, setSubjectId] = useState<string>('');
  const [dueDate, setDueDate] = useState('');
  const [priority, setPriority] = useState<Priority>(Priority.MEDIUM);

  const isSubjectPreselectedForNewTask = !initialTask && !!defaultSubjectId;

  useEffect(() => {
    if (initialTask) {
      setTitle(initialTask.title);
      setDescription(initialTask.description || '');
      setSubjectId(initialTask.subjectId);
      setDueDate(initialTask.dueDate);
      setPriority(initialTask.priority);
    } else {
      // New task logic
      const today = new Date().toISOString().split('T')[0];
      setDueDate(defaultDueDate || today);
      if (defaultSubjectId) { // Prioritize defaultSubjectId
        setSubjectId(defaultSubjectId);
      } else if (subjects.length > 0) { // Fallback to first subject
        setSubjectId(subjects[0].id);
      } else {
         setSubjectId(''); // Clear if no subjects and no default
      }
      // Reset other fields for new task
      setTitle('');
      setDescription('');
      setPriority(Priority.MEDIUM);
    }
  }, [initialTask, subjects, defaultSubjectId, defaultDueDate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !subjectId || !dueDate) {
      alert('Por favor, completa los campos obligatorios: Título, Materia y Fecha de Entrega.');
      return;
    }
    const taskData = {
      title,
      description,
      subjectId,
      dueDate,
      priority,
    };

    if (initialTask) {
      onSubmit({ ...initialTask, ...taskData });
    } else {
      onSubmit(taskData as Omit<Task, 'id' | 'isCompleted' | 'createdAt'>);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div>
        <label htmlFor="title" className="block text-sm font-medium text-textMedium">Título de la Tarea*</label>
        <input
          type="text"
          id="title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
          required
        />
      </div>
      <div>
        <label htmlFor="description" className="block text-sm font-medium text-textMedium">Descripción</label>
        <textarea
          id="description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          rows={3}
          className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
        />
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label htmlFor="subjectId" className="block text-sm font-medium text-textMedium">Materia*</label>
          <select
            id="subjectId"
            value={subjectId}
            onChange={(e) => setSubjectId(e.target.value)}
            className={`mt-1 block w-full px-3 py-2 border border-slate-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm ${isSubjectPreselectedForNewTask ? 'disabled:bg-slate-50 disabled:text-slate-500 disabled:border-slate-200 disabled:shadow-none' : ''}`}
            required
            disabled={isSubjectPreselectedForNewTask}
            aria-disabled={isSubjectPreselectedForNewTask}
          >
            {subjects.length === 0 && !isSubjectPreselectedForNewTask && <option value="" disabled>No hay materias disponibles</option>}
            {isSubjectPreselectedForNewTask && defaultSubjectId && (
                <option value={defaultSubjectId}>
                    {subjects.find(s => s.id === defaultSubjectId)?.name || 'Materia Seleccionada'}
                </option>
            )}
            {!isSubjectPreselectedForNewTask && subjects.map((subject) => (
              <option key={subject.id} value={subject.id}>{subject.name}</option>
            ))}
          </select>
            {isSubjectPreselectedForNewTask && (
                <p className="mt-1 text-xs text-textMedium">La tarea se añadirá a esta materia.</p>
            )}
        </div>
        <div>
          <label htmlFor="dueDate" className="block text-sm font-medium text-textMedium">Fecha de Entrega*</label>
          <input
            type="date"
            id="dueDate"
            value={dueDate}
            min={new Date().toISOString().split('T')[0]} // Prevent selecting past dates
            onChange={(e) => setDueDate(e.target.value)}
            className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
            required
          />
        </div>
      </div>
      <div>
        <label htmlFor="priority" className="block text-sm font-medium text-textMedium">Prioridad</label>
        <select
          id="priority"
          value={priority}
          onChange={(e) => setPriority(e.target.value as Priority)}
          className="mt-1 block w-full px-3 py-2 border border-slate-300 bg-white rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
        >
          {PRIORITY_OPTIONS.map(opt => (
            <option key={opt.value} value={opt.value}>{opt.label}</option>
          ))}
        </select>
      </div>
      <div className="flex justify-end space-x-3 pt-4">
        <Button type="button" variant="ghost" onClick={onCancel}>Cancelar</Button>
        <Button type="submit" variant="primary">{initialTask ? 'Guardar Cambios' : 'Crear Tarea'}</Button>
      </div>
    </form>
  );
};

export default TaskForm;