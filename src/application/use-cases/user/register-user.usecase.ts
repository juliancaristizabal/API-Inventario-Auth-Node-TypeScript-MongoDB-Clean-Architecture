import { envs } from "../../../config/dotenvs.plugin";
import { UserEntity } from "../../../domain/entities/user.entity";
import { UserRepository } from "../../../domain/repository/user.repository";
import { JwtExpiry, JwtService } from "../../../interface/security/jwt.service";
import { PasswordHasher } from "../../../interface/security/password-hasher.service";


interface RegisterUserDto {
    name: string;
    lastName: string;
    email: string;
    password: string;
}

interface RegisterUserResponse {
    user: Omit<UserEntity, "password">;
    accessToken: string;
}

export class RegisterUserUseCase {
    private readonly expiresIn = envs.JWT_EXPIRES_IN;

    constructor(
        private readonly userRepository: UserRepository,
        private readonly hasher: PasswordHasher,
        private readonly jwtService: JwtService
    ){}

    async execute(data: RegisterUserDto): Promise<RegisterUserResponse> {

        const existingUser = await this.userRepository.findByEmail(data.email);

        if(existingUser) {
            throw new Error("Email already registered")
        };

        const hashedPassword = await this.hasher.hash(data.password);

        const newUser = new UserEntity({
            name: data.name,
            lastName: data.lastName,
            email: data.email,
            password: hashedPassword,
        });

        const createdUser = await this.userRepository.create(newUser);

        const accessToken = this.jwtService.sign(
            { userId: createdUser.id, email: createdUser.email },
            JwtExpiry.ONE_DAY
        );

        const { password, ...userWithoutPassword } = createdUser;

        return {
            user: userWithoutPassword,
            accessToken,
        }
    }
}
