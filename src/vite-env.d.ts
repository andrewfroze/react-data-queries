/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_GITHUB_API_URL: string;
  readonly VITE_CACHE_TIMEOUT: string;
  readonly VITE_REFETCH_TIMEOUT: string;
  readonly VITE_POLLING_INTERVAL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
