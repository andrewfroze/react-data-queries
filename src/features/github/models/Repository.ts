import type { SimpleUser } from './User.ts';

export interface Repository {
  id: number;
  node_id: string;
  name: string;
  full_name: string;

  owner: SimpleUser;

  private: boolean;
  html_url: string;
  description: string | null;
  fork: boolean;
  url: string;

  language: string | null;
  forks_count: number;
  stargazers_count: number;
  watchers_count: number;
  default_branch: string;
  open_issues_count: number;
  topics: string[];

  archived: boolean;
  disabled: boolean;
  visibility: string;

  created_at?: string | null;
  updated_at?: string | null;
  pushed_at?: string | null;

  homepage?: string | null;
}
