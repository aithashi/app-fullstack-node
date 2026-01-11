export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

const BASE_URL = 'http://localhost:4000';

export const getTasks = async (): Promise<Task[]> => {
  const res = await fetch(`${BASE_URL}/tasks`);
  if (!res.ok) throw new Error('Failed to fetch tasks');
  return res.json();
};

export const createTask = async (title: string): Promise<Task> => {
  const res = await fetch(`${BASE_URL}/tasks`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ title }),
  });

  if (!res.ok) throw new Error('Failed to create task');
  return res.json();
};
