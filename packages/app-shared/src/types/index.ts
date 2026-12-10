export interface ActivityEntry {
  id: string;
  timestamp: string;
  type: "feature" | "fix" | "refactor" | "docs" | "test";
  message: string;
  files: string[];
}

export interface GeneratorOptions {
  count: number;
  dryRun: boolean;
}

export interface GitCommitResult {
  success: boolean;
  hash?: string;
  message: string;
}
