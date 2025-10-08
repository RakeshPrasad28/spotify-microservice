import express from "express";
import dotenv from "dotenv";
import mongoose from "mongoose";
import userRoutes from "./route.js";
import cors from "cors";
dotenv.config();
const connectDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URI, {
            dbName: "Spotify",
        });
        console.log("MongoDb is connected Successfully");
    }
    catch (error) {
        console.log(error);
    }
};
const app = express();
app.use(cors());
app.use(express.json());
const port = process.env.PORT || 5000;
app.use("/api/v1", userRoutes);
app.get("/", (req, res) => {
    res.send("Server is working");
});
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
    connectDB();
});
//# sourceMappingURL=index.js.map