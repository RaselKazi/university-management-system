import moment from "moment";

const DATE_RANGE_DAYS = 250;

export const generateRandomDate = (): string => {
  const randomDays = Math.floor(Math.random() * DATE_RANGE_DAYS);
  const randomMinutes = Math.floor(Math.random() * 1440);

  return moment()
    .subtract(randomDays, "days")
    .startOf("day")
    .add(randomMinutes, "minutes")
    .format("YYYY-MM-DDTHH:mm:ssZ");
};

export const generateRandomDates = (count: number): string[] => {
  if (!Number.isInteger(count) || count < 0) {
    throw new Error("Count must be a non-negative integer.");
  }

  return Array.from({ length: count }, () => generateRandomDate()).sort();
};
