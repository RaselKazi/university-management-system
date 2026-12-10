import fs from "node:fs/promises";
import path from "node:path";
import { randomInt, randomUUID } from "node:crypto";
import { MODULES } from "../data/module-data.js";
import type {
  FileGenerationResult,
  FileTemplate,
  PackageJsonMetadata,
  WorkspacePackage,
} from "../types/generate-file.js";
import { MODULE_FILE_TEMPLATES } from "../data/module-template.js";
import { STATIC_TEMPLATES } from "../data/static-templates.js";

// ============================================================
// Configuration
// ============================================================

const PROJECT_ROOT = path.resolve(process.cwd());

/**
 * Override when your workspace packages live somewhere other than `packages/`.
 * Example: WORKSPACE_PACKAGES_DIR=apps
 */
const PACKAGES_ROOT = path.resolve(PROJECT_ROOT, "packages");

const IGNORED_PACKAGE_DIRECTORIES = new Set([
  ".git",
  ".next",
  ".turbo",
  "build",
  "coverage",
  "dist",
  "node_modules",
  "out",
  "vendor",
]);

const PROTECTED_FILES = new Set([
  ".env",
  ".env.local",
  ".env.development",
  ".env.production",
  ".gitignore",
  ".npmrc",
  ".yarnrc.yml",
  "package.json",
  "pnpm-lock.yaml",
  "yarn.lock",
  "package-lock.json",
  "bun.lock",
  "bun.lockb",
  "tsconfig.json",
]);

const PROTECTED_EXTENSIONS = new Set([".pem", ".key", ".p12", ".pfx"]);

// ============================================================
// Template Registry
// ============================================================

/**
 * Package templates are distributed across discovered packages by default.
 * Set packageName to a package.json name when a template has a fixed owner.
 * All directories are relative to the selected package root (or project root
 * for scope: "root").
 */

const MODULE_TEMPLATES: FileTemplate[] = MODULES.flatMap((module) =>
  MODULE_FILE_TEMPLATES.map((template) => ({
    id: `${module.name}-${template.suffix}`,
    scope: "package" as const,
    directory: `src/modules/${module.directory}`,
    filename: `${module.singular}.${template.suffix}.ts`,
    content: () => template.content(module),
  })),
);

const FILE_TEMPLATES: readonly FileTemplate[] = [
  ...MODULE_TEMPLATES,
  ...STATIC_TEMPLATES,
];

// ============================================================
// Utility Functions
// ============================================================

const randomItem = <T>(items: readonly T[]): T => {
  if (items.length === 0) {
    throw new Error("Cannot select an item from an empty collection.");
  }
  const randomIndex = randomInt(items.length);

  const item = items[randomIndex];
  if (item === undefined) {
    throw new Error("Failed to select a random item.");
  }

  return item;
};

const isNodeError = (error: unknown): error is NodeJS.ErrnoException =>
  error instanceof Error;

const isPathInside = (parent: string, candidate: string): boolean => {
  const relativePath = path.relative(parent, candidate);
  return (
    relativePath === "" ||
    (!relativePath.startsWith(`..${path.sep}`) &&
      relativePath !== ".." &&
      !path.isAbsolute(relativePath))
  );
};

const assertSafeRelativePath = (value: string, label: string): void => {
  if (
    value.trim().length === 0 ||
    path.isAbsolute(value) ||
    value.includes("\0")
  ) {
    throw new Error(`${label} must be a non-empty relative path.`);
  }

  const normalized = path.normalize(value);
  if (
    normalized === "." ||
    normalized === ".." ||
    normalized.startsWith(`..${path.sep}`)
  ) {
    throw new Error(`${label} cannot escape its target directory.`);
  }
};

const isProtectedFile = (filename: string): boolean => {
  const basename = path.basename(filename);
  return (
    PROTECTED_FILES.has(basename) ||
    basename.startsWith(".env.") ||
    PROTECTED_EXTENSIONS.has(path.extname(basename).toLowerCase())
  );
};

