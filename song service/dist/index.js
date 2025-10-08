import express from "express";
import dotenv from "dotenv";
dotenv.config();
import songRoutes from "./route.js";
import redis from "redis";
import cors from "cors";
export const redisClient = redis.createClient({
    password: process.env.REDIS_PASS,
    socket: {
        host: "redis-19763.crce182.ap-south-1-1.ec2.redns.redis-cloud.com",
        port: 19763,
    },
});
redisClient
    .connect()
    .then(() => console.log("redis is connected"))
    .catch((err) => console.log(err));
const app = express();
app.use(cors());
const port = process.env.PORT;
app.use("/api/v1", songRoutes);
app.listen(port, () => {
    console.log(`server is listening on ${port}`);
});
//# sourceMappingURL=index.js.map