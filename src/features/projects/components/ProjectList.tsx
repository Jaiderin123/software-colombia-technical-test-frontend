import type { ReactNode } from 'react';
import type { Project } from '../types/project';

interface ProjectListProps {
  projects: Project[];
  loading: boolean;
  error: string | null;
  onRetry: () => void;
}

const TABLE_HEADERS = ['#', 'Nombre', 'Descripción'] as const;

function formatDescription(description: string): ReactNode {
  const trimmed = description.trim();
  if (!trimmed) {
    return (
      <span className="italic text-[#0abdc6]/50">Sin descripción</span>
    );
  }
  return trimmed;
}

function TableContainer({ children }: { children: ReactNode }) {
  return (
    <div className="border border-[#2a2d3e] rounded-[10px] overflow-hidden bg-[#1a1d27]">
      <table className="min-w-full text-left text-sm">
        <thead>
          <tr className="bg-[#1a1d27] border-b border-[#2a2d3e]">
            {TABLE_HEADERS.map((header) => (
              <th
                key={header}
                scope="col"
                className="px-4 py-3 text-[11px] font-semibold tracking-wider text-[#8b92a5] uppercase first:w-14 first:pl-5 last:pr-5"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        {children}
      </table>
    </div>
  );
}

function ProjectListSkeleton() {
  return (
    <TableContainer>
      <tbody className="divide-y divide-[#711c91]/40">
        {Array.from({ length: 3 }).map((_, index) => (
          <tr key={index} className="animate-pulse bg-[#0f1117]">
            <td className="px-5 py-4">
              <div className="h-4 w-6 rounded bg-[#222536]" />
            </td>
            <td className="px-4 py-4">
              <div className="h-4 w-32 rounded bg-[#222536]" />
            </td>
            <td className="px-4 py-4 pr-5">
              <div className="h-4 w-full max-w-md rounded bg-[#222536]" />
            </td>
          </tr>
        ))}
      </tbody>
    </TableContainer>
  );
}

function TableMessageRow({ children }: { children: ReactNode }) {
  return (
    <TableContainer>
      <tbody>
        <tr className="bg-[#0f1117]">
          <td
            colSpan={TABLE_HEADERS.length}
            className="px-5 py-12 text-center text-sm text-[#8b92a5]"
          >
            {children}
          </td>
        </tr>
      </tbody>
    </TableContainer>
  );
}

export function ProjectList({
  projects,
  loading,
  error,
  onRetry,
}: ProjectListProps) {
  if (loading) {
    return <ProjectListSkeleton />;
  }

  if (error) {
    return (
      <TableMessageRow>
        <div role="alert" className="space-y-3">
          <p className="text-[#ea00d9]">{error}</p>
          <button
            type="button"
            onClick={onRetry}
            className="font-medium text-[#0abdc6] underline hover:text-white hover:no-underline"
            style={{ textShadow: '0 0 8px rgba(10, 189, 198, 0.6)' }}
          >
            Reintentar
          </button>
        </div>
      </TableMessageRow>
    );
  }

  if (projects.length === 0) {
    return (
      <TableMessageRow>
        <p className="font-medium text-white">No hay proyectos en este workspace</p>
        <p className="mt-1 text-[#0abdc6]/70">
          Crea el primero si tienes permisos de administrador o editor.
        </p>
      </TableMessageRow>
    );
  }

  return (
    <TableContainer>
      <tbody className="divide-y divide-[#2a2d3e]">
        {projects.map((project, index) => (
          <tr
            key={project.id}
            className="border-l-[3px] border-l-transparent bg-[#0f1117] transition-all duration-200 even:bg-[#1a1d27]/40 hover:border-l-[#4f6ef7] hover:bg-[#222536]"
          >
            <td className="px-5 py-4 text-[#4a5068] tabular-nums">
              {index + 1}
            </td>
            <td className="px-4 py-4 font-semibold text-[#f0f2f8]">{project.name}</td>
            <td className="px-4 py-4 pr-5 text-[#8b92a5]">
              {formatDescription(project.description)}
            </td>
          </tr>
        ))}
      </tbody>
    </TableContainer>
  );
}