const readFileSafely = async (filePath: string): Promise<string | null> => {
  try {
    return await fs.readFile(filePath, "utf8");
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
};

// ============================================================
// Workspace Discovery
// ============================================================

const readPackageMetadata = async (
  packageJsonPath: string,
): Promise<PackageJsonMetadata | null> => {
  try {
    const rawContent = await fs.readFile(packageJsonPath, "utf8");
    const metadata: unknown = JSON.parse(rawContent);

    if (typeof metadata !== "object" || metadata === null) {
      return null;
    }

    return metadata as PackageJsonMetadata;
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      return null;
    }

    // Invalid package manifests are ignored during discovery. They are not
    // silently treated as valid workspace packages.
    if (error instanceof SyntaxError) {
      console.warn(`Skipping invalid package manifest: ${packageJsonPath}`);
      return null;
    }

    throw error;
  }
};

/** Recursively discovers package.json files below the configured packages root. */
const discoverPackages = async (): Promise<WorkspacePackage[]> => {
  let packagesRootStat: Awaited<ReturnType<typeof fs.stat>>;

  try {
    packagesRootStat = await fs.stat(PACKAGES_ROOT);
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      throw new Error(
        `Workspace packages directory was not found: ${PACKAGES_ROOT}. ` +
          "Set WORKSPACE_PACKAGES_DIR if your packages use another location.",
      );
    }
    throw error;
  }

  if (!packagesRootStat.isDirectory()) {
    throw new Error(
      `Workspace packages path is not a directory: ${PACKAGES_ROOT}`,
    );
  }

  const discovered: WorkspacePackage[] = [];
  const visitedNames = new Set<string>();

  const visit = async (directory: string): Promise<void> => {
    const entries = await fs.readdir(directory, { withFileTypes: true });
    const manifestPath = path.join(directory, "package.json");
    const metadata = await readPackageMetadata(manifestPath);

    if (metadata && typeof metadata.name === "string" && metadata.name.trim()) {
      const realPackageRoot = await fs.realpath(directory);
      const packageName = metadata.name.trim();

      if (visitedNames.has(packageName)) {
        throw new Error(
          `Duplicate workspace package name detected: ${packageName}`,
        );
      }

      visitedNames.add(packageName);
      discovered.push({
        name: packageName,
        directory: path.relative(PACKAGES_ROOT, directory),
        root: realPackageRoot,
      });

      // A package is a discovery boundary. Do not mistake nested fixtures or
      // examples inside it for separate workspace packages.
      return;
    }

    for (const entry of entries) {
      if (!entry.isDirectory() || IGNORED_PACKAGE_DIRECTORIES.has(entry.name)) {
        continue;
      }

      await visit(path.join(directory, entry.name));
    }
  };

  await visit(PACKAGES_ROOT);

  if (discovered.length === 0) {
    throw new Error(
      `No valid workspace packages found under: ${PACKAGES_ROOT}`,
    );
  }

  return discovered;
};

// ============================================================
// Target Resolution and Validation
// ============================================================

const resolveTemplateTarget = async (
  template: FileTemplate,
  packages: readonly WorkspacePackage[],
): Promise<{ root: string; directory: string; packageName?: string }> => {
  assertSafeRelativePath(template.directory, "Template directory");

  if (template.scope === "root") {
    const root = await fs.realpath(PROJECT_ROOT);
    const directory = path.resolve(root, template.directory);

    if (!isPathInside(root, directory)) {
      throw new Error(
        `Template directory escapes project root: ${template.directory}`,
      );
    }

    return { root, directory };
  }

  const selectedPackage = template.packageName
    ? packages.find((item) => item.name === template.packageName)
    : randomItem(packages);

  if (!selectedPackage) {
    throw new Error(
      `Target package was not discovered: ${template.packageName ?? "<random>"}`,
    );
  }

  const directory = path.resolve(selectedPackage.root, template.directory);
  if (!isPathInside(selectedPackage.root, directory)) {
    throw new Error(
      `Template directory escapes package root: ${template.directory}`,
    );
  }

  return {
    root: selectedPackage.root,
    directory,
    packageName: selectedPackage.name,
  };
};

