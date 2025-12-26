import mysql from "mysql2";
import type { Connection } from "mysql2";
import dotenv from "dotenv";
dotenv.config();


const connection:Connection=mysql.createConnection({
    host:process.env.DB_HOST||"localhost",
    user:process.env.DB_USER||"root",
    password:process.env.DB_PASSWORD||"",
     database:process.env.DB_NAME||"Manager",
     port: Number(process.env.DB_PORT),
});

connection.connect((err)=>{
    if(err){
           console.error("Error! Connection failed")
           process.exit(1)
    }
    console.log("Connection Sucessfull")

});

export default connection;