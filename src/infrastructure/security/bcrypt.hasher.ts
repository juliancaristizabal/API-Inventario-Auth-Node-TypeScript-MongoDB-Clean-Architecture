import bcrypt from 'bcrypt'
import { PasswordHasher } from '../../interface/security/password-hasher.service';

export class BcryptHasher implements PasswordHasher {
    constructor(
        private readonly rounds = 10
    ) { }

    async hash(password: string): Promise<string> {
        try {
            if (!password) throw new Error("Password is required to hash");
            const hashed = await bcrypt.hash(password, this.rounds);
            return hashed;
        } catch (error: any) {
            throw new Error(`Failed to hash password: ${error.message ?? error}`)
        }
    }

    async compare(password: string, hash: string): Promise<boolean> {
        try {
            if (!password || !hash) return false;
            return await bcrypt.compare(password, hash);
        } catch (error: any) {
            throw new Error(`Failed to compare password: ${error.message ?? error}`)
        }
    }
}