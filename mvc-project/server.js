import express from 'express';
import cors from 'cors';
import {sql,connectDB}  from './config/db.js';
import authRoutes from "./routes/auth.routes.js";
import cookieParser from "cookie-parser";


const app = express();
app.use(cookieParser());
app.use(
cors({

origin:
"http://localhost:5173",

credentials:true

}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.use("/auth",authRoutes);


app.listen(3000, async () => {
    console.log('Server running on port 3000');

    await connectDB();
});