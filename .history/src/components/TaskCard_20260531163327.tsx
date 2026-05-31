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
			<p>{task.description}</p>
			<p>Priority:{task.priority}</p>
			<div className="filter-buttons">
				<button onClick={() => onToggle(task.id)}>Toggle</button>
				<button onClick={() => onDelete(task.id)}>Delete</button>
			</div>
		</div>
	);
}

export default TaskCard;
