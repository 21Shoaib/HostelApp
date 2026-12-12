import express from "express";
import cors from "cors";
import helmet from "helmet";
import morgan from "morgan";



const app = express();

//Security Middleware
app.use(helmet())

//Enable Cors
app.use(cors())

//Parse incoming json
app.use(express.json())

//Log incoming request
// app.use(morgan())

//Helth check api
app.get("/api/health", (req, res) => {
    res.status(200).json({
        success: true,
        message: "HostelApp Backend is running!"
    })
});

export default app;