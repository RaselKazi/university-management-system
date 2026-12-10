import {
  createCommit,
  getRecentCommits,
  getRepositoryStatus,
} from "./packages/app-shared/src/services/git.service.js";
import { generateRandomFile } from "./packages/app-shared/src/generators/file.generator";
import { generateRandomDates } from "./packages/app-shared/src/generators/date.generator";
import { generateCommitMessage } from "./packages/app-shared/src/generators/commit-message.generator";
import { logger } from "./packages/app-shared/src/utils/logger.js";

const COMMIT_BATCH_SIZE = 100;
const RECENT_COMMIT_LIMIT = 1;

const executeCommitBatch = async (): Promise<void> => {
  const dates = generateRandomDates(COMMIT_BATCH_SIZE);

  for (const date of dates) {
    const file = await generateRandomFile();
    const message = generateCommitMessage();
    console.log(
      `Creating commit for file: ${file.filePath} with message: "${message}" and date: ${date}`,
    );

    const result = await createCommit([file.filePath], message, date);

    logger.success("Commit created successfully.", {
      message: result.message,
    });
  }
};

const main = async (): Promise<void> => {
  logger.info("Dev Forge Activity Engine started.");

  const status = await getRepositoryStatus();

  logger.info("Repository status retrieved.", {
    branch: status.branch,
    isClean: status.isClean,
  });

  await executeCommitBatch();

  const commits = await getRecentCommits(RECENT_COMMIT_LIMIT);

  logger.success("Activity execution completed.", {
    totalCommits: commits.length,
  });
};

main().catch((error: unknown) => {
  logger.error("Activity execution failed.", {
    error: error instanceof Error ? error.message : String(error),
  });
  process.exitCode = 1;
});
