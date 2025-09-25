export enum JwtExpiry {
    ONE_HOUR = "1h",
    ONE_DAY = "1d",
    SEVEN_DAYS = "7d",
}

export abstract class JwtService {
    abstract sign(
        payload: Record<string, any>,
        expiresIn: JwtExpiry | number,
    ): string
    abstract verify<T>(token: string): T;
}  