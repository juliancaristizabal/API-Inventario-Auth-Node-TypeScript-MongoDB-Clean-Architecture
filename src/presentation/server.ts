import express, { Application } from "express";
import { envs } from "../config/dotenvs.plugin";
import { MongoDataBase } from "../infrastructure/database/mongo";
import router from "./routes/router";


export class Server {
    private app: Application;

    constructor() {
        this.app = express();
        this.middlewares();
        this.routes();
        this.connectDb();
    };

    middlewares() {
        this.app.use(express.json());
        this.app.use(express.urlencoded({ extended: true }));
    };

    routes() {
        this.app.use('/', router);
    };

    private async connectDb() {
        try {
            await MongoDataBase.connect({
                mongoUrl: envs.MONGO_URL,
                dbName: envs.MONGO_DB_NAME,
            });
        } catch (error) {
            console.log(error);
        };
    };

    async start() {
        const PORT = envs.PORT || 3000;
        this.app.listen(PORT, () => {
            console.log(`Server running on port ${PORT}`);
        });
    };
};
