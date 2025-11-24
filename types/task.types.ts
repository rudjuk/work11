export type Status = 'todo' | 'in-progress' | 'done';

export type Priority = 'low' | 'normal' | 'high';

export interface Task {
  id: string;
  title: string;
  description: string;
  createdAt: string;
  status: Status;
  priority: Priority;
  deadline: string | null;
}

export interface CreateTaskDto {
  title: string;
  description: string;
  status: Status;
  priority: Priority;
  deadline: string | null;
}

export interface UpdateTaskDto {
  title?: string;
  description?: string;
  status?: Status;
  priority?: Priority;
  deadline?: string | null;
}

export interface TaskQueryParams {
  createdAt?: string;
  status?: Status;
  priority?: Priority;
}

