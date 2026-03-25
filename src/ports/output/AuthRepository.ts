import { User } from "../../domain/entities/User";
import { LoginDTO, RegisterDTO, AuthResponseDTO } from "../../shared/dtos/AuthDTO";

export interface AuthRepository
{
	login(credentials: LoginDTO): Promise<AuthResponseDTO>;
	register(data: RegisterDTO): Promise<User>;
	logout(userId: string): Promise<void>;
}