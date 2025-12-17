import jwt from "jsonwebtoken";
import { JWT_PASSWORD } from "../config";
import { NextFunction,Request,Response } from "express";

export const userMiddleware = (req:Request,res:Response,next:NextFunction)=>{
    const header = req.headers["authorization"];
    const token = header?.split(" ")[1];
    console.log(req.route.path);
    console.log(token);
    if(!token){
        res.status(403).json({
            "message":"Unauthorized Acesss"
        });
        return;
    }
    try{
        const decoded = jwt.verify(token,JWT_PASSWORD) as {role:string,userId:string};
        if(!decoded){
            res.status(403).json({
                "message":"Unauthorized Acesss"
            });
            return;
        }
        req.userId = decoded.userId;
        next();
    }
    catch(error){
        console.log(error);
        res.status(401).json({message: "Unauthorized"})
        return
    }
}