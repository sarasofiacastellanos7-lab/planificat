import React, { useState, useEffect, useCallback } from 'react';
import { Task, Subject, Priority, View, NotificationMessage, NotificationType, User } from './types';
import { DEFAULT_SUBJECTS, APP_NAME, PLANIFICAT_CURRENT_USER_STORAGE_KEY, PLANIFICAT_USERS_STORAGE_KEY } from './constants';
import TaskList from './components/TaskList';
import TaskForm from './components/TaskForm';
import Modal from './components/Modal';
import Button from './components/Button';
import CalendarView from './components/CalendarView';
import SubjectManager from './components/SubjectManager';
import ProgressTracker from './components/ProgressTracker';
import NotificationDisplay from './components/NotificationDisplay';
import AuthPage from './components/AuthPage';
import Logo from './components/Logo';
import { HomeIcon, CalendarIcon, FolderIcon, ListBulletIcon, PlusIcon, LogoutIcon } from './components/Icons';


const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authScreen, setAuthScreen] = useState<'login' | 'register' | 'forgot'>('login');
  
  // App specific state
  const [tasks, setTasks] = useState<Task[]>([]);
  const [subjects, setSubjects] = useState<Subject[]>(DEFAULT_SUBJECTS);
  const [currentView, setCurrentView] = useState<View>('home');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [preselectedSubjectIdForNewTask, setPreselectedSubjectIdForNewTask] = useState<string | null>(null);
  const [preselectedDateForNewTask, setPreselectedDateForNewTask] = useState<string | null>(null);
  const [notifications, setNotifications] = useState<NotificationMessage[]>([]);

  // Load user from localStorage on initial mount
  useEffect(() => {
    const storedUser = localStorage.getItem(PLANIFICAT_CURRENT_USER_STORAGE_KEY);
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }
  }, []);

  // Load tasks and subjects from localStorage when a user logs in
  useEffect(() => {
    if (currentUser) {
      const savedTasks = localStorage.getItem(`planificaT_tasks_${currentUser.id}`);
      setTasks(savedTasks ? JSON.parse(savedTasks) : []);
      const savedSubjects = localStorage.getItem(`planificaT_subjects_${currentUser.id}`);
      setSubjects(savedSubjects ? JSON.parse(savedSubjects) : DEFAULT_SUBJECTS);
    } else {
      // Clear tasks and subjects if no user is logged in or on logout
      setTasks([]);
      setSubjects(DEFAULT_SUBJECTS);
    }
  }, [currentUser]);

  // Save tasks and subjects to localStorage, specific to the current user
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`planificaT_tasks_${currentUser.id}`, JSON.stringify(tasks));
    }
  }, [tasks, currentUser]);

  useEffect(() => {
    if (currentUser) {
      localStorage.setItem(`planificaT_subjects_${currentUser.id}`, JSON.stringify(subjects));
    }
  }, [subjects, currentUser]);


  const showNotification = useCallback((message: string, type: NotificationType) => {
    const newNotification: NotificationMessage = {
      id: Date.now().toString(),
      message,
      type,
    };
    setNotifications(prev => [...prev, newNotification]);
  }, []);

  const removeNotification = useCallback((id: string) => {
    setNotifications(prev => prev.filter(n => n.id !== id));
  }, []);

  // Authentication Handlers
  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem(PLANIFICAT_CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    showNotification(`¡Bienvenido de nuevo, ${user.name}!`, 'success');
  };

  const handleRegisterSuccess = (user: User) => {
    // Decide if user should be logged in automatically after registration
    // For this demo, we'll log them in.
    setCurrentUser(user);
    localStorage.setItem(PLANIFICAT_CURRENT_USER_STORAGE_KEY, JSON.stringify(user));
    showNotification(`¡Registro exitoso! Bienvenido, ${user.name}.`, 'success');
    // Optionally, switch to login screen if you don't auto-login:
    // setAuthScreen('login'); 
    // showNotification('¡Registro exitoso! Ahora puedes iniciar sesión.', 'success');
  };

  const handleLogout = () => {
    if (currentUser) {
      localStorage.setItem('planificaT_last_user_email', currentUser.email);
    }
    setCurrentUser(null);
    localStorage.removeItem(PLANIFICAT_CURRENT_USER_STORAGE_KEY);
    setCurrentView('home'); // Reset view
    showNotification('Has cerrado sesión.', 'info');
    setAuthScreen('login'); // Ensure auth page defaults to login
  };


  // Task and Subject Handlers
  const handleAddTask = (taskData: Omit<Task, 'id' | 'isCompleted' | 'createdAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: Date.now().toString(),
      isCompleted: false,
      createdAt: new Date().toISOString(),
    };
    setTasks(prevTasks => [...prevTasks, newTask].sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));
    setIsModalOpen(false);
    setPreselectedSubjectIdForNewTask(null);
    setPreselectedDateForNewTask(null);
    showNotification('Tarea añadida con éxito.', 'success');
  };

  const handleEditTask = (updatedTask: Task) => {
    setTasks(prevTasks => prevTasks.map(task => task.id === updatedTask.id ? updatedTask : task).sort((a,b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime()));
    setIsModalOpen(false);
    setEditingTask(null);
    setPreselectedSubjectIdForNewTask(null);
    setPreselectedDateForNewTask(null);
    showNotification('Tarea actualizada con éxito.', 'success');
  };

  const handleDeleteTask = (taskId: string) => {
    if (window.confirm('¿Estás seguro de que quieres eliminar esta tarea?')) {
        setTasks(prevTasks => prevTasks.filter(task => task.id !== taskId));
        showNotification('Tarea eliminada.', 'info');
    }
  };

  const handleToggleComplete = (taskId: string) => {
    let taskTitle = "";
    setTasks(prevTasks =>
      prevTasks.map(task => {
        if (task.id === taskId) {
            taskTitle = task.title;
            return { ...task, isCompleted: !task.isCompleted };
        }
        return task;
      })
    );
    const task = tasks.find(t => t.id === taskId); // Check original state for message
    if (task) {
        showNotification(task.isCompleted ? `Tarea "${taskTitle}" marcada como pendiente.` : `¡Tarea "${taskTitle}" completada!`, 'success');
    }
  };
  
  const handleAddSubject = (name: string, color: string) => {
    if (subjects.find(s => s.name.trim().toLowerCase() === name.trim().toLowerCase())) {
        showNotification(`La materia "${name}" ya existe.`, 'error');
        return;
    }
    const newSubject: Subject = {
      id: name.toLowerCase().replace(/\s+/g, '-') + '-' + Date.now().toString(),
      name: name.trim(),
      color,
    };
    setSubjects(prevSubjects => [...prevSubjects, newSubject]);
    showNotification('Materia añadida con éxito.', 'success');
  };

  const openAddModal = (options: { subjectId?: string | null, date?: string | null } = {}) => {
    const { subjectId = null, date = null } = options;
    setEditingTask(null);
    setPreselectedSubjectIdForNewTask(subjectId);
    setPreselectedDateForNewTask(date);
    setIsModalOpen(true);
  };

  const openEditModal = (task: Task) => {
    setEditingTask(task);
    setPreselectedSubjectIdForNewTask(null);
    setPreselectedDateForNewTask(null);
    setIsModalOpen(true);
  };
  
  const handleOpenTaskModalForSubject = (subjectId: string) => {
    openAddModal({ subjectId });
  };

  // Derived data for views
  const today = new Date();
  today.setHours(0,0,0,0);
  
  const upcomingTasks = tasks
    .filter(task => !task.isCompleted && new Date(task.dueDate + 'T00:00:00') >= today)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const overdueTasks = tasks
    .filter(task => !task.isCompleted && new Date(task.dueDate + 'T00:00:00') < today)
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime());


  const renderView = () => {
    switch (currentView) {
      case 'home':
        return (
          <div className="space-y-8">
            <div>
              <h2 className="text-2xl font-semibold text-textDark mb-1">¡Hola, {currentUser?.name}!</h2>
              <p className="text-textMedium mb-3">Aquí tienes tu resumen rápido.</p>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <ProgressTracker tasks={tasks} />
                 <div className="p-6 bg-card rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-textDark mb-4">Próximas Tareas</h3>
                    {upcomingTasks.length > 0 ? (
                        <TaskList
                        tasks={upcomingTasks}
                        subjects={subjects}
                        onToggleComplete={handleToggleComplete}
                        onEdit={openEditModal}
                        onDelete={handleDeleteTask}
                        emptyMessage="¡Todo al día! No hay tareas próximas."
                        />
                    ) : (
                        <p className="text-textMedium">¡Todo al día! No hay tareas próximas.</p>
                    )}
                </div>
              </div>
            </div>
            {overdueTasks.length > 0 && (
                <div className="p-6 bg-red-50 border border-red-200 rounded-lg shadow-md">
                    <h3 className="text-xl font-semibold text-red-700 mb-4">Tareas Vencidas</h3>
                    <TaskList
                    tasks={overdueTasks}
                    subjects={subjects}
                    onToggleComplete={handleToggleComplete}
                    onEdit={openEditModal}
                    onDelete={handleDeleteTask}
                    emptyMessage="No hay tareas vencidas."
                    />
                </div>
            )}
          </div>
        );
      case 'calendar':
        return <CalendarView 
                    tasks={tasks} 
                    subjects={subjects} 
                    onToggleComplete={handleToggleComplete} 
                    onEdit={openEditModal} 
                    onDelete={handleDeleteTask} 
                    onAddTask={openAddModal}
                />;
      case 'subjects':
        return <SubjectManager 
                    subjects={subjects} 
                    tasks={tasks} 
                    onAddSubject={handleAddSubject} 
                    onToggleComplete={handleToggleComplete}
                    onEditTask={openEditModal}
                    onDeleteTask={handleDeleteTask}
                    onAddTaskToSubject={handleOpenTaskModalForSubject}
                />;
      case 'allTasks':
        const sortedTasks = [...tasks].sort((a,b) => {
            if(a.isCompleted && !b.isCompleted) return 1;
            if(!a.isCompleted && b.isCompleted) return -1;
            return new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime();
        });
        return <TaskList 
                    tasks={sortedTasks}
                    subjects={subjects} 
                    onToggleComplete={handleToggleComplete} 
                    onEdit={openEditModal} 
                    onDelete={handleDeleteTask}
                    title="Todas tus Tareas"
                    emptyMessage="No tienes ninguna tarea registrada. ¡Añade una!"
                />;
      default:
        return null;
    }
  };
  
  const NavItem: React.FC<{
    viewName: View;
    label: string;
    icon: React.ReactNode;
    currentView: View;
    setCurrentView: (view: View) => void;
    isMobile?: boolean;
  }> = ({ viewName, label, icon, currentView, setCurrentView, isMobile = false }) => (
    <button
      onClick={() => setCurrentView(viewName)}
      className={`flex ${isMobile ? 'flex-col items-center justify-center flex-1 py-1' : 'items-center space-x-2 px-3 py-2'} rounded-md text-sm font-medium transition-colors
                  ${currentView === viewName
                    ? 'text-primary ' + (isMobile ? 'bg-sky-50' : 'bg-primary text-white shadow-md')
                    : 'text-textMedium hover:bg-sky-100 hover:text-primary'
                  }`}
      aria-current={currentView === viewName ? 'page' : undefined}
    >
      {icon}
      <span className={isMobile && currentView !== viewName ? 'text-xs mt-0.5' : (isMobile ? 'text-xs mt-0.5' : '')}>{label}</span>
    </button>
  );

  // If no user is logged in, show AuthPage
  if (!currentUser) {
    return (
      <>
        <AuthPage
          authScreen={authScreen}
          setAuthScreen={setAuthScreen}
          onLoginSuccess={handleLoginSuccess}
          onRegisterSuccess={handleRegisterSuccess}
          showNotification={showNotification}
        />
        {/* Global Notification container for AuthPage as well */}
        <div className="fixed top-5 right-0 sm:right-5 p-0 sm:p-4 z-[100] w-full sm:w-auto max-w-md mx-auto sm:mx-0" style={{ pointerEvents: 'none' }}>
          <div className="space-y-2">
              {notifications.map(notif => (
                  <div key={notif.id} style={{ pointerEvents: 'all' }}>
                      <NotificationDisplay 
                          notification={notif} 
                          onClose={() => removeNotification(notif.id)} 
                      />
                  </div>
              ))}
          </div>
        </div>
      </>
    );
  }

  // Main application content if user is logged in
  return (
    <>
      <div className="flex flex-col min-h-screen">
        <header className="bg-card shadow-md sticky top-0 z-40">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-16">
              <div className="flex items-center space-x-3">
                <Logo className="h-10 w-10" />
                <h1 className="text-3xl font-bold text-primary">{APP_NAME}</h1>
              </div>
              <nav className="hidden md:flex items-center space-x-1 lg:space-x-2">
                <NavItem viewName="home" label="Inicio" icon={<HomeIcon />} currentView={currentView} setCurrentView={setCurrentView} />
                <NavItem viewName="allTasks" label="Tareas" icon={<ListBulletIcon />} currentView={currentView} setCurrentView={setCurrentView} />
                <NavItem viewName="calendar" label="Calendario" icon={<CalendarIcon />} currentView={currentView} setCurrentView={setCurrentView} />
                <NavItem viewName="subjects" label="Materias" icon={<FolderIcon />} currentView={currentView} setCurrentView={setCurrentView} />
                 <Button onClick={() => openAddModal()} className="ml-2 hidden lg:flex items-center" size="sm">
                    <PlusIcon /> <span className="ml-1">Nueva Tarea</span>
                </Button>
                <Button onClick={handleLogout} variant="ghost" size="sm" className="ml-2" aria-label="Cerrar sesión">
                    <LogoutIcon /> <span className="hidden lg:inline ml-1">Salir</span>
                </Button>
              </nav>
              
               <div className="md:hidden flex items-center space-x-2"> 
                 <Button variant="ghost" onClick={() => openAddModal()} aria-label="Añadir nueva tarea">
                    <PlusIcon />
                 </Button>
                 <Button variant="ghost" onClick={handleLogout} aria-label="Cerrar sesión">
                    <LogoutIcon />
                 </Button>
              </div>
            </div>
          </div>
        </header>

        <main className="flex-grow container mx-auto px-4 sm:px-6 lg:px-8 py-8 mb-16 md:mb-0">
          {renderView()}
        </main>

        <footer className="bg-card text-center py-4 border-t border-slate-200 hidden md:block">
          <p className="text-sm text-textMedium">&copy; {new Date().getFullYear()} {APP_NAME}. Creado por IA.</p>
        </footer>

        <div className="md:hidden fixed bottom-20 right-4 z-30"> {/* Adjusted bottom for mobile nav */}
             <Button 
                onClick={() => openAddModal()} 
                variant="primary" 
                size="lg" 
                className="rounded-full shadow-lg !p-3.5 flex items-center justify-center aspect-square"
                aria-label="Añadir nueva tarea"
            >
                <PlusIcon />
            </Button>
        </div>

        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-card border-t border-slate-200 shadow-t-lg z-40 flex justify-around items-stretch h-16">
            <NavItem viewName="home" label="Inicio" icon={<HomeIcon />} currentView={currentView} setCurrentView={setCurrentView} isMobile={true} />
            <NavItem viewName="allTasks" label="Tareas" icon={<ListBulletIcon />} currentView={currentView} setCurrentView={setCurrentView} isMobile={true} />
            <NavItem viewName="calendar" label="Calendario" icon={<CalendarIcon />} currentView={currentView} setCurrentView={setCurrentView} isMobile={true}/>
            <NavItem viewName="subjects" label="Materias" icon={<FolderIcon />} currentView={currentView} setCurrentView={setCurrentView} isMobile={true}/>
        </nav>


        <Modal isOpen={isModalOpen} onClose={() => { setIsModalOpen(false); setEditingTask(null); setPreselectedSubjectIdForNewTask(null); setPreselectedDateForNewTask(null); }} title={editingTask ? 'Editar Tarea' : 'Añadir Nueva Tarea'}>
          <TaskForm
            onSubmit={editingTask ? handleEditTask : handleAddTask}
            onCancel={() => { setIsModalOpen(false); setEditingTask(null); setPreselectedSubjectIdForNewTask(null); setPreselectedDateForNewTask(null); }}
            subjects={subjects}
            initialTask={editingTask}
            defaultSubjectId={preselectedSubjectIdForNewTask}
            defaultDueDate={preselectedDateForNewTask}
          />
        </Modal>
      </div>
      
      {/* Global Notification container */}
      <div className="fixed top-5 right-0 sm:right-5 p-0 sm:p-4 z-[100] w-full sm:w-auto max-w-md mx-auto sm:mx-0" style={{ pointerEvents: 'none' }}>
        <div className="space-y-2">
            {notifications.map(notif => (
                <div key={notif.id} style={{ pointerEvents: 'all' }}>
                    <NotificationDisplay 
                        notification={notif} 
                        onClose={() => removeNotification(notif.id)} 
                    />
                </div>
            ))}
        </div>
      </div>
    </>
  );
};

export default App;