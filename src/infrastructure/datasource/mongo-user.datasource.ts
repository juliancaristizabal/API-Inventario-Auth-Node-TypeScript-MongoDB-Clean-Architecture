import { UserEntity } from "../../domain/entities/user.entity";
import { UserRepository } from "../../domain/repository/user.repository";
import { UserModel } from '../database/mongo/models/user.model';

export class MongoUserDataSource implements UserRepository {

    private mapToEntity(user: any): UserEntity {
        return new UserEntity({
            id: user.id,
            name: user.name,
            lastName: user.lastName,
            email: user.email,
            password: user.password,
            createdAt: user.createdAt,
            updatedAt: user.updatedAt
        })
    }

    async create(user: UserEntity): Promise<UserEntity> {
        try {
            const createdUser = await UserModel.create(user);
            return this.mapToEntity(createdUser);
        } catch (error: any) {
            if (error.code === 11000) {
                throw new Error('Email already in use');
            }
            throw new Error(`Error creating user: ${error.message}`);
        }
    }

    async findByEmail(email: string): Promise<UserEntity | null> {
        try {
            const user = await UserModel.findOne({ email });
            return user ? this.mapToEntity(user) : null;
        } catch (error: any) {
            throw new Error(`Error finding user by email: ${error.message}`);
        }
    }
    
    async findById(id: string): Promise<UserEntity | null> {
        try {
            const user = await UserModel.findById(id);
            return user ? this.mapToEntity(user): null;
        } catch (error:any) {
            throw new Error(`Error finding user by id: ${error.message}`);
        }
    }
}