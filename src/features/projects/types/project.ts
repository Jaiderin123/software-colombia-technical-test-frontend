export interface Project {
  id: number;
  name: string;
  description: string;
  workspaceId: number;
}

export interface CreateProjectPayload {
  name: string;
  description?: string;
}

/** Internal response of the GET /project/ endpoint (ApiResponse `data` field). */
export interface ProjectsByWorkspaceResponse {
  workspaceId: number;
  projectList: ProjectApiItem[];
}

export interface ProjectApiItem {
  id: number;
  name: string;
  description: string;
  createdAt: string;
}
