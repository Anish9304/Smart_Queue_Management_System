import express from "express";
import dotenv from "dotenv";
import connectDB from "./config/db.js";
import userRoutes from "./routes/user.routes.js"
import tokenRoutes from "./routes/token.routes.js"
dotenv.config();
connectDB();

const app = express();
app.use(express.json());
app.use("/api/user",userRoutes)
app.use("/api/token",tokenRoutes)

app.listen(process.env.PORT,()=>{
    console.log(`Server started at port ${process.env.PORT}`);
})