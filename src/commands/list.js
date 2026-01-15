import { STATUS } from "../config/constants.js";
import { showTasksTable } from "../utils/display.js";
import { getAllTasks } from "../utils/storage.js";

export const listCommand = (program) => {
  program
    .command("list")
    .alias("ls")
    .description("List all tasks")
    .option(
      "-f, --filter <status>",
      "Filter tasks by status (pending, completed)"
    )
    .option(
      "-p, --priority <level>",
      "Filter tasks by priority (low, medium, high)"
    )
    .action((options) => {
      let tasks = getAllTasks();

      if (options.filter) {
        const statusFilter = options.filter.toLowerCase();

        if (!STATUS.values.includes(statusFilter)) {
          error("Invalid status filter. Choose from: pending, completed.");
          return;
        }

        tasks = tasks.filter((t) => t.status === statusFilter);
      }

      if (options.priority) {
        const priorityFilter = options.priority.toLowerCase();

        if (!["low", "medium", "high"].includes(priorityFilter)) {
          error("Invalid priority filter. Choose from: low, medium, high.");
          return;
        }

        tasks = tasks.filter((t) => t.priority === priorityFilter);
      }

      showTasksTable(tasks);
    });
};
