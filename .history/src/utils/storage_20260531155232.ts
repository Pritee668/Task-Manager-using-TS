export function saaveTostorage<T>(key: string, value: T): void {
	localStorage.setItem(key, JSON.stringify(value));
}

export function getFormStorage<T>(key: string): T | null {
	const item = localStorage.getItem(key);
	return item ? (JSON.parse(item) as T) : null;
}
