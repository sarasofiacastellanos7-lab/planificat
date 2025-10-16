import React from 'react';
import LoginScreen from './LoginScreen';
import RegistrationScreen from './RegistrationScreen';
import ForgotPasswordScreen from './ForgotPasswordScreen';
import { User, NotificationType } from '../types';
import { APP_NAME } from '../constants';
import Logo from './Logo';

interface AuthPageProps {
  authScreen: 'login' | 'register' | 'forgot';
  setAuthScreen: (screen: 'login' | 'register' | 'forgot') => void;
  onLoginSuccess: (user: User) => void;
  onRegisterSuccess: (user: User) => void;
  showNotification: (message: string, type: NotificationType) => void;
}

const AuthPage: React.FC<AuthPageProps> = ({ 
  authScreen, 
  setAuthScreen, 
  onLoginSuccess, 
  onRegisterSuccess,
  showNotification
}) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary via-sky-400 to-secondary flex flex-col items-center justify-center p-4 font-sans antialiased">
      <div className="bg-card p-6 sm:p-8 rounded-xl shadow-2xl w-full max-w-md transform transition-all duration-500 ease-in-out">
        <div className="text-center mb-6">
            <Logo className="mx-auto h-24 w-24" />
            <h1 className="text-3xl sm:text-4xl font-bold text-primary mt-4">{APP_NAME}</h1>
            <p className="text-textMedium text-sm sm:text-base mt-1">Tu aliado para el éxito escolar.</p>
        </div>

        {authScreen === 'login' ? (
          <LoginScreen
            onLoginSuccess={onLoginSuccess}
            onSwitchToRegister={() => setAuthScreen('register')}
            onSwitchToForgot={() => setAuthScreen('forgot')}
            showNotification={showNotification}
          />
        ) : authScreen === 'register' ? (
          <RegistrationScreen
            onRegisterSuccess={onRegisterSuccess}
            onSwitchToLogin={() => setAuthScreen('login')}
            showNotification={showNotification}
          />
        ) : (
           <ForgotPasswordScreen
            onSwitchToLogin={() => setAuthScreen('login')}
            showNotification={showNotification}
          />
        )}
      </div>
      <footer className="text-center py-4 mt-8">
        <p className="text-sm text-slate-100">&copy; {new Date().getFullYear()} {APP_NAME}.</p>
      </footer>
    </div>
  );
};

export default AuthPage;