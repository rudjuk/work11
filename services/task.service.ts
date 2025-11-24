import { Task, CreateTaskDto, UpdateTaskDto, TaskQueryParams } from '../types/task.types.js';

class TaskService {
  private tasks: Task[] = [];

  getAllTasks(queryParams?: TaskQueryParams): Task[] {
    let filteredTasks = [...this.tasks];

    if (queryParams) {
      if (queryParams.createdAt) {
        filteredTasks = filteredTasks.filter(
          (task) => task.createdAt === queryParams.createdAt
        );
      }

      if (queryParams.status) {
        filteredTasks = filteredTasks.filter(
          (task) => task.status === queryParams.status
        );
      }

      if (queryParams.priority) {
        filteredTasks = filteredTasks.filter(
          (task) => task.priority === queryParams.priority
        );
      }
    }

    return filteredTasks;
  }

  getTaskById(id: string): Task | undefined {
    return this.tasks.find((task) => task.id === id);
  }

  createTask(createTaskDto: CreateTaskDto): Task {
    const newTask: Task = {
      id: this.generateId(),
      ...createTaskDto,
      createdAt: new Date().toISOString(),
    };

    this.tasks.push(newTask);
    return newTask;
  }

  updateTask(id: string, updateTaskDto: UpdateTaskDto): Task | undefined {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      return undefined;
    }

    this.tasks[taskIndex] = {
      ...this.tasks[taskIndex],
      ...updateTaskDto,
    };

    return this.tasks[taskIndex];
  }

  deleteTask(id: string): boolean {
    const taskIndex = this.tasks.findIndex((task) => task.id === id);

    if (taskIndex === -1) {
      return false;
    }

    this.tasks.splice(taskIndex, 1);
    return true;
  }

  private generateId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substring(2);
  }
}

export const taskService = new TaskService();

