'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Mail, Lock, Eye, EyeOff, ArrowRight, Loader2, CircleAlert } from 'lucide-react';
import { getAdminRedirectRoute } from '../lib/routes';
import { GoogleLogin } from '@react-oauth/google';

interface LoginFormProps {
  redirectTo?: string;
}

export default function LoginForm({ redirectTo }: LoginFormProps) {
  const router = useRouter();
  const targetRoute = redirectTo ?? getAdminRedirectRoute();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [rememberMe, setRememberMe] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const handleGoogleSuccess = async (credential: string) => {
    setErrorMessage(null);
    setIsLoading(true);

    try {
      // O envio da credencial ao backend será implementado
      // quando o endpoint POST /auth/google estiver disponível.

      setErrorMessage(
        'Google autenticado. A integração com o servidor ainda está pendente.'
      );
    } catch {
      setErrorMessage('Não foi possível iniciar a autenticação com o Google.');
    } finally {
      setIsLoading(false);
    }
  };

  const validateForm = (): string | null => {
    const trimmedEmail = email.trim();

    if (!trimmedEmail) {
      return 'Informe o seu e-mail corporativo.';
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      return 'Digite um endereço de e-mail válido.';
    }

    if (!password) {
      return 'Informe a sua senha.';
    }

    if (password.length < 6) {
      return 'A senha deve ter pelo menos 6 caracteres.';
    }

    return null;
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setErrorMessage(null);

    const validationError = validateForm();
    if (validationError) {
      setErrorMessage(validationError);
      return;
    }

    setIsLoading(true);

    try {
      // TODO: Substituir pela chamada real em src/api/auth.ts e persistência em src/lib/session.ts
      await new Promise((resolve) => setTimeout(resolve, 900));

      router.push(targetRoute);
      router.refresh();
    } catch {
      setErrorMessage('Não foi possível autenticar. Verifique suas credenciais e tente novamente.');
      setIsLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} noValidate className="space-y-4">
      {/* Feedback de Erro */}
      {errorMessage && (
        <div
          role="alert"
          className="flex items-start gap-2.5 p-3.5 rounded-xl bg-red-50 border border-red-200 text-red-700 text-xs sm:text-sm"
        >
          <CircleAlert className="w-4 h-4 mt-0.5 shrink-0 text-red-600" />
          <span>{errorMessage}</span>
        </div>
      )}

      {/* E-mail Corporativo */}
      <div>
        <label
          htmlFor="email"
          className="block text-xs font-semibold text-slate-700 uppercase tracking-wider mb-2"
        >
          E-mail Corporativo
        </label>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Mail className="w-4 h-4" />
          </div>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            disabled={isLoading}
            value={email}
            onChange={(e) => {
              setEmail(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder="contato@stockflow.com.br"
            className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          />
        </div>
      </div>

      {/* Senha */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label
            htmlFor="password"
            className="block text-xs font-semibold text-slate-700 uppercase tracking-wider"
          >
            Senha
          </label>
          <a
            href="#"
            className="text-xs font-medium text-blue-600 hover:text-blue-700 transition-colors"
          >
            Esqueceu a senha?
          </a>
        </div>
        <div className="relative">
          <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
            <Lock className="w-4 h-4" />
          </div>
          <input
            id="password"
            name="password"
            type={showPassword ? 'text' : 'password'}
            autoComplete="current-password"
            disabled={isLoading}
            value={password}
            onChange={(e) => {
              setPassword(e.target.value);
              if (errorMessage) setErrorMessage(null);
            }}
            placeholder="••••••••"
            className="w-full pl-10 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white disabled:opacity-60 disabled:cursor-not-allowed transition-all"
          />
          <button
            type="button"
            disabled={isLoading}
            onClick={() => setShowPassword((prev) => !prev)}
            aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}
            className="absolute inset-y-0 right-0 pr-3.5 flex items-center text-slate-400 hover:text-slate-600 disabled:opacity-50"
          >
            {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Manter conectado */}
      <div className="flex items-center">
        <input
          id="remember_me"
          name="remember_me"
          type="checkbox"
          disabled={isLoading}
          checked={rememberMe}
          onChange={(e) => setRememberMe(e.target.checked)}
          className="w-4 h-4 text-blue-600 bg-slate-100 border-slate-300 rounded focus:ring-blue-500 cursor-pointer disabled:opacity-60"
        />
        <label
          htmlFor="remember_me"
          className="ml-2 text-xs font-medium text-slate-600 cursor-pointer select-none"
        >
          Manter conectado por 30 dias
        </label>
      </div>

      {/* Botão Submeter com Estado de Loading */}
      <button
        type="submit"
        disabled={isLoading}
        className="w-full py-3.5 px-4 bg-indigo-600 hover:bg-indigo-700 disabled:bg-indigo-400 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl shadow-lg shadow-indigo-600/30 hover:shadow-indigo-600/40 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 transition-all flex items-center justify-center gap-2"
      >
        {isLoading ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Entrando no painel...</span>
          </>
        ) : (
          <>
            <span>Acessar Painel StockFlow</span>
            <ArrowRight className="w-4 h-4" />
          </>
        )}
      </button>

      {/* Separador */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-slate-200"/>
        <span className="text-xs text-slate-400 font-medium">
            OU
        </span>   
        <div className="h-px flex-1 bg-slate-200"/>     
      </div>

      {/* Botão do Google */}

      <div className="w-full flex justify-center">
        <GoogleLogin
          onSuccess={(response) => {
            if (response.credential) {
              handleGoogleSuccess(response.credential);
            }
          }}
          onError={() => {
            setErrorMessage('Não foi possível conectar com o Google.');
          }}
          theme="outline"
          size="large"
          text="continue_with"
          shape="rectangular"
          width="100%"
        />
      </div>
    </form>
  );
}