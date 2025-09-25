import { MongoUserDataSource } from "../../infrastructure/datasource/mongo-user.datasource";
import { BcryptHasher } from "../../infrastructure/security/bcrypt.hasher";
import { JwtServiceImpl } from "../../infrastructure/security/jwt.service";
import { LoginUserUseCase } from "../use-cases/user/login-user.usecase";
import { RegisterUserUseCase } from "../use-cases/user/register-user.usecase";

export class UserUseCaseFactory {

    private static userRepository = new MongoUserDataSource();
    private static hasher = new BcryptHasher();
    private static jwtService = new JwtServiceImpl();

    static createRegisterUserUseCase(): RegisterUserUseCase {
        return new RegisterUserUseCase(
            this.userRepository,
            this.hasher,
            this.jwtService
        );
    };

    static createLoginUserUseCase(): LoginUserUseCase {
        return new LoginUserUseCase(
            this.userRepository,
            this.hasher,
            this.jwtService
        );
    };
};