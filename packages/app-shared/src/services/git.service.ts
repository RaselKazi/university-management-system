import { simpleGit } from "simple-git";

const git = simpleGit({
  config: [],
  allowEnvironment: ["GIT_AUTHOR_DATE", "GIT_COMMITTER_DATE"],
});
export interface CommitResult {
  success: boolean;
  hash: string;
  message: string;
}

export interface GitRepositoryStatus {
  branch: string;
  isClean: boolean;
  stagedFiles: string[];
  modifiedFiles: string[];
  untrackedFiles: string[];
  ahead: number;
  behind: number;
}

export const getRepositoryStatus = async (): Promise<GitRepositoryStatus> => {
  const isRepository = await git.checkIsRepo();

  if (!isRepository) {
    throw new Error("Current directory is not a Git repository.");
  }

  const status = await git.status();

  if (!status.current) {
    throw new Error("Unable to determine current Git branch.");
  }

  return {
    branch: status.current,
    isClean: status.isClean(),
    stagedFiles: status.staged,
    modifiedFiles: status.modified,
    untrackedFiles: status.not_added,
    ahead: status.ahead,
    behind: status.behind,
  };
};

const COMMIT_MESSAGE_PATTERN =
  /^(feat|fix|docs|style|refactor|perf|test|build|ci|chore|revert)(\([a-z0-9._/-]+\))?!?: .{1,100}$/;

export const createCommit = async (
  files: string[],
  message: string,
  pvsDate?: string,
): Promise<CommitResult> => {
  // 1. Validate inputs.
  if (!files.length) {
    throw new Error("At least one file must be specified.");
  }

  if (!message.trim() || !COMMIT_MESSAGE_PATTERN.test(message)) {
    throw new Error(`Invalid Conventional Commit message: ${message}`);
  }

  // 2. Validate repository.
  const isRepository = await git.checkIsRepo();

  if (!isRepository) {
    throw new Error("Current directory is not a Git repository.");
  }

  // 3. Check existing staged changes.
  const initialStatus = await git.status();

  if (initialStatus.staged.length > 0) {
    throw new Error(
      "Commit aborted: existing staged changes must be reviewed first.",
    );
  }

  // 4. Prevent duplicate recent commit messages.
  // const recentHistory = await git.log({ maxCount: 4 });

  // const duplicate = recentHistory.all.some(
  //   (commit) => commit.message === message,
  // );

  // if (duplicate) {
  //   throw new Error(`Duplicate commit message detected: ${message}`);
  // }

  // 5. Stage explicitly selected files.
  await git.add(files);

  // 6. Verify staged changes.
  const status = await git.status();

  if (status.staged.length === 0) {
    throw new Error("No staged changes available to commit.");
  }

  // 7. Create commit.

  await git.add(files);

  const result = await git
    .env(
      pvsDate
        ? {
            GIT_AUTHOR_DATE: pvsDate,
            GIT_COMMITTER_DATE: pvsDate,
          }
        : {},
    )
    .commit(message);

  // 8. Return structured result.
  return {
    success: true,
    hash: result.commit,
    message,
  };
};

export interface CommitHistoryEntry {
  hash: string;
  date: string;
  message: string;
  author: string;
}

export const getRecentCommits = async (
  count = 10,
): Promise<CommitHistoryEntry[]> => {
  if (!Number.isInteger(count) || count < 1 || count > 100) {
    throw new Error("Commit count must be between 1 and 100.");
  }

  const isRepository = await git.checkIsRepo();

  if (!isRepository) {
    throw new Error("Current directory is not a Git repository.");
  }

  const history = await git.log({ maxCount: count });

  return history.all.map((commit) => ({
    hash: commit.hash,
    date: commit.date,
    message: commit.message,
    author: commit.author_name,
  }));
};
