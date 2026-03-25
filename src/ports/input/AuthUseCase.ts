import { User } from "../../domain/entities/User";
import { LoginDTO, RegisterDTO } from "../../shared/dtos/AuthDTO";

export interface ILoginUseCase
{
	execute(credentials: LoginDTO): Promise<User>;
}

export interface IRegisterUseCase
{
	execute(data: RegisterDTO): Promise<User>;
}