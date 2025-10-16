import React, { useState, useEffect } from 'react';
import { User, NotificationType } from '../types';
import { PLANIFICAT_USERS_STORAGE_KEY, APP_NAME } from '../constants';
import Button from './Button';
import { EyeIcon, EyeSlashIcon, AtSymbolIcon, LockClosedIcon } from './Icons';


interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onSwitchToRegister: () => void;
  onSwitchToForgot: () => void;
  showNotification: (message: string, type: NotificationType) => void;
}

const LoginScreen: React.FC<LoginScreenProps> = ({ onLoginSuccess, onSwitchToRegister, onSwitchToForgot, showNotification }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    const lastUserEmail = localStorage.getItem('planificaT_last_user_email');
    if (lastUserEmail) {
      setEmail(lastUserEmail);
    }
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setIsLoading(true);

    if (!email || !password) {
      setError('Por favor, ingresa tu correo y contraseña.');
      setIsLoading(false);
      return;
    }

    // Simulate API call
    setTimeout(() => {
      const storedUsersRaw = localStorage.getItem(PLANIFICAT_USERS_STORAGE_KEY);
      const storedUsers: User[] = storedUsersRaw ? JSON.parse(storedUsersRaw) : [];
      
      const foundUser = storedUsers.find(user => user.email === email);

      // IMPORTANT: Password check is plain text. DO NOT USE IN PRODUCTION.
      // In a real app, send to backend for secure hash comparison.
      if (foundUser && foundUser.password === password) {
        // Exclude password from the user object passed to onLoginSuccess
        const { password: _, ...userToLogin } = foundUser;
        onLoginSuccess(userToLogin);
        // Notification for successful login is handled by AuthPage or App component
      } else {
        setError('Correo o contraseña incorrectos.');
        showNotification('Correo o contraseña incorrectos.', 'error');
      }
      setIsLoading(false);
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-semibold text-textDark text-center mb-6">Iniciar Sesión</h2>
      {error && <p className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded relative mb-4 text-sm" role="alert">{error}</p>}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label htmlFor="email-login" className="block text-sm font-medium text-textMedium">Correo Electrónico</label>
          <div className="mt-1 relative rounded-md shadow-sm">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <AtSymbolIcon />
            </div>
            <input
              type="email"
              id="email-login"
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
          <label htmlFor="password-login" className="block text-sm font-medium text-textMedium">Contraseña</label>
          <div className="mt-1 relative rounded-md shadow-sm">
             <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <LockClosedIcon />
            </div>
            <input
              type={showPassword ? 'text' : 'password'}
              id="password-login"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
              placeholder="********"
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
        <div className="text-right text-sm">
            <button 
                type="button"
                onClick={onSwitchToForgot} 
                className="font-medium text-primary hover:text-sky-600 focus:outline-none focus:underline" 
                disabled={isLoading}
            >
                ¿Olvidaste tu contraseña?
            </button>
        </div>
        <Button type="submit" variant="primary" className="w-full !mt-6" disabled={isLoading}>
          {isLoading ? 'Ingresando...' : 'Iniciar Sesión'}
        </Button>
      </form>
      <p className="mt-8 text-center text-sm text-textMedium">
        ¿No tienes una cuenta?{' '}
        <button onClick={onSwitchToRegister} className="font-medium text-primary hover:text-sky-600 focus:outline-none focus:underline" disabled={isLoading}>
          Regístrate aquí
        </button>
      </p>
    </>
  );
};

export default LoginScreen;