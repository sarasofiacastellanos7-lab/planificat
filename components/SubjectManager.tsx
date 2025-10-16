import React, { useState } from 'react';
import { Subject, Task } from '../types';
import TaskList from './TaskList';
import Button from './Button';
import Modal from './Modal';
import { PlusIconSm } from './Icons';

interface SubjectManagerProps {
  subjects: Subject[];
  tasks: Task[];
  onAddSubject: (name: string, color: string) => void;
  onToggleComplete: (taskId: string) => void;
  onEditTask: (task: Task) => void;
  onDeleteTask: (taskId: string) => void;
  onAddTaskToSubject: (subjectId: string) => void; // New prop
}

const availableColors = [
  'bg-sky-500', 'bg-emerald-500', 'bg-amber-500', 'bg-rose-500', 
  'bg-indigo-500', 'bg-pink-500', 'bg-purple-500', 'bg-teal-500'
];

const SubjectManager: React.FC<SubjectManagerProps> = ({
  subjects,
  tasks,
  onAddSubject,
  onToggleComplete,
  onEditTask,
  onDeleteTask,
  onAddTaskToSubject, // Destructure new prop
}) => {
  const [selectedSubjectId, setSelectedSubjectId] = useState<string | null>(null);
  const [isAddSubjectModalOpen, setIsAddSubjectModalOpen] = useState(false);
  const [newSubjectName, setNewSubjectName] = useState('');
  const [newSubjectColor, setNewSubjectColor] = useState(availableColors[0]);

  const handleAddSubjectSubmit = () => {
    if (newSubjectName.trim() === '') {
      alert('El nombre de la materia no puede estar vacío.');
      return;
    }
    onAddSubject(newSubjectName, newSubjectColor);
    setNewSubjectName('');
    setNewSubjectColor(availableColors[0]);
    setIsAddSubjectModalOpen(false);
  };

  const tasksForSelectedSubject = selectedSubjectId
    ? tasks.filter(task => task.subjectId === selectedSubjectId)
    : [];
  
  const selectedSubject = subjects.find(s => s.id === selectedSubjectId);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-semibold text-textDark">Materias</h2>
        <Button onClick={() => setIsAddSubjectModalOpen(true)}>Añadir Materia</Button>
      </div>

      {subjects.length === 0 ? (
         <p className="text-textMedium text-center py-8">No has añadido ninguna materia todavía. ¡Crea una para empezar!</p>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {subjects.map(subject => (
            <div
              key={subject.id}
              className={`p-4 rounded-lg shadow-md cursor-pointer transition-all hover:shadow-xl ${subject.color} relative 
                         ${selectedSubjectId === subject.id ? 'ring-4 ring-offset-2 ring-opacity-70 ring-primary' : ''}`}
              onClick={() => setSelectedSubjectId(subject.id)}
              role="button"
              tabIndex={0}
              onKeyPress={(e) => { if (e.key === 'Enter' || e.key === ' ') setSelectedSubjectId(subject.id)}}
              aria-label={`Seleccionar materia ${subject.name}`}
            >
              <h3 className="text-xl font-semibold text-white truncate pr-10">{subject.name}</h3>
              <p className="text-sm text-white opacity-80">
                {tasks.filter(t => t.subjectId === subject.id && !t.isCompleted).length} tareas pendientes
              </p>
               <button
                onClick={(e) => {
                    e.stopPropagation();
                    onAddTaskToSubject(subject.id);
                }}
                className="absolute top-3 right-3 bg-white/20 hover:bg-white/40 text-white rounded-full p-1.5 transition-colors focus:outline-none focus:ring-2 focus:ring-white"
                aria-label={`Añadir tarea a ${subject.name}`}
                title={`Añadir tarea a ${subject.name}`}
              >
                  <PlusIconSm />
              </button>
            </div>
          ))}
        </div>
      )}

      {selectedSubjectId && selectedSubject && (
        <div className="mt-8 p-6 bg-card rounded-lg shadow-lg">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-xl font-semibold text-textDark">{`Tareas de ${selectedSubject.name}`}</h3>
            <Button onClick={() => onAddTaskToSubject(selectedSubject.id)} variant="secondary" size="sm">
              + Añadir Tarea a {selectedSubject.name}
            </Button>
          </div>
          <TaskList
            tasks={tasksForSelectedSubject}
            subjects={subjects}
            onToggleComplete={onToggleComplete}
            onEdit={onEditTask}
            onDelete={onDeleteTask}
            emptyMessage={`No hay tareas para ${selectedSubject.name}.`}
          />
        </div>
      )}

      <Modal isOpen={isAddSubjectModalOpen} onClose={() => setIsAddSubjectModalOpen(false)} title="Añadir Nueva Materia">
        <div className="space-y-4">
          <div>
            <label htmlFor="subjectName" className="block text-sm font-medium text-textMedium">Nombre de la Materia</label>
            <input
              type="text"
              id="subjectName"
              value={newSubjectName}
              onChange={(e) => setNewSubjectName(e.target.value)}
              className="mt-1 block w-full px-3 py-2 border border-slate-300 rounded-md shadow-sm focus:outline-none focus:ring-primary focus:border-primary sm:text-sm"
              placeholder="Ej: Cálculo Avanzado"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-textMedium">Color de la Materia</label>
            <div className="mt-2 grid grid-cols-4 gap-2">
              {availableColors.map(color => (
                <button
                  key={color}
                  type="button"
                  className={`h-10 w-full rounded ${color} ${newSubjectColor === color ? 'ring-2 ring-offset-2 ring-primary' : ''}`}
                  onClick={() => setNewSubjectColor(color)}
                  aria-label={`Seleccionar color ${color.split('-')[1]}`}
                />
              ))}
            </div>
          </div>
          <div className="flex justify-end space-x-3 pt-4">
            <Button variant="ghost" onClick={() => setIsAddSubjectModalOpen(false)}>Cancelar</Button>
            <Button onClick={handleAddSubjectSubmit}>Añadir Materia</Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default SubjectManager;