import { UserEntity } from "../../../domain/entities/user.entity";
import { UserRepository } from "../../../domain/repository/user.repository";
import { JwtExpiry, JwtService } from "../../../interface/security/jwt.service";
import { PasswordHasher } from "../../../interface/security/password-hasher.service";

interface LoginUserDto {
    email: string;
    password: string;
};

interface LoginUserResponseData {
    user: Omit<UserEntity, "password">;
    accessToken: string;
}

interface LoginUserResponse {
    data: LoginUserResponseData;
    message: string;
};

export class LoginUserUseCase {
    constructor(
        private readonly userRepository: UserRepository,
        private readonly hasher: PasswordHasher,
        private readonly jwtService: JwtService
    ) { }

    async execute(data: LoginUserDto): Promise<LoginUserResponse> {
        
        const user = await this.userRepository.findByEmail(data.email);
        if(!user) throw new Error("Invalid credentials");

        // validar contraseña
        const isValidPassword = await this.hasher.compare(data.password, user.password)
        if(!isValidPassword) throw new Error("Invalid credentials");

        // generar token
        const accessToken = this.jwtService.sign(
            { userId: user.id, email: user.email },
            JwtExpiry.ONE_DAY
        );

        const { password, ...userWithoutPassword } = user;

        return {
            data: {
                user: userWithoutPassword,
                accessToken,
            },
            message: "Login succesful"
        }
    }
}