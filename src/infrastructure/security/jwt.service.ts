import { envs } from '../../config/dotenvs.plugin'
import jwt, { SignOptions } from 'jsonwebtoken'
import { JwtExpiry, JwtService } from '../../interface/security/jwt.service';

export class JwtServiceImpl implements JwtService {
    private readonly secret: string;

    constructor(){
        this.secret = envs.JWT_SECRET;
        if(!this.secret){
            throw new Error(`JWT_SECRET is not defined in environment variables`);
        }
    }

    sign(payload: Record<string, any>, expiresIn: JwtExpiry | number = JwtExpiry.ONE_HOUR): string {
        try {            
            const options: SignOptions = { expiresIn };
            const token = jwt.sign(payload, this.secret, options );
            return token;
        } catch (error: any) {
            throw new Error(`Failed to sign JWT: ${error.message ?? error}`);
        }
    }

    verify<T>(token: string): T {
        try {
            return jwt.verify(token, this.secret) as T;
        } catch (error) {
            throw new Error("Invalid or expired token");
        }
    }
}
