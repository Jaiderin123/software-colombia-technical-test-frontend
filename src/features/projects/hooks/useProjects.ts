import { useCallback, useEffect, useState } from 'react';
import { ApiRequestError } from '@/core/api/client';
import * as projectService from '../services/project.service';
import type { CreateProjectPayload, Project } from '../types/project';

const FORBIDDEN_MESSAGE = 'No tienes permisos para realizar esta acción';

function resolveErrorMessage(error: unknown): string {
  if (error instanceof ApiRequestError && error.status === 403) {
    return FORBIDDEN_MESSAGE;
  }

  if (error instanceof Error) {
    return error.message;
  }

  return 'Ocurrió un error inesperado';
}

export interface UseProjectsResult {
  projects: Project[];
  loading: boolean;
  creating: boolean;
  error: string | null;
  createError: string | null;
  refetch: () => Promise<void>;
  createProject: (payload: CreateProjectPayload) => Promise<boolean>;
  clearCreateError: () => void;
}

export function useProjects(): UseProjectsResult {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [creating, setCreating] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [createError, setCreateError] = useState<string | null>(null);

  const fetchProjects = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const data = await projectService.getProjects();
      setProjects(data);
    } catch (err) {
      setError(resolveErrorMessage(err));
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchProjects();
  }, [fetchProjects]);

  const createProject = useCallback(
    async (payload: CreateProjectPayload): Promise<boolean> => {
      setCreating(true);
      setCreateError(null);

      try {
        await projectService.createProject(payload);
        await fetchProjects();
        return true;
      } catch (err) {
        setCreateError(resolveErrorMessage(err));
        return false;
      } finally {
        setCreating(false);
      }
    },
    [fetchProjects],
  );

  const clearCreateError = useCallback(() => {
    setCreateError(null);
  }, []);

  return {
    projects,
    loading,
    creating,
    error,
    createError,
    refetch: fetchProjects,
    createProject,
    clearCreateError,
  };
}
