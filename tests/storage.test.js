import { addTask, getAllTasks } from "../src/utils/storage.js";

describe("Storage", () => {
  test("should add a test", () => {
    const task = addTask({ title: "Test task", priority: "high" });
    expect(task).toHaveProperty("id");
    expect(task.title).toBe("Test task");
  });

  test("should get all tasks", () => {
    const tasks = getAllTasks();
    expect(Array.isArray(tasks)).toBe(true);
  });
});
