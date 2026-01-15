import chalk from "chalk";
import { program } from "commander";
import { addCommand } from "./commands/add.js";
import { listCommand } from "./commands/list.js";
import { completeCommand } from "./commands/complete.js";
import { deleteCommand } from "./commands/delete.js";
import { statsCommand } from "./commands/stats.js";

// CLI configuration
program
  .name("taskflow")
  .description(chalk.cyan("🚀 TaskFlow - CLI Task Manager"))
  .version("1.0.0");

// Register commands
addCommand(program);
listCommand(program);
completeCommand(program);
deleteCommand(program);
statsCommand(program);

// If no command is provided, show help
if(process.argv.length === 2) {
  program.help();
} 

program.parse(process.argv);