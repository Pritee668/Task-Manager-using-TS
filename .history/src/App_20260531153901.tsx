import { useState } from "react";
import TaskCard from "./components/TaskCard";
import { initialTasks } from "./data/tasks";
import type { Task } from "./types/task";

function App() {
	const [tasks, setTasks] = useState<Task[]>(initialTasks);
	function deleteTask(id: number): void {
		setTasks((prev) => prev.filter((task) => task.id !== id));
	}

	function toggleTask(id: number): void {
		setTasks((prev) =>
			prev.map((task) =>
				task.id === id ? { ...task, completed: !task.completed } : task,
			),
		);
	}
	return <div></div>;
}
