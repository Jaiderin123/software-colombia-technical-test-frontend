import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/features/auth';
import { useProjects } from '../hooks/useProjects';
import { CreateProjectModal } from './CreateProjectModal';
import { ProjectList } from './ProjectList';

function canManageProjects(role: ReturnType<typeof useAuth>['activeRole']): boolean {
  return role === 'ADMIN' || role === 'EDITOR';
}

export function DashboardView() {
  const navigate = useNavigate();
  const { activeWorkspace, activeRole, backToWorkspaceSelector, logout } =
    useAuth();
  const {
    projects,
    loading,
    creating,
    error,
    createError,
    refetch,
    createProject,
    clearCreateError,
  } = useProjects();

  const [isModalOpen, setIsModalOpen] = useState(false);

  const workspaceName = activeWorkspace?.workspaceName ?? 'Workspace';
  const showCreateButton = canManageProjects(activeRole);

  function handleLogout() {
    logout();
    navigate('/login', { replace: true });
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#0f1117]">
      <header className="bg-[#1a1d27] border-b border-[#2a2d3e]">
        <div className="mx-auto flex max-w-5xl flex-wrap items-center justify-between gap-4 px-6 pt-4 pb-2">
          <div className="flex flex-wrap items-center gap-3">
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[#8b92a5] uppercase">
                Workspace activo
              </p>
              <h1 className="mt-1 text-2xl font-bold text-[#f0f2f8]">{workspaceName}</h1>
            </div>
            {activeRole && (
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                activeRole === 'ADMIN' ? 'bg-[#4f6ef7]/15 text-[#4f6ef7] border-[#4f6ef7]/30' :
                activeRole === 'EDITOR' ? 'bg-[#22c55e]/15 text-[#22c55e] border-[#22c55e]/30' :
                'bg-[#8b92a5]/15 text-[#8b92a5] border-[#8b92a5]/30'
              }`}>
                {activeRole}
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={backToWorkspaceSelector}
              className="inline-flex items-center gap-2 border border-[#2a2d3e] text-[#8b92a5] px-4 py-2 rounded-lg text-sm font-medium hover:bg-[#0abdc6] hover:text-[#091833] hover:border-[#0abdc6] transition-all duration-200"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                viewBox="0 0 20 20"
                fill="currentColor"
                className="size-4 shrink-0"
                aria-hidden
              >
                <path
                  fillRule="evenodd"
                  d="M11.78 5.22a.75.75 0 0 1 0 1.06L8.06 10l3.72 3.72a.75.75 0 1 1-1.06 1.06l-4.25-4.25a.75.75 0 0 1 0-1.06l4.25-4.25a.75.75 0 0 1 1.06 0Z"
                  clipRule="evenodd"
                />
              </svg>
              Cambiar Workspace
            </button>
            {showCreateButton && (
              <button
                type="button"
                onClick={() => setIsModalOpen(true)}
                className="bg-[#4f6ef7] hover:bg-[#6b84f8] text-white px-4 py-2 rounded-lg text-sm font-semibold transition-colors duration-200"
              >
                Crear Proyecto
              </button>
            )}
            <button
              type="button"
              onClick={handleLogout}
              className="text-[#8b92a5] hover:text-[#ef4444] px-3 py-2 rounded-lg text-sm font-medium transition-colors"
            >
              Cerrar sesión
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-5xl flex-1 px-6 py-8">
        <div className="mb-6">
          <h2 className="text-lg font-semibold text-[#f0f2f8]">
            Proyectos
          </h2>
          <p className="mt-1 text-sm text-[#8b92a5]">
            {activeRole === 'LECTOR'
              ? 'Tienes acceso de solo lectura en este workspace.'
              : 'Gestiona los proyectos de tu workspace activo.'}
          </p>
        </div>

        <ProjectList
          projects={projects}
          loading={loading}
          error={error}
          onRetry={() => void refetch()}
        />
      </main>

      {showCreateButton && isModalOpen && (
        <CreateProjectModal
          isOpen={isModalOpen}
          creating={creating}
          error={createError}
          onClose={() => setIsModalOpen(false)}
          onSubmit={createProject}
          onClearError={clearCreateError}
        />
      )}
    </div>
  );
}
