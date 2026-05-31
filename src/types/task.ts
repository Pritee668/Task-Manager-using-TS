export type Priority = "low" | "medium" | "high";

export type TaskStatus = "pending" | "completed";

export interface Task {
	readonly id: number;
	title: string;
	description?: string;
	completed: boolean;
	priority: Priority;
	status: TaskStatus;
	createdAt: Date;
}
