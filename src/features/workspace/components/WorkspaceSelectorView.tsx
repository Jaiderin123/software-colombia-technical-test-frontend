import { useAuth } from '@/features/auth';
import { WorkspaceSelector } from './WorkspaceSelector';

export function WorkspaceSelectorView() {
  const { logout } = useAuth();

  return (
    <div
      className="relative flex min-h-screen w-full items-center justify-center px-4 py-12 font-sans antialiased text-[#f0f2f8] bg-[#0f1117]"
    >
      <button
        onClick={logout}
        className="absolute top-6 right-6 flex items-center gap-2 rounded px-3 py-1.5 text-xs font-medium text-[#8b92a5] transition-all duration-200 hover:text-[#f0f2f8]"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          width="14"
          height="14"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
          <polyline points="16 17 21 12 16 7" />
          <line x1="21" y1="12" x2="9" y2="12" />
        </svg>
        Cerrar sesión
      </button>

      <WorkspaceSelector />
    </div>
  );
}
