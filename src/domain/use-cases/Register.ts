import { User } from "../entities/User";
import { RegisterDTO } from "../../shared/dtos/AuthDTO";
import { AuthRepository } from "../../ports/output/AuthRepository";

export class Register
{
	constructor(private readonly authRepository: AuthRepository) {}

	async execute(data: RegisterDTO): Promise<User>
	{
		if (!data.name || !data.name.trim())
		{
			throw new Error("Name is required.");
		}

		if (!data.email || !data.email.trim())
		{
			throw new Error("Email is required.");
		}

		if (!data.email.includes("@"))
		{
			throw new Error("Invalid email.");
		}

		if (!data.password || !data.password.trim())
		{
			throw new Error("Password is required.");
		}

		if (data.password.length < 6)
		{
			throw new Error("Password must be at least 6 characters.");
		}

		return this.authRepository.register(data);
	}
}