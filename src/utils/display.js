import chalk from 'chalk';
import Table from 'cli-table3';
import { PRIORITY_COLORS } from '../config/constants.js';

const { green, red, blue, yellow } = chalk;

/**
 *  Shows a success message in green color.
**/
export const success = (message) => {
  console.log(green("✓ " + message));
}

/** 
 *  Shows an error message in red color.
**/
export const error = (message) => {
  console.log(red("✗ " + message));
}

/**
 * Shows an info message in blue color.
**/
export const info = (message) => {
  console.log(blue("ℹ " + message));
}

/** Displays tasks in a formatted table.
 * @param {Array} tasks - An array of task objects to be displayed.
 */
export const showTasksTable = (tasks) => {
  if (tasks.length === 0) {
    console.log(yellow("No tasks found."));
    return;
  }

  const table = new Table({
    head: ['ID', 'Title', 'Priority', 'Status', 'Due Date'],
    colWidths: [20, 30, 15, 15, 20],
  });

  tasks.forEach( t => {
    const priorityColor = PRIORITY_COLORS[t.priority] || 'white';
    table.push([
      t.id,
      t.title,
      chalk[priorityColor](t.priority),
      t.status,
      t.dueDate || 'N/A',
    ]);
  });

  console.log(table.toString());
}
