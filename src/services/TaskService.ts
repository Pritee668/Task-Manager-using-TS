import type { Task } from "../types/task";

export class TaskService {
	static countCompleted(tasks: Task[]): number {
		return tasks.filter((task) => task.completed).length;
	}
	static countPending(tasks: Task[]): number {
		return tasks.filter((task) => !task.completed).length;
	}
}
