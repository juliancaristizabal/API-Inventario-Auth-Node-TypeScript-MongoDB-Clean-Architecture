import 'dotenv/config'
import * as env from 'env-var';

export const envs = {
    PORT: env.get('PORT').required().asIntPositive(),


    // // jwt
    JWT_SECRET: env.get('JWT_SECRET').required().asString(),
    JWT_EXPIRES_IN: env.get('JWT_EXPIRES_IN').required().asString(),

    // // Mongo DB
    MONGO_URL: env.get('MONGO_URL').required().asString(),
    MONGO_DB_NAME: env.get('MONGO_DB_NAME').required().asString(),
    MONGO_USER: env.get('MONGO_USER').required().asString(),
    MONGO_PASS: env.get('MONGO_PASS').required().asString(),
};