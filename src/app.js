import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import router from "./routes/main/main.routes.js";
import http from "http";
import mongoose from "mongoose";
import expressSession from "express-session";
import path from "path";
import { fileURLToPath } from "url";
import { dirname } from "path";
import morgan from "morgan";
import logger from "./utils/logger.js";
import passport from "passport";
const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export class App {
    constructor() {
        dotenv.config();
        this.app = express({ limit: '100mb' });
        this.http = new http.Server(this.app);
        this.PORT = process.env.PORT || 8000;
        this.initMiddleware();
        this.connectToMongoDB();
        this.initRoutes();
    }

    initMiddleware() {
        this.app.use(
            expressSession({
                secret: process.env.SESSION_SECRET || "your-secret-key",
                resave: false,
                saveUninitialized: true,
                cookie: { secure: false }
            })
        );
        this.app.use(morgan("dev"));
        this.app.use((err, req, res, next) => {
            logger.error(`${err.status || 500} - ${err.message} - ${req.originalUrl} - ${req.method} - ${req.ip}`);
            res.status(err.status || 500).json({ error: err.message });
        });
        this.app.use(cors());
        this.app.use(express.json());
        this.app.use(passport.initialize());
        this.app.use(passport.session());
    }

    connectToMongoDB() {
        const db = process.env.MONGODB_URI;
        mongoose
            .connect(db)
            .then((result) => {
                console.log("Database connected successfully");
            })
            .catch((err) => {
                console.log("An error starting database occurred");
            });
    }

    initRoutes() {
        const publicPath = path.join(__dirname, "..", "public");
        this.app.use(express.static(publicPath));
        this.app.use("/", router);
    }

    createServer() {
        this.http.listen(this.PORT, () => {
            console.log("Server started at port 8000");
        });
    }
}

const appInstance = new App();
export default appInstance.app;