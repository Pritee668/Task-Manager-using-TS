import type { Task } from "../types/task";

export const initialTasks: Task[] = [
	{
		id: 1,
		title: "Learn Typescript",
		description: "Study Interfaces",
		completed: false,
		priority: "high",
		status: "pending",
		createdAt: new Date(),
	},
];
