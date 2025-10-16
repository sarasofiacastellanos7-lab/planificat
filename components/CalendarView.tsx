import React, { useState } from 'react';
import { Task, Subject } from '../types';
import { DAY_NAMES_SHORT, MONTH_NAMES } from '../constants';
import TaskItem from './TaskItem'; // Re-use TaskItem for consistency
import Modal from './Modal';
import Button from './Button';

interface CalendarViewProps {
  tasks: Task[];
  subjects: Subject[];
  onToggleComplete: (taskId: string) => void;
  onEdit: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onAddTask: (options: { date: string }) => void;
}

const CalendarView: React.FC<CalendarViewProps> = ({ tasks, subjects, onToggleComplete, onEdit, onDelete, onAddTask }) => {
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const getSubjectById = (subjectId: string) => subjects.find(s => s.id === subjectId);

  const tasksForSelectedDate = selectedDate
    ? tasks.filter(task => {
        const taskDueDate = new Date(task.dueDate + 'T00:00:00');
        return taskDueDate.getFullYear() === selectedDate.getFullYear() &&
               taskDueDate.getMonth() === selectedDate.getMonth() &&
               taskDueDate.getDate() === selectedDate.getDate();
      })
    : [];

  const handleDayClick = (day: Date) => {
    setSelectedDate(day);
    setIsModalOpen(true);
  };

  const renderHeader = () => {
    return (
      <div className="flex justify-between items-center py-4 px-2">
        <Button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1))} size="sm" variant="ghost">
          &lt; Anterior
        </Button>
        <h2 className="text-xl font-semibold text-textDark">
          {MONTH_NAMES[currentDate.getMonth()]} {currentDate.getFullYear()}
        </h2>
        <Button onClick={() => setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1))} size="sm" variant="ghost">
          Siguiente &gt;
        </Button>
      </div>
    );
  };

  const renderDays = () => {
    return (
      <div className="grid grid-cols-7 gap-px border-t border-l border-slate-200 bg-slate-200">
        {DAY_NAMES_SHORT.map(day => (
          <div key={day} className="text-center font-medium text-textMedium py-2 bg-slate-100">{day}</div>
        ))}
      </div>
    );
  };

  const renderCells = () => {
    const monthStart = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const monthEnd = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const startDate = new Date(monthStart);
    startDate.setDate(startDate.getDate() - monthStart.getDay()); // Start from Sunday of the first week

    const cells = [];
    let day = new Date(startDate);

    for (let i = 0; i < 42; i++) { // Max 6 weeks * 7 days
      const tasksOnThisDay = tasks.filter(task => {
        const taskDueDate = new Date(task.dueDate + 'T00:00:00');
        return taskDueDate.toDateString() === day.toDateString();
      });

      const isToday = new Date().toDateString() === day.toDateString();
      const isCurrentMonth = day.getMonth() === currentDate.getMonth();

      cells.push(
        <div
          key={day.toISOString()}
          className={`p-2 h-24 sm:h-28 md:h-32 flex flex-col items-start border-r border-b border-slate-200 cursor-pointer transition-colors
            ${isCurrentMonth ? 'bg-card hover:bg-sky-50' : 'bg-slate-50 text-slate-400 hover:bg-slate-100'}
            ${isToday ? 'border-2 border-primary' : ''}
          `}
          onClick={() => isCurrentMonth && handleDayClick(new Date(day))}
        >
          <span className={`font-medium ${isCurrentMonth ? 'text-textDark' : 'text-textLight'}`}>{day.getDate()}</span>
          {isCurrentMonth && tasksOnThisDay.length > 0 && (
            <div className="mt-1 space-y-1 overflow-y-auto max-h-16 w-full">
              {tasksOnThisDay.slice(0, 2).map(task => ( // Show max 2 tasks preview
                <div key={task.id} className={`w-full text-xs p-1 rounded ${getSubjectById(task.subjectId)?.color || 'bg-gray-400'} text-white truncate`}>
                  {task.title}
                </div>
              ))}
              {tasksOnThisDay.length > 2 && <div className="text-xs text-primary">...y {tasksOnThisDay.length -2} más</div> }
            </div>
          )}
        </div>
      );
      day.setDate(day.getDate() + 1);
    }
    return <div className="grid grid-cols-7 gap-px border-l border-slate-200 bg-slate-200">{cells}</div>;
  };


  return (
    <div className="bg-card shadow-lg rounded-lg p-4 md:p-6">
      {renderHeader()}
      {renderDays()}
      {renderCells()}
      
      <Modal 
        isOpen={isModalOpen && selectedDate !== null} 
        onClose={() => setIsModalOpen(false)}
        title={`Tareas para ${selectedDate?.toLocaleDateString('es-ES', {weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'})}`}
      >
        <div className="flex justify-end mb-4">
            <Button
                variant="secondary"
                size="sm"
                onClick={() => {
                    if (selectedDate) {
                        const dateString = selectedDate.toISOString().split('T')[0];
                        onAddTask({ date: dateString });
                        setIsModalOpen(false); // Close day-view modal
                    }
                }}
            >
                + Añadir Tarea este día
            </Button>
        </div>
        {tasksForSelectedDate.length > 0 ? (
          <div className="space-y-3 max-h-[60vh] overflow-y-auto pr-2">
            {tasksForSelectedDate.map(task => (
              <TaskItem
                key={task.id}
                task={task}
                subject={getSubjectById(task.subjectId)}
                onToggleComplete={onToggleComplete}
                onEdit={(editedTask) => { setIsModalOpen(false); onEdit(editedTask); }}
                onDelete={(taskId) => { 
                    onDelete(taskId);
                    // Optimistically update tasks for modal view if needed or simply close
                    // For simplicity, we just filter it out from the current view.
                    // A more robust solution would re-fetch or update state globally.
                    setSelectedDate(prevDate => prevDate ? new Date(prevDate) : null); // Trigger re-filter
                }}
              />
            ))}
          </div>
        ) : (
          <p className="text-textMedium">No hay tareas programadas para este día.</p>
        )}
      </Modal>
    </div>
  );
};

export default CalendarView;