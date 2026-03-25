import { TaskRepository } from "../../ports/output/TaskRepository";

export class DeleteTask
{
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(id: string, userId: string): Promise<void>
	{
		if (!id || id.trim() === "")
		{
			throw new Error("Task ID is required.");
		}

		if (!userId || userId.trim() === "")
		{
			throw new Error("User ID is required.");
		}

		await this.taskRepository.delete(id, userId);
	}
}