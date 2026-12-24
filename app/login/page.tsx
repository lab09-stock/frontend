import Link from 'next/link';
import LoginForm from '../../src/components/Loginform';

export default function LoginPage() {
  return (
    <main className="min-h-screen grid grid-cols-1 lg:grid-cols-2 bg-slate-50">
      {/* Painel Esquerdo: Identidade e Contexto do StockFlow */}
      <section className="hidden lg:flex flex-col justify-between p-12 bg-slate-900 text-white">
        <div>
          <span className="inline-block text-xs font-semibold uppercase tracking-widest text-indigo-400">
            StockFlow
          </span>
          <h1 className="mt-4 text-3xl font-bold tracking-tight">
            Gestão de estoque com clareza e agilidade
          </h1>
          <p className="mt-3 text-sm text-slate-300 max-w-md leading-relaxed">
            Acesse sua conta corporativa para acompanhar movimentações, itens críticos e operações em tempo real.
          </p>
        </div>

        <p className="text-xs text-slate-400">
          Ambiente corporativo • Controle de acesso autenticado
        </p>
      </section>

      {/* Painel Direito: Formulário de Autenticação */}
      <section className="flex items-center justify-center p-6 sm:p-10">
        <div className="w-full max-w-md bg-white rounded-2xl border border-slate-200 p-6 sm:p-8 shadow-sm">
          <div className="mb-6">
            <span className="lg:hidden inline-block text-xs font-semibold uppercase tracking-widest text-indigo-600 mb-2">
              StockFlow
            </span>
            <h2 className="text-2xl font-bold text-slate-900">Entrar no painel</h2>
            <p className="mt-1 text-sm text-slate-500">
              Use suas credenciais corporativas para continuar.
            </p>
          </div>

          <LoginForm />

          <p className="mt-6 text-center text-sm text-slate-500">
            Não tem uma conta?{" "}
            <Link
              href="/register"
              className="font-medium text-blue-600 hover:text-blue-700 transition-colors"
            >
              Criar conta
            </Link>
          </p>
        </div>
      </section>
    </main>
  );
}