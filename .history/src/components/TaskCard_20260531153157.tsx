import type { Task } from "../types/task";

interface TaskCardProps {
	task: Task;
	onDelete(id: number): void;
	onToggle(id: number): void;
}

function TaskCard({ task, onDelete, onToggle }: TaskCardProps) {
	return (
		<div>
			<h3>{task.title}</h3>
		</div>
	);
}
