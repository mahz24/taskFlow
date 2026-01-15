import { STATUS } from "../config/constants.js";
import { error, success } from "../utils/display.js";
import { getTaskById, updateTask } from "../utils/storage.js";

export const completeCommand = (program) => {
  program
    .command("complete <id>")
    .description("Mark a task as completed")
    .action((id) => {
      const taskId = parseInt(id, 10);
      try {
        const task = getTaskById(taskId);

        if (!task) {
          error(`Task with id ${taskId} not found`);
        }

        const updatedTask = updateTask(taskId, { status: STATUS.COMPLETED });

        success(`Task "${updatedTask.title}" marked as completed.`);
      } catch (err) {
        error(err.message);
      }
    });
};
