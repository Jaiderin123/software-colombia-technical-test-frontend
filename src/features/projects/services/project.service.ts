import { api } from '@/core/api';
import type { ApiResponse } from '@/core/types/api';
import type {
  CreateProjectPayload,
  Project,
  ProjectsByWorkspaceResponse,
} from '../types/project';

function mapProjectItem(
  item: ProjectsByWorkspaceResponse['projectList'][number],
  workspaceId: number,
): Project {
  return {
    id: item.id,
    name: item.name,
    description: item.description,
    workspaceId,
  };
}

export async function getProjects(): Promise<Project[]> {
  const { data } = await api.get<ApiResponse<ProjectsByWorkspaceResponse>>(
    '/project/',
  );

  const { workspaceId, projectList } = data.data;
  return projectList.map((item) => mapProjectItem(item, workspaceId));
}

export async function createProject(
  payload: CreateProjectPayload,
): Promise<Project> {
  const description =
    payload.description?.trim() || 'Sin descripción';

  await api.post<ApiResponse<null>>('/project/', {
    name: payload.name.trim(),
    description,
  });

  const projects = await getProjects();
  const created = projects.find((project) => project.name === payload.name.trim());

  if (!created) {
    throw new Error('El proyecto se creó pero no se pudo recuperar en la lista.');
  }

  return created;
}
