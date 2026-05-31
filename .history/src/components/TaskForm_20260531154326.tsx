import { useState } from "react";
import type { Priority, Task } from "../types/task";

interface TaskFormProps {
	onAdd(task: Task): void;
}

function Taskform({ onAdd }: TaskFormProps) {
	const [title, setTitle] = useState<string>("");
	const [priority, setPriority] = useState<Priority>("medium");
}
