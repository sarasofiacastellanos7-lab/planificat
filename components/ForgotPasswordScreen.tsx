import React, { useState } from 'react';
import { User, NotificationType } from '../types';
import Button from './Button';
import { AtSymbolIcon } from './Icons';

interface ForgotPasswordScreenProps {
  onSwitchToLogin: () => void;
  showNotification: (message: string, type: NotificationType) => void;
}

const ForgotPasswordScreen: React.FC<ForgotPasswordScreenProps> = ({ onSwitchToLogin, showNotification }) => {
  const [email, setEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    if (!email) {
        showNotification('Por favor, ingresa tu correo electrónico.', 'error');
        setIsLoading(false);
        return;
    }

    // Simulate API call. In a real app, this would be an API request.
    // We don't check if the user exists to prevent email enumeration.
    setTimeout(() => {
      showNotification('Si existe una cuenta con ese correo, recibirás un enlace para restablecer tu contraseña.', 'info');
      setIsLoading(false);
      setIsSubmitted(true);
      setEmail('');
    }, 1000);
  };

  return (
    <>
      <h2 className="text-2xl font-semibold text-textDark text-center mb-6">Restablecer Contraseña</h2>
       {isSubmitted ? (
        <p className="text-center text-textMedium">
          Se han enviado las instrucciones a tu correo. Por favor, revisa tu bandeja de entrada (y la carpeta de spam).
        </p>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-6">
            <div>
            <label htmlFor="email-forgot" className="block text-sm font-medium text-textMedium">Correo Electrónico</label>
            <div className="mt-1 relative rounded-md shadow-sm">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                <AtSymbolIcon />
                </div>
                <input
                type="email"
                id="email-forgot"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="focus:ring-primary focus:border-primary block w-full pl-10 sm:text-sm border-slate-300 rounded-md py-2.5"
                placeholder="tu@ejemplo.com"
                required
                disabled={isLoading}
                />
            </div>
            </div>
            <Button type="submit" variant="primary" className="w-full" disabled={isLoading}>
            {isLoading ? 'Enviando...' : 'Enviar Enlace'}
            </Button>
        </form>
      )}
      <p className="mt-8 text-center text-sm text-textMedium">
        ¿Recordaste tu contraseña?{' '}
        <button onClick={onSwitchToLogin} className="font-medium text-primary hover:text-sky-600 focus:outline-none focus:underline" disabled={isLoading}>
          Volver a Iniciar Sesión
        </button>
      </p>
    </>
  );
};

export default ForgotPasswordScreen;