export interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  timestamp: string;
}

export interface ApiErrorResponse {
  data: null;
  status: number;
  message: string;
  timestamp: string;
}
