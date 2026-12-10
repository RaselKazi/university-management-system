import type { ModuleFileTemplate } from "../types/generate-file.js";
import { toPascalCase } from "../utils/toPascalCase.js";

export const MODULE_FILE_TEMPLATES: ModuleFileTemplate[] = [
  // ==========================================
  // CORE
  // ==========================================

  {
    suffix: "interface",
    content: (module) => `
export interface ${toPascalCase(module.singular)} {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Create${toPascalCase(module.singular)}Input {}

export interface Update${toPascalCase(module.singular)}Input {}
`,
  },

  {
    suffix: "types",
    content: (module) => `
export type ${toPascalCase(module.singular)}Status =
  | "active"
  | "inactive";

export type ${toPascalCase(module.singular)}Id = string;

export type ${toPascalCase(module.singular)}SortOrder =
  | "asc"
  | "desc";
`,
  },

  {
    suffix: "dto",
    content: (module) => `
import type {
  Create${toPascalCase(module.singular)}Input,
  Update${toPascalCase(module.singular)}Input,
} from "./${module.singular}.interface.js";

export type Create${toPascalCase(module.singular)}DTO =
  Create${toPascalCase(module.singular)}Input;

export type Update${toPascalCase(module.singular)}DTO =
  Update${toPascalCase(module.singular)}Input;
`,
  },

  {
    suffix: "constant",
    content: (module) => `
export const ${toPascalCase(module.singular)}Constants = {
  ENTITY_NAME: "${module.displayName}",
  DEFAULT_PAGE: 1,
  DEFAULT_LIMIT: 10,
  MAX_LIMIT: 100,
} as const;
`,
  },

  {
    suffix: "config",
    content: (module) => `
export const ${module.singular}Config = {
  name: "${module.displayName}",
  enabled: true,
  pagination: {
    defaultPage: 1,
    defaultLimit: 10,
    maxLimit: 100,
  },
} as const;
`,
  },

  {
    suffix: "schema",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Schema {
  id: string;
  createdAt: Date;
  updatedAt: Date;
}
`,
  },

  // ==========================================
  // BUSINESS LOGIC
  // ==========================================

  {
    suffix: "service",
    content: (module) => `
import { ${module.singular}Repository } from "./${module.singular}.repository.js";

export const ${module.singular}Service = {
  getAll: async () => {
    return ${module.singular}Repository.findAll();
  },

  getById: async (id: string) => {
    return ${module.singular}Repository.findById(id);
  },

  create: async () => {
    return ${module.singular}Repository.create();
  },

  update: async (id: string) => {
    return ${module.singular}Repository.update(id);
  },

  delete: async (id: string) => {
    return ${module.singular}Repository.delete(id);
  },
};
`,
  },

  {
    suffix: "repository",
    content: (module) => `
import type { ${toPascalCase(module.singular)} } from "./${module.singular}.interface.js";

export const ${module.singular}Repository = {
  findAll: async (): Promise<${toPascalCase(module.singular)}[]> => {
    return [];
  },

  findById: async (
    id: string,
  ): Promise<${toPascalCase(module.singular)} | null> => {
    if (!id.trim()) {
      throw new Error("${module.displayName} ID is required.");
    }

    return null;
  },

  create: async (): Promise<${toPascalCase(module.singular)} | null> => {
    return null;
  },

  update: async (
    id: string,
  ): Promise<${toPascalCase(module.singular)} | null> => {
    if (!id.trim()) {
      throw new Error("${module.displayName} ID is required.");
    }

    return null;
  },

  delete: async (id: string): Promise<boolean> => {
    if (!id.trim()) {
      throw new Error("${module.displayName} ID is required.");
    }

    return false;
  },
};
`,
  },

  {
    suffix: "controller",
    content: (module) => `
import type { Request, Response, NextFunction } from "express";
import { ${module.singular}Service } from "./${module.singular}.service.js";

export const get${toPascalCase(module.singular)}Controller = async (
  req: Request,
  res: Response,
  next: NextFunction,
): Promise<void> => {
  try {
    const data = await ${module.singular}Service.getById(req.params.id);

    res.status(200).json({
      success: true,
      message: "${module.displayName} retrieved successfully.",
      data,
    });
  } catch (error) {
    next(error);
  }
};
`,
  },

  {
    suffix: "facade",
    content: (module) => `
import { ${module.singular}Service } from "./${module.singular}.service.js";

export const ${module.singular}Facade = {
  findAll: ${module.singular}Service.getAll,
  findById: ${module.singular}Service.getById,
};
`,
  },

  {
    suffix: "mapper",
    content: (module) => `
import type { ${toPascalCase(module.singular)} } from "./${module.singular}.interface.js";

export const ${module.singular}Mapper = {
  toResponse: (entity: ${toPascalCase(module.singular)}) => ({
    id: entity.id,
    createdAt: entity.createdAt,
    updatedAt: entity.updatedAt,
  }),
};
`,
  },

  {
    suffix: "serializer",
    content: (module) => `
export const serialize${toPascalCase(module.singular)} = <T extends object>(
  data: T,
): T => {
  return { ...data };
};
`,
  },

  // ==========================================
  // VALIDATION
  // ==========================================

  {
    suffix: "validation",
    content: (module) => `
import { z } from "zod";

export const create${toPascalCase(module.singular)}Schema = z.object({});

export const update${toPascalCase(module.singular)}Schema =
  create${toPascalCase(module.singular)}Schema.partial();

export type Create${toPascalCase(module.singular)}Input =
  z.infer<typeof create${toPascalCase(module.singular)}Schema>;

export type Update${toPascalCase(module.singular)}Input =
  z.infer<typeof update${toPascalCase(module.singular)}Schema>;
`,
  },

  // ==========================================
  // SECURITY
  // ==========================================

  {
    suffix: "middleware",
    content: (module) => `
import type { Request, Response, NextFunction } from "express";

export const ${module.singular}Middleware = (
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  next();
};
`,
  },

  {
    suffix: "guard",
    content: (module) => `
export const ${module.singular}Guard = {
  canActivate: (): boolean => true,
};
`,
  },

  {
    suffix: "policy",
    content: (module) => `
export const ${module.singular}Policy = {
  canRead: (): boolean => false,
  canCreate: (): boolean => false,
  canUpdate: (): boolean => false,
  canDelete: (): boolean => false,
};
`,
  },

  {
    suffix: "permissions",
    content: (module) => `
export const ${toPascalCase(module.singular)}Permissions = {
  READ: "${module.singular}:read",
  CREATE: "${module.singular}:create",
  UPDATE: "${module.singular}:update",
  DELETE: "${module.singular}:delete",
} as const;
`,
  },

  // ==========================================
  // INFRASTRUCTURE
  // ==========================================

  {
    suffix: "adapter",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Adapter {
  execute(): Promise<void>;
}
`,
  },

  {
    suffix: "client",
    content: (module) => `
export const ${module.singular}Client = {
  async connect(): Promise<void> {
    // Initialize external client.
  },

  async disconnect(): Promise<void> {
    // Close external client.
  },
};
`,
  },

  {
    suffix: "cache",
    content: (module) => `
export const ${module.singular}Cache = {
  get: async <T>(_key: string): Promise<T | null> => null,
  set: async <T>(_key: string, _value: T): Promise<void> => {},
  delete: async (_key: string): Promise<void> => {},
};
`,
  },

  {
    suffix: "transaction",
    content: (module) => `
export const ${module.singular}Transaction = {
  execute: async <T>(callback: () => Promise<T>): Promise<T> => {
    return callback();
  },
};
`,
  },

  {
    suffix: "integration",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Integration {
  initialize(): Promise<void>;
  shutdown(): Promise<void>;
}
`,
  },

  // ==========================================
  // EVENTS & BACKGROUND JOBS
  // ==========================================

  {
    suffix: "events",
    content: (module) => `
export const ${toPascalCase(module.singular)}Events = {
  CREATED: "${module.singular}.created",
  UPDATED: "${module.singular}.updated",
  DELETED: "${module.singular}.deleted",
} as const;
`,
  },

  {
    suffix: "event-handler",
    content: (module) => `
export const handle${toPascalCase(module.singular)}Event = async (
  payload: unknown,
): Promise<void> => {
  // Process ${module.displayName} event.
  void payload;
};
`,
  },

  {
    suffix: "listener",
    content: (module) => `
export const ${module.singular}Listener = {
  register(): void {
    // Register event listeners.
  },
};
`,
  },

  {
    suffix: "publisher",
    content: (module) => `
export const ${module.singular}Publisher = {
  async publish(event: string, payload: unknown): Promise<void> {
    // Publish domain event.
    void event;
    void payload;
  },
};
`,
  },

  {
    suffix: "consumer",
    content: (module) => `
export const ${module.singular}Consumer = {
  async consume(payload: unknown): Promise<void> {
    // Consume incoming messages.
    void payload;
  },
};
`,
  },

  {
    suffix: "queue",
    content: (module) => `
export const ${module.singular}Queue = {
  async add(payload: unknown): Promise<void> {
    // Add job to queue.
    void payload;
  },
};
`,
  },

  {
    suffix: "worker",
    content: (module) => `
export const ${module.singular}Worker = {
  async process(payload: unknown): Promise<void> {
    // Process background job.
    void payload;
  },
};
`,
  },

  {
    suffix: "cron",
    content: (module) => `
export const ${module.singular}Cron = {
  start(): void {
    // Initialize scheduled tasks.
  },

  stop(): void {
    // Stop scheduled tasks.
  },
};
`,
  },

  {
    suffix: "scheduler",
    content: (module) => `
export const ${module.singular}Scheduler = {
  async schedule(): Promise<void> {
    // Schedule background jobs.
  },
};
`,
  },

  {
    suffix: "outbox",
    content: (module) => `
export interface ${toPascalCase(module.singular)}OutboxEvent {
  id: string;
  event: string;
  payload: unknown;
  createdAt: Date;
}
`,
  },

  {
    suffix: "lock",
    content: (module) => `
export const ${module.singular}Lock = {
  async acquire(_key: string): Promise<boolean> {
    return false;
  },

  async release(_key: string): Promise<void> {},
};
`,
  },

  // ==========================================
  // API
  // ==========================================

  {
    suffix: "route",
    content: (module) => `
import { Router } from "express";
import { get${toPascalCase(module.singular)}Controller } from "./${module.singular}.controller.js";

const router = Router();

router.get("/:id", get${toPascalCase(module.singular)}Controller);

export default router;
`,
  },

  {
    suffix: "swagger",
    content: (module) => `
export const ${module.singular}Swagger = {
  tags: ["${module.displayName}"],
};
`,
  },

  {
    suffix: "openapi",
    content: (module) => `
export const ${module.singular}OpenAPI = {
  tags: [
    {
      name: "${module.displayName}",
      description: "${module.displayName} API",
    },
  ],
};
`,
  },

  {
    suffix: "resolver",
    content: (module) => `
export const ${module.singular}Resolver = {
  Query: {},
  Mutation: {},
};
`,
  },

  {
    suffix: "graphql",
    content: (module) => `
export const ${module.singular}TypeDefs = \`
  type ${toPascalCase(module.singular)} {
    id: ID!
  }
\`;
`,
  },

  {
    suffix: "websocket",
    content: (module) => `
export const ${module.singular}WebSocket = {
  register(): void {
    // Register WebSocket handlers.
  },
};
`,
  },

  {
    suffix: "subscription",
    content: (module) => `
export const ${module.singular}Subscription = {
  subscribe(): void {
    // Register subscription handlers.
  },
};
`,
  },

  // ==========================================
  // CQRS
  // ==========================================

  {
    suffix: "command",
    content: (module) => `
export interface Create${toPascalCase(module.singular)}Command {
  // Command payload.
}
`,
  },

  {
    suffix: "query",
    content: (module) => `
export interface Get${toPascalCase(module.singular)}Query {
  id: string;
}
`,
  },

  {
    suffix: "handler",
    content: (module) => `
export const ${module.singular}Handler = {
  async execute(payload: unknown): Promise<void> {
    // Handle command or query.
    void payload;
  },
};
`,
  },

  // ==========================================
  // UTILITIES & ERRORS
  // ==========================================

  {
    suffix: "utils",
    content: (module) => `
export const normalize${toPascalCase(module.singular)}Id = (
  id: string,
): string => id.trim();
`,
  },

  {
    suffix: "helper",
    content: (module) => `
export const ${module.singular}Helper = {
  isValidId: (id: string): boolean => id.trim().length > 0,
};
`,
  },

  {
    suffix: "errors",
    content: (module) => `
export const ${toPascalCase(module.singular)}Errors = {
  NOT_FOUND: "${module.displayName} not found.",
  ALREADY_EXISTS: "${module.displayName} already exists.",
  INVALID_DATA: "Invalid ${module.displayName} data.",
} as const;
`,
  },

  {
    suffix: "exception",
    content: (module) => `
export class ${toPascalCase(module.singular)}Exception extends Error {
  constructor(message: string) {
    super(message);
    this.name = "${toPascalCase(module.singular)}Exception";
  }
}
`,
  },

  {
    suffix: "hook",
    content: (module) => `
export const ${module.singular}Hooks = {
  beforeCreate: async (): Promise<void> => {},
  afterCreate: async (): Promise<void> => {},
  beforeUpdate: async (): Promise<void> => {},
  afterUpdate: async (): Promise<void> => {},
};
`,
  },

  {
    suffix: "decorator",
    content: (module) => `
export const ${toPascalCase(module.singular)}Metadata = Symbol(
  "${module.singular}:metadata",
);
`,
  },

  {
    suffix: "interceptor",
    content: (module) => `
export const ${module.singular}Interceptor = {
  intercept<T>(value: T): T {
    return value;
  },
};
`,
  },

  {
    suffix: "rate-limit",
    content: (module) => `
export const ${module.singular}RateLimit = {
  windowMs: 60_000,
  maxRequests: 100,
} as const;
`,
  },

  {
    suffix: "health",
    content: (module) => `
export const ${module.singular}Health = {
  check: async (): Promise<boolean> => true,
};
`,
  },

  {
    suffix: "metrics",
    content: (module) => `
export const ${module.singular}Metrics = {
  recordRequest(): void {},
  recordError(): void {},
};
`,
  },

  {
    suffix: "audit",
    content: (module) => `
export const ${module.singular}Audit = {
  async record(action: string, actorId: string): Promise<void> {
    void action;
    void actorId;
  },
};
`,
  },

  {
    suffix: "logger",
    content: (module) => `
export const ${module.singular}Logger = {
  info(message: string): void {
    console.info("[${module.displayName}]", message);
  },

  error(message: string): void {
    console.error("[${module.displayName}]", message);
  },
};
`,
  },

  {
    suffix: "search",
    content: (module) => `
export const ${module.singular}Search = {
  async execute(query: string): Promise<unknown[]> {
    void query;
    return [];
  },
};
`,
  },

  {
    suffix: "filter",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Filter {
  search?: string;
  isActive?: boolean;
}
`,
  },

  {
    suffix: "pagination",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Pagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}
`,
  },

  {
    suffix: "sort",
    content: (module) => `
export interface ${toPascalCase(module.singular)}Sort {
  field: string;
  order: "asc" | "desc";
}
`,
  },

  {
    suffix: "upload",
    content: (module) => `
export const ${module.singular}Upload = {
  async handle(file: unknown): Promise<void> {
    void file;
  },
};
`,
  },

  {
    suffix: "notification",
    content: (module) => `
export const ${module.singular}Notification = {
  async send(message: string): Promise<void> {
    void message;
  },
};
`,
  },

  // ==========================================
  // TESTING & DATABASE
  // ==========================================

  {
    suffix: "factory",
    content: (module) => `
import type { ${toPascalCase(module.singular)} } from "./${module.singular}.interface.js";

export const create${toPascalCase(module.singular)}Factory = (
  overrides: Partial<${toPascalCase(module.singular)}> = {},
): ${toPascalCase(module.singular)} => ({
  id: "test-id",
  createdAt: new Date(),
  updatedAt: new Date(),
  ...overrides,
});
`,
  },

  {
    suffix: "mock",
    content: (module) => `
export const mock${toPascalCase(module.singular)} = {
  id: "mock-id",
  createdAt: new Date(),
  updatedAt: new Date(),
};
`,
  },

  {
    suffix: "fixture",
    content: (module) => `
export const ${module.singular}Fixtures = [];
`,
  },

  {
    suffix: "seed",
    content: (module) => `
export const seed${toPascalCase(module.singular)} = async (): Promise<void> => {
  // Add seed data.
};
`,
  },

  {
    suffix: "test",
    content: (module) => `
describe("${module.displayName} unit tests", () => {
  it("should be defined", () => {
    expect(true).toBe(true);
  });
});
`,
  },

  {
    suffix: "spec",
    content: (module) => `
describe("${module.displayName} integration tests", () => {
  it("should complete the integration workflow", async () => {
    expect(true).toBe(true);
  });
});
`,
  },

  // ==========================================
  // EXPORTS
  // ==========================================

  {
    suffix: "index",
    content: (module) => `
export { default as ${module.singular}Routes } from "./${module.singular}.route.js";
export { ${module.singular}Service } from "./${module.singular}.service.js";
export { ${module.singular}Repository } from "./${module.singular}.repository.js";
`,
  },
];
