import { Task } from "../entities/Task";
import { TaskRepository } from "../../ports/output/TaskRepository";

export class ListTasks
{
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(userId: string): Promise<Task[]>
	{
		if (!userId || userId.trim() === "")
		{
			throw new Error("User ID is required.");
		}

		return this.taskRepository.findAllByUserId(userId);
	}
}