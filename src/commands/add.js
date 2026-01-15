import dayjs from "dayjs";
import { error, success } from "../utils/display.js";
import { STATUS } from "../config/constants.js";
import { addTask } from "../utils/storage.js";

export const addCommand = (program) => {
  program
    .command("add <title>")
    .description("Add a new task")
    .option("-p, --priority <level>", "Priority: low, medium, high", "medium")
    .option("-d, --due <date>", "Due date (YYYY-MM-DD or tomorrow)")
    .action((title, options) => {

      if (title.trim() === "" || title.length === 0) {
        error("Title cannot be empty.");
        return;
      }

      if (!["low", "medium", "high"].includes(options.priority)) {
        error("Invalid priority level. Choose from: low, medium, high.");
        return;
      }

      const task = {
        title: title.trim(),
        priority: options.priority,
        dueDate: options.due ? parseDueDate(options.due) : null,
        status: STATUS.PENDING,
        createdAt: new Date().toISOString(),
      }

      addTask(task);
      success(`Task "${task.title}" added successfully.`);
    });
};

/** Parses the due date input and returns a formatted date string.
 * @param {string} due - The due date input (e.g., "tomorrow", "2023-12-31").
 * @returns {string|null} The formatted due date string or null if invalid.
 */
const parseDueDate = (due) => {
  if (due === "tomorrow") {
    return dayjs().add(1, "day").format("YYYY-MM-DD");
  }
  if (due === "today") {
    return dayjs().format("YYYY-MM-DD");
  }
  if (due && dayjs(due).isValid()) {
    return dayjs(due).format("YYYY-MM-DD");
  }
  return null;
}