
import React, { useState } from 'react';
import { User, NotificationType } from '../types';
import { PLANIFICAT_USERS_STORAGE_KEY } from '../constants';
import Button from './Button';
import { EyeIcon, EyeSlashIcon, UserCircleIcon, AtSymbolIcon, LockClosedIcon } from './Icons';


interface RegistrationScreenProps {
  onRegisterSuccess: (user: User) => void;
  onSwitchToLogin: () => void;
  showNotification: (message: string, type: NotificationType) => void;
}

const RegistrationScreen: React.FC<RegistrationScreenProps> = ({ onRegisterSuccess, onSwitchToLogin, showNotification }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!name || !email || !password || !confirmPassword) {
      setError('Todos los campos son obligatorios.');
      setIsLoading(false);
      return;
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden.');
      setIsLoading(false);
      return;
    }
    if (password.length < 6) {
        setError('La contraseña debe tener al menos 6 caracteres.');
        setIsLoading(false);
        return;
    }

    // Simulate API call
    setTimeout(() => {
      const storedUsersRaw = localStorage.getItem(PLANIFICAT_USERS_STORAGE_KEY);
      const storedUsers: User[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];

      if (storedUsers.find(user => user.email === email)) {
        setError('Este correo electrónico ya está registrado.');
        showNotification('Este correo electrónico ya está registrado.', 'error');
        setIsLoading(false);
        return;
      }

      const newUser: User = {
        id: email, // Using email as ID for simplicity in this demo
        name,
        email,
        password, // IMPORTANT: Storing plain text password. DO NOT USE IN PRODUCTION.
      };

      storedUsers.push(newUser);
      localStorage.setItem(PLANIFICAT_USERS_STORAGE_KEY, JSON.stringify(storedUsers));
      
      // Exclude password from the user object passed to onRegisterSuccess
      const { password: _, ...userToRegister } = newUser;
      onRegisterSuccess(userToRegister);
       // Notification is handled by AuthPage or App
      setIsLoading(false);
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-semibold text-textDark text-center mb-6">Crear Cuenta</h2>
      {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="name-register" className="block text-sm font-medium text-textMedium">Nombre Completo</label>
           <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <UserCircleIcon />
            </div>
            <input
              type="text"
              id="name-register"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
              placeholder="Tu Nombre"
              required
              disabled={isLoading}
            />
          </div>
        </div>
        <div>
          <label htmlFor="email-register" className="block text-sm font-medium text-textMedium">Correo Electrónico</label>
           <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
             <AtSymbolIcon />
            </div>
            <input
              type="email"
              id="email-register"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
              placeholder="tu@ejemplo.com"
              required
              disabled={isLoading}
            />
          </div>
        </div>
        <div>
          <label htmlFor="password-register" className="block text-sm font-medium text-textMedium">Contraseña</label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LockClosedIcon />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password-register"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
              placeholder="Mínimo 6 caracteres"
              required
              disabled={isLoading}
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute inset-y-0 right-0 pr-3 flex items-center text-textMedium hover:text-textDark"
              aria-label={showPassword ? "Ocultar contraseña" : "Mostrar contraseña"}
              disabled={isLoading}
            >
              {showPassword ? <EyeSlashIcon /> : <EyeIcon />}
            </button>
          </div>
        </div>
        <div>
          <label htmlFor="confirm-password-register" className="block text-sm font-medium text-textMedium">Confirmar Contraseña</label>
           <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LockClosedIcon />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="confirm-password-register"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
              placeholder="Repite tu contraseña"
              required
              disabled={isLoading}
            />
          </div>
        </div>
        <Button type="submit" variant="secondary" className="w-full" disabled={isLoading}>
          {isLoading ? 'Registrando...' : 'Crear Cuenta'}
        </Button>
      </form>
      <p className="mt-6 text-center text-sm text-textMedium">
        ¿Ya tienes una cuenta?{' '}
        <button onClick={onSwitchToLogin} className="font-medium text-primary hover:text-sky-600 focus:outline-none focus:underline" disabled={isLoading}>
          Inicia sesión aquí
        </button>
      </p>
    </>
  );
};

export default RegistrationScreen;