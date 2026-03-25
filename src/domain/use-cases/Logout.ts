import { AuthRepository } from "../../ports/output/AuthRepository";

export class Logout
{
	constructor(private authRepository: AuthRepository) {}

	async execute(userId: string): Promise<void>
	{
		if (!userId || !userId.trim())
		{
			throw new Error("userId not provided.");
		}

		await this.authRepository.logout(userId);
	}
}