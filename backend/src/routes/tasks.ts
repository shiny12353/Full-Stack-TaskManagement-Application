import db from "../db.js";
import {Router} from "express";
import type {Response,Request} from "express";

const router=Router();


router.get("/",(req: Request,res:Response)=>{
    db.query("SELECT * FROM tasks",(err,results)=>{
        if(err) return res.status(500).json({error:err.message});
        res.json(results);
    })
});


router.post("/",(req: Request,res:Response)=>{

    const {taskname,description,status,priority}=req.body;
    db.query("Insert into tasks (taskname,description,status,priority) values(?,?,?,?)",[
        taskname,
        description || null,
        status || "pending",
        priority || "medium"
    ],
    (err,result:any)=>{
        if(err){
            return res.status(500).json({error:err.message});
         }


         const insertedId=result.insertedId;

         db.query("Select * from tasks where id=?",
            [insertedId],
            (err2,result:any[])=>{
                  if(err2){
                     return res.status(500).json({error:err2.message});
                  }     

                 res.status(201).json(result[0]);
            }
         )
    }
  )
})


export default router;