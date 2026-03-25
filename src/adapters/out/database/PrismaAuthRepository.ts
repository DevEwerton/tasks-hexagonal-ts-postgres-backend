import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import prisma from "./prismaClient";
import { User } from "../../../domain/entities/User";
import { AuthRepository } from "../../../ports/output/AuthRepository";
import { ConflictError, UnauthorizedError } from "../../../shared/errors/HttpErrors";
import { LoginDTO, RegisterDTO, AuthResponseDTO } from "../../../shared/dtos/AuthDTO";

export class PrismaAuthRepository implements AuthRepository
{
	async login(credentials: LoginDTO): Promise<AuthResponseDTO>
	{
		const user = await prisma.user.findUnique({
			where: { USR_EMAIL: credentials.email },
		});

		if (!user) { throw new UnauthorizedError("Invalid email or password."); }

		const passwordMatch = await bcrypt.compare(credentials.password, user.USR_PASSWORD);
		if (!passwordMatch) { throw new UnauthorizedError("Invalid email or password."); }

		const token = jwt.sign(
			{ userId: user.USR_ID },
			process.env.JWT_SECRET as string,
			{ expiresIn: "1d" }
		);

		return {
			token,
			user:
			{
				id: user.USR_ID,
				name: user.USR_NAME,
				email: user.USR_EMAIL,
				createdAt: user.USR_CREATED_AT,
				updatedAt: user.USR_UPDATED_AT,
			},
		};
	}

	async register(data: RegisterDTO): Promise<User>
	{
		const existingUser = await prisma.user.findUnique({
			where: { USR_EMAIL: data.email },
		});

		if (existingUser) { throw new ConflictError("Email already in use."); }

		const hashedPassword = await bcrypt.hash(data.password, 10);

		return prisma.user.create({
			data:
			{
				USR_NAME: data.name,
				USR_EMAIL: data.email,
				USR_PASSWORD: hashedPassword,
			},
		});
	}

	async logout(userId: string): Promise<void>
	{
		await prisma.user.findUniqueOrThrow({
			where: { USR_ID: userId },
		});
	}
}