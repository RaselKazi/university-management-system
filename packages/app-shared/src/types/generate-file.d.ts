// ============================================================
// Types
// ============================================================

export type FileOperation = "created" | "updated";
export type TemplateScope = "root" | "package";

export interface FileGenerationResult {
  filePath: string;
  operation: FileOperation;
  changed: boolean;
}

export interface ModuleDefinition {
  name: string;
  directory: string;
  singular: string;
  displayName: string;
}

export interface WorkspacePackage {
  name: string;
  directory: string;
  root: string;
}

export interface FileTemplate {
  id: string;
  scope: TemplateScope;
  directory: string;
  filename: string;
  /** When omitted, a package template targets a randomly discovered package. */
  packageName?: string;
  content: () => string;
}

export interface ModuleFileTemplate {
  suffix: string;
  content: (module: ModuleDefinition) => string;
}

export interface PackageJsonMetadata {
  name?: unknown;
}
