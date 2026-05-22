export { CreateProjectModal } from './components/CreateProjectModal';
export { DashboardView } from './components/DashboardView';
export { ProjectList } from './components/ProjectList';
export { useProjects } from './hooks/useProjects';
export type { UseProjectsResult } from './hooks/useProjects';
export * as projectService from './services/project.service';
export { createProject, getProjects } from './services/project.service';
export type {
  CreateProjectPayload,
  Project,
  ProjectApiItem,
  ProjectsByWorkspaceResponse,
} from './types/project';
