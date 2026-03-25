import { Task } from "../entities/Task";
import { CreateTaskDTO } from "../../shared/dtos/TaskDTO";
import { TaskRepository } from "../../ports/output/TaskRepository";

export class CreateTask
{
	constructor(private readonly taskRepository: TaskRepository) {}

	async execute(data: CreateTaskDTO): Promise<Task>
	{
		if (!data.TSK_TITLE || data.TSK_TITLE.trim() === "")
		{
			throw new Error("Task title is required.");
		}

		return this.taskRepository.save(data);
	}
}