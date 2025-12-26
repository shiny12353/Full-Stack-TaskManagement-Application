import db from "./db.js";
import dotenv from "dotenv";
import express from "express"
import cors from "cors"
import taskroutes from "./routes/tasks.js";


dotenv.config();

const app=express();
const port=Number(process.env.PORT) || 3000;
app.use(cors());
app.use(express.json())

app.get("/",(req,res)=> res.send("Backend is running successfully"));


app.use("/tasks", taskroutes);

app.listen(port,()=>{
    console.log(`Server running at http://localhost:${port}`);   
});


console.log("Testing ")