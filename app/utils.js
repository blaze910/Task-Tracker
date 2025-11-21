export function loadTasks() {
  if (typeof window === 'undefined') return [];
  const saved = localStorage.getItem('tasks');
  return saved ? JSON.parse(saved) : [];
}

export function saveTasks(tasks) {
  if (typeof window === 'undefined') return;
  localStorage.setItem('tasks', JSON.stringify(tasks));
}
