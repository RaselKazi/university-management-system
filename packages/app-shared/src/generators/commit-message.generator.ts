import { COMMIT_MESSAGES } from "../data/commit-messages.js";

type CommitType = keyof typeof COMMIT_MESSAGES;

const COMMIT_TYPES = Object.keys(COMMIT_MESSAGES) as CommitType[];

export const generateCommitMessage = (): string => {
  const randomType =
    COMMIT_TYPES[Math.floor(Math.random() * COMMIT_TYPES.length)];

  if (!randomType) {
    throw new Error("No commit categories available.");
  }

  const messages = COMMIT_MESSAGES[randomType];

  const message = messages[Math.floor(Math.random() * messages.length)];

  if (!message) {
    throw new Error(`No messages available for ${randomType}.`);
  }

  return message;
};
