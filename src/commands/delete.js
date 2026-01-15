import { error, success } from "../utils/display.js";
import { deleteTask, getTaskById } from "../utils/storage.js";

export const deleteCommand = (program) => {
  program
    .command("delete <id>")
    .description("Delete a task by its ID")
    .action((id) => {
      const taskId = parseInt(id, 10);
      try {
        const task = getTaskById(taskId);

        if (!task) {
          error(`Task with id ${taskId} not found`);
        }

        deleteTask(taskId);

        success(`Task "${task.title}" deleted successfully.`);
      } catch (err) {
        error(err.message);
      }
    });
};