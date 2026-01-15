import chalk from "chalk";
import { getAllTasks } from "../utils/storage.js";

export const statsCommand = (program) => {
  program
    .command("stats")
    .description("Show statistics of tasks")
    .action(() => {
      const tasks = getAllTasks();
      const total = tasks.length;
      const completed = tasks.filter((t) => t.status === STATUS.COMPLETED).length;
      const pending = total - completed;
      const lowPriority = tasks.filter((t) => t.priority === 'low').length;
      const mediumPriority = tasks.filter((t) => t.priority === 'medium').length;
      const highPriority = tasks.filter((t) => t.priority === 'high').length;
      const completedPercentage = total === 0 ? 0 : ((completed / total) * 100).toFixed(2);

      console.info(chalk.cyan('\nTask Statistics:\n'));
      console.info(`Total Tasks       : ${total}`);
      console.info(`Completed Tasks   : ${completed}`);
      console.info(`Pending Tasks     : ${pending}`);
      console.info(`Low Priority      : ${lowPriority}`);
      console.info(`Medium Priority   : ${mediumPriority}`);
      console.info(`High Priority     : ${highPriority}`);
      console.info(`Completion Rate   : ${completedPercentage}%\n`);
    } );
}