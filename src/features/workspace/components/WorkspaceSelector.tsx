import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../auth/hooks/useAuth';
import type { WorkspaceWithRole } from '../types/workspace';

function getRoleDescription(role: string): string {
  switch (role.toUpperCase()) {
    case 'ADMIN':
      return 'Acceso completo: crear, editar y eliminar proyectos';
    case 'EDITOR':
      return 'Puede crear y editar proyectos';
    case 'LECTOR':
    default:
      return 'Solo visualización, sin permisos de edición';
  }
}

export function WorkspaceSelector() {
  const navigate = useNavigate();
  const { user, workspaces, selectWorkspace, isLoading, error, clearError } =
    useAuth();
  const [selectingWorkspaceId, setSelectingWorkspaceId] = useState<number | null>(
    null,
  );

  async function handleSelect(workspace: WorkspaceWithRole) {
    if (isLoading) return;

    setSelectingWorkspaceId(workspace.workspaceId);
    clearError();

    try {
      await selectWorkspace(workspace.workspaceId);
      navigate('/dashboard', { replace: true });
    } catch {
      // The error message is displayed from the context.
    } finally {
      setSelectingWorkspaceId(null);
    }
  }

  const isCardBusy = (workspaceId: number) =>
    isLoading && selectingWorkspaceId === workspaceId;

  return (
    <div className="w-full max-w-3xl">
      <div className="mb-10 text-center">
        <p className="text-xs font-semibold tracking-widest text-[#8b92a5] uppercase">
          Espacios de trabajo
        </p>
        <h1
          className="mt-3 text-3xl font-bold text-[#f0f2f8]"
        >
          Elige un workspace
        </h1>
        {user ? (
          <div className="mt-6 space-y-2">
            <p className="text-2xl leading-tight text-[#8b92a5] sm:text-3xl">
              Hola,{' '}
              <span className="font-bold text-[#f0f2f8]">
                {user.fullName}
              </span>
            </p>
            <p className="text-base text-[#8b92a5] sm:text-lg">
              Tu rol cambia según el workspace que selecciones.
            </p>
          </div>
        ) : (
          <p className="mt-4 text-base text-[#0abdc6]/80 sm:text-lg">
            Selecciona el contexto en el que deseas trabajar.
          </p>
        )}
      </div>

      {error && (
        <div role="alert" className="bg-[#ef4444]/10 border border-[#ef4444]/20 text-[#ef4444] py-3 px-4 rounded mb-6 text-sm">
          {error}
        </div>
      )}

      {workspaces.length === 0 ? (
        <p className="text-center text-sm text-[#0abdc6]/70">
          No tienes workspaces disponibles.
        </p>
      ) : (
        <ul className="grid gap-4 sm:grid-cols-2">
          {workspaces.map((workspace) => {
            const busy = isCardBusy(workspace.workspaceId);

            return (
              <li key={workspace.workspaceId}>
                <button
                  type="button"
                  onClick={() => handleSelect(workspace)}
                  disabled={isLoading}
                  className="group relative flex w-full h-40 flex-col justify-between rounded-[10px] border border-[#2a2d3e] bg-[#1a1d27] p-6 text-left transition-all duration-200 hover:border-[#4f6ef7] hover:bg-[#222536] shadow-sm disabled:cursor-not-allowed disabled:opacity-60"
                >
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="text-lg font-semibold text-[#f0f2f8] line-clamp-1">
                      {workspace.workspaceName}
                    </h3>
                    <span className={`shrink-0 text-[10px] font-bold px-2 py-0.5 rounded border ${
                      workspace.role === 'ADMIN' ? 'bg-[#4f6ef7]/15 text-[#4f6ef7] border-[#4f6ef7]/30' :
                      workspace.role === 'EDITOR' ? 'bg-[#22c55e]/15 text-[#22c55e] border-[#22c55e]/30' :
                      'bg-[#8b92a5]/15 text-[#8b92a5] border-[#8b92a5]/30'
                    }`}>
                      {workspace.role}
                    </span>
                  </div>

                  <p className="text-xs text-[#4a5068]">
                    ID {workspace.workspaceId}
                  </p>

                  <p className="text-sm text-[#8b92a5] line-clamp-2">
                    {getRoleDescription(workspace.role)}
                  </p>

                  {busy && (
                    <div className="absolute inset-0 flex items-center justify-center rounded-[10px] bg-[#0f1117]/80 backdrop-blur-[2px]">
                      <span className="flex items-center gap-2 text-sm font-medium text-[#4f6ef7]">
                        <span
                          className="size-5 animate-spin rounded-full border-2 border-[#4f6ef7]/30 border-t-[#4f6ef7]"
                          aria-hidden
                        />
                        Obteniendo acceso...
                      </span>
                    </div>
                  )}
                </button>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
