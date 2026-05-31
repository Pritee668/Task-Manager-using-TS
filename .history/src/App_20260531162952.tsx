import { useState } from "react";
import TaskCard from "./components/TaskCard";
import { initialTasks } from "./data/tasks";
import type { Task } from "./types/task";
import TaskForm from "./components/TaskForm";
import { useEffect } from "react";
import { saaveTostorage, getFormStorage } from "./utils/storage";
import type { FilterType } from "./types/filter";
import { TaskService } from "./services/TaskService";

function App() {
	const savedTasks = getFormStorage<Task[]>("tasks");

	const [tasks, setTasks] = useState<Task[]>(savedTasks ?? initialTasks);
	const [filter, setFilter] = useState<FilterType>("all");

	const filteredTasks = tasks.filter((task) => {
		if (filter === "all") return true;
		if (filter === "completed") return task.completed;
		if (filter === "pending") return !task.completed;
		return true;
	});
	function deleteTask(id: number): void {
		setTasks((prev) => prev.filter((task) => task.id !== id));
	}

	function addTask(task: Task): void {
		setTasks((prev) => [...prev, task]);
	}

	function toggleTask(id: number): void {
		setTasks((prev) =>
			prev.map((task) =>
				task.id === id ? { ...task, completed: !task.completed } : task,
			),
		);
	}
	useEffect(() => {
		saaveTostorage("tasks", tasks);
	}, [tasks]);
	return (
		<div className="app-container">
			<h1>Smart Task Manager</h1>
			<TaskForm onAdd={addTask} />
			<div className="stats">
				<p>
					Completed:
					{TaskService.countCompleted(tasks)}
				</p>

				<p>
					Pending:
					{TaskService.countPending(tasks)}
				</p>
			</div>
			<div className="filter-buttons">
				<button onClick={() => setFilter("all")}>All</button>

				<button onClick={() => setFilter("completed")}>Completed</button>

				<button onClick={() => setFilter("pending")}>Pending</button>
			</div>
<div className="task-list">
				{filteredTasks.length === 0 ? (
					<div className="empty-message">No tasks found</div>
				) : (
					filteredTasks.map((task) => (
						<TaskCard
							key={task.id}
							task={task}
							onDelete={deleteTask}
							onToggle={toggleTask}
						/>
					))
				)}
			</div>
		</div>
	);

export default App;
