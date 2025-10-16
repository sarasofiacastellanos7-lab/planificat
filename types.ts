
export enum Priority {
  HIGH = 'Alta',
  MEDIUM = 'Media',
  LOW = 'Baja',
}

export interface Task {
  id: string;
  title: string;
  description?: string;
  subjectId: string;
  dueDate: string; // ISO string format for dates: YYYY-MM-DD
  priority: Priority;
  isCompleted: boolean;
  createdAt: string; // ISO string
}

export interface Subject {
  id: string;
  name: string;
  color: string; // Tailwind color class e.g., 'bg-blue-500'
}

export type View = 'home' | 'calendar' | 'subjects' | 'allTasks';

export interface ProgressData {
  name: string;
  value: number;
}

export type NotificationType = 'success' | 'error' | 'info' | 'warning';

export interface NotificationMessage {
  id: string; // Unique ID for the notification, e.g., timestamp
  message: string;
  type: NotificationType;
}

export interface User {
  id: string; // typically email or a uuid
  name: string;
  email: string;
  password?: string; // IMPORTANT: Only for localStorage demo. NEVER store plain text passwords in real apps.
}
