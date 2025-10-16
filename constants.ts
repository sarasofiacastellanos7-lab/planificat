import { Subject, Priority } from './types';

export const APP_NAME = "PlanificaT";

export const DEFAULT_SUBJECTS: Subject[] = [
  { id: 'math', name: 'Matemáticas', color: 'bg-sky-500' },
  { id: 'science', name: 'Ciencias', color: 'bg-emerald-500' },
  { id: 'history', name: 'Historia', color: 'bg-amber-500' },
  { id: 'language', name: 'Lenguaje', color: 'bg-rose-500' },
];

export const PRIORITY_OPTIONS = [
  { value: Priority.HIGH, label: 'Alta' },
  { value: Priority.MEDIUM, label: 'Media' },
  { value: Priority.LOW, label: 'Baja' },
];

export const PRIORITY_STYLES: Record<Priority, string> = {
  [Priority.HIGH]: 'bg-red-500 text-white',
  [Priority.MEDIUM]: 'bg-yellow-400 text-slate-800',
  [Priority.LOW]: 'bg-green-500 text-white',
};

export const DAY_NAMES_SHORT = ['Dom', 'Lun', 'Mar', 'Mié', 'Jue', 'Vie', 'Sáb'];
export const MONTH_NAMES = [
  'Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio',
  'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'
];

export const PLANIFICAT_USERS_STORAGE_KEY = 'planificaT_users';
export const PLANIFICAT_CURRENT_USER_STORAGE_KEY = 'planificaT_currentUser';
