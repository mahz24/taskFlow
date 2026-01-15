// tests/storage.test.js
import {
  addTask,
  getAllTasks,
  deleteTask,
  updateTask,
  getTaskById,
} from "../src/utils/storage.js";

describe("Storage Module", () => {
  test("should add a task and return it with an id", () => {
    const task = addTask({ title: "Test task", priority: "high" });

    expect(task).toHaveProperty("id");
    expect(task.title).toBe("Test task");
    expect(task.priority).toBe("high");
  });

  test("should get all tasks as an array", () => {
    const tasks = getAllTasks();

    expect(Array.isArray(tasks)).toBe(true);
  });

  test("should find a task by id", () => {
    const task = addTask({ title: "Find me", priority: "low" });
    const found = getTaskById(task.id);

    expect(found).not.toBeNull();
    expect(found.title).toBe("Find me");
  });

  test("should update a task", () => {
    const task = addTask({ title: "Update me", priority: "medium" });
    const updated = updateTask(task.id, { priority: "high" });

    expect(updated.priority).toBe("high");
  });

  test("should delete a task", () => {
    const task = addTask({ title: "Delete me", priority: "low" });
    const deleted = deleteTask(task.id);

    expect(Array.isArray(deleted)).toBe(true);
    expect(getTaskById(task.id)).toBeUndefined();
  });
});
