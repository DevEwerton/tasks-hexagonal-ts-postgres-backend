import { Task } from "../entities/Task";
import { TaskRepository } from "../../ports/output/TaskRepository";

export class ToggleTask
{
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(id: string, userId: string): Promise<Task>
	{
		if (!id || id.trim() === "")
		{
			throw new Error("Task ID is required.");
		}

		if (!userId || userId.trim() === "")
		{
			throw new Error("User ID is required.");
		}

		return this.taskRepository.toggle(id, userId);
	}
}