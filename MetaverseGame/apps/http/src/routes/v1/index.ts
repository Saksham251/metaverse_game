import { Router } from "express";
import { userRouter } from "./user";
import { spaceRouter } from "./space";
import { adminRouter } from "./admin";
import { SignupSchema,SigninSchema } from "../../types";
import { JWT_PASSWORD } from "../../config";
import {hash,compare} from "../../scrypt";
import { prisma } from "@repo/db";
import jwt from "jsonwebtoken";
export const router = Router();



router.post("/signup",async (req,res)=>{
    console.log("Inside Signup");
    const parsedData = SignupSchema.safeParse(req.body);
    if(!parsedData.success){
        console.log("parsed data incorrect")
        res.status(400).json({message:"Validation failed"});
        return;
    }
    const hashedPassword = await hash(parsedData.data.password);
    try{
        const user = await prisma.user.create({
            data:{
                username:parsedData.data.username,
                password:hashedPassword!,
                role:parsedData.data.type==="admin"?"Admin":"User",
            }
        });
        res.status(200).json({
            userId:user.id
        });
    }
    catch(error){
        console.log("error thrown")
        console.log(error);
        res.status(400).json({message: "User already exists"})
    }
});


router.post("/signin",async (req,res)=>{
    console.log("Inside Signin");
    const parsedData = SigninSchema.safeParse(req.body);
    if(!parsedData.success){
        console.log("parsed data incorrect")
        res.status(403).json({message:"Validation failed"});
        return;
    }
    try{
        const user = await prisma.user.findUnique({
            where:{
                username:parsedData.data.username
            }
        });
        if(!user){
            res.status(403).json({
                message:"Incorrect Username- Please Signup First"
            });
            return;
        }
        const passwordMatch = await compare(parsedData.data.password,user.password);
        if(!passwordMatch){
            res.status(403).json({
                message:"Incorrect Username- Please Signup First"
            });
            return;
        }
        const token = jwt.sign({
            userId:user.id,
            role:user.role
        },JWT_PASSWORD);

        res.status(200).json({
            token
        });
    }
    catch(error){
        res.status(400).json({message: "Internal server error"})
    }
});


router.get("/elements",async (req,res)=>{
    const elements = await prisma.element.findMany();
    try{
        if(elements){
            res.status(200).json({
                elements : elements.map((e:any)=>({
                    id:e.id,
                    imageUrl:e.imageUrl,
                    height:e.height,
                    width:e.width,
                    static:e.static
                }))
            });
        }
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Error in fetching the elements"
        });
    }
});


router.get("/avatars",async (req,res)=>{
    const avatars = await prisma.avatar.findMany();
    try{
        if(avatars){
            res.status(200).json({avatars: avatars.map((x:any) => ({
                id: x.id,
                imageUrl: x.imageUrl,
                name: x.name
            }))});
            return;
        }
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Error in fetching the avatars"
        });
    }

});
router.use("/user", userRouter)
router.use("/space", spaceRouter)
router.use("/admin", adminRouter)