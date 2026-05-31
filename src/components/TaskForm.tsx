import { useState } from "react";
import type { Priority, Task } from "../types/task";

interface TaskFormProps {
	onAdd(task: Task): void;
}

function TaskForm({ onAdd }: TaskFormProps) {
	const [title, setTitle] = useState<string>("");
	const [priority, setPriority] = useState<Priority>("medium");
	function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
		event.preventDefault();
		const newTask: Task = {
			id: Date.now(),
			title,
			completed: false,
			priority,
			status: "pending",
			createdAt: new Date(),
		};
		onAdd(newTask);
		setTitle("");
	}
	return (
		<form onSubmit={handleSubmit}>
			<input
				type="text"
				value={title}
				onChange={(e) => setTitle(e.target.value)}
				placeholder="Task title"
			/>
			<select
				value={priority}
				onChange={(e) => setPriority(e.target.value as Priority)}>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="high">High</option>
			</select>
			<button type="submit">Add Task</button>
		</form>
	);
}
export default TaskForm;
