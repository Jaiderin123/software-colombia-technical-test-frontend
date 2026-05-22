import 'axios';

declare module 'axios' {
  export type TokenMode = 'auto' | 'preAuth' | 'access' | 'none';

  export interface AxiosRequestConfig {
    tokenMode?: TokenMode;
  }
}
