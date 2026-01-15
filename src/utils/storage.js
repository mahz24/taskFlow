import Conf from "conf";

const config = new Conf({ projectName: "taskflow-cli" });

/**
 * Retrieves all tasks from the configuration storage.
 * @returns {Array} An array of task objects.
 */
export const getAllTasks = () => {
  return config.get("tasks", []);
};

/**
 * Saves the provided array of tasks to the configuration storage.
 * @param {Array} tasks - An array of task objects to be saved.
 */
export const saveTasks = (tasks) => {
  config.set("tasks", tasks);
}

/**
 * Adds a new task to the configuration storage.
 * @param {Object} task - The task object to be added.
 * @returns {Object} The added task object with an assigned ID.
 */
export const addTask = (task) => {
  const tasks = config.get("tasks", []);
  const idTask = Date.now();
  task.id = idTask;
  tasks.push(task);
  config.set("tasks", tasks);
  return task;
}

/** * Updates an existing task in the configuration storage.
 * @param {number} id - The ID of the task to be updated.
 * @param {Object} updates - An object containing the fields to be updated.
 * @returns {Object} The updated task object.
 * @throws Will throw an error if the task with the specified ID is not found.
 */
export const updateTask = (id, updates) => {
  const tasks = config.get("tasks", []);
  const taskIndex = tasks.findIndex((t) => t.id === id);
  if (taskIndex === -1) {
    throw new Error(`Task with id ${id} not found`);
  }
  tasks[taskIndex] = { ...tasks[taskIndex], ...updates };
  config.set("tasks", tasks);
  return tasks[taskIndex];
}

/** * Deletes a task from the configuration storage.
 * @param {number} id - The ID of the task to be deleted.
 */
export const deleteTask = (id) => {
  const tasks = config.get("tasks", []);
  const filteredTasks = tasks.filter((t) => t.id !== id);
  config.set("tasks", filteredTasks);
  return filteredTasks
}

/** * Retrieves a task by its ID from the configuration storage.
 * @param {number} id - The ID of the task to be retrieved.
 * @returns {Object|undefined} The task object if found, otherwise undefined.
 */
export const getTaskById = (id) => {
  const tasks = config.get("tasks", []);
  return tasks.find((t) => t.id === id);
}