const assertSafeTargetDirectory = async (
  packageRoot: string,
  targetDirectory: string,
): Promise<void> => {
  await fs.mkdir(targetDirectory, { recursive: true });

  const realTargetDirectory = await fs.realpath(targetDirectory);
  if (!isPathInside(packageRoot, realTargetDirectory)) {
    throw new Error(
      `Resolved directory is outside the allowed package root: ${realTargetDirectory}`,
    );
  }
};

const assertSafeTargetFile = async (filePath: string): Promise<void> => {
  try {
    const stats = await fs.lstat(filePath);

    if (stats.isSymbolicLink()) {
      throw new Error(`Refusing to modify a symbolic link: ${filePath}`);
    }

    if (!stats.isFile()) {
      throw new Error(`Target exists but is not a regular file: ${filePath}`);
    }
  } catch (error) {
    if (isNodeError(error) && error.code === "ENOENT") {
      return;
    }
    throw error;
  }
};

// ============================================================
// File Operations
// ============================================================

const createTemplateFile = async (
  filePath: string,
  template: FileTemplate,
): Promise<FileGenerationResult> => {
  await fs.writeFile(filePath, template.content().trimStart(), {
    encoding: "utf8",
    flag: "wx",
  });

  return {
    filePath: path.relative(PROJECT_ROOT, filePath),
    operation: "created",
    changed: true,
  };
};

/** Atomic replacement avoids leaving a partially-written generated file. */
const updateExistingFile = async (
  filePath: string,
  template: FileTemplate,
): Promise<FileGenerationResult> => {
  await assertSafeTargetFile(filePath);

  const existingContent = await readFileSafely(filePath);
  if (existingContent === null) {
    throw new Error(`File does not exist: ${filePath}`);
  }

  const updatedContent = template.content().trimStart();
  if (existingContent === updatedContent) {
    return {
      filePath: path.relative(PROJECT_ROOT, filePath),
      operation: "updated",
      changed: false,
    };
  }

  const temporaryPath = path.join(
    path.dirname(filePath),
    `.${path.basename(filePath)}.${randomUUID()}.tmp`,
  );

  try {
    await fs.writeFile(temporaryPath, updatedContent, {
      encoding: "utf8",
      flag: "wx",
    });
    await fs.rename(temporaryPath, filePath);
  } catch (error) {
    await fs.rm(temporaryPath, { force: true }).catch(() => undefined);
    throw error;
  }

  return {
    filePath: path.relative(PROJECT_ROOT, filePath),
    operation: "updated",
    changed: true,
  };
};

// ============================================================
// Main Generator
// ============================================================

export const generateRandomFile = async (): Promise<FileGenerationResult> => {
  const packages = await discoverPackages();
  const template = randomItem(FILE_TEMPLATES);
  const target = await resolveTemplateTarget(template, packages);

  if (path.basename(template.filename) !== template.filename) {
    throw new Error(
      `Template filename must not contain a path: ${template.filename}`,
    );
  }

  if (isProtectedFile(template.filename)) {
    throw new Error(`Protected file cannot be modified: ${template.filename}`);
  }

  const filePath = path.resolve(target.directory, template.filename);
  if (!isPathInside(target.root, filePath)) {
    throw new Error(`Target file escapes its allowed root: ${filePath}`);
  }

  await assertSafeTargetDirectory(target.root, target.directory);
  await assertSafeTargetFile(filePath);

  const existingContent = await readFileSafely(filePath);
  if (existingContent === null) {
    try {
      return await createTemplateFile(filePath, template);
    } catch (error) {
      // Another process may have created the file after our existence check.
      if (isNodeError(error) && error.code === "EEXIST") {
        await assertSafeTargetFile(filePath);
        return updateExistingFile(filePath, template);
      }
      throw error;
    }
  }

  // Keep the original generator's create/update/no-op behavior, but use
  // cryptographically secure randomness for the decision.
  if (randomInt(2) === 0) {
    return updateExistingFile(filePath, template);
  }

  return {
    filePath: path.relative(PROJECT_ROOT, filePath),
    operation: "updated",
    changed: false,
  };
};
