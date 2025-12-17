import { Router } from "express";
import { UpdateMetadataSchema } from "../../types";
import { prisma } from "@repo/db";
import { userMiddleware } from "../../middleware/user";

export const userRouter = Router();

userRouter.post("/metadata",userMiddleware, async (req,res)=>{
    const parsedData = UpdateMetadataSchema.safeParse(req.body);
    if(!parsedData){
        console.log("parsed data incorrect")
        res.status(400).json({message:"Validation failed"});
        return;
    }
    try{
        await prisma.user.update({
            where:{
                id:req.userId
            },
            data:{
                avatarId:parsedData.data?.avatarId
            }
        });
        res.status(200).json({
            message: "Metadata updated"
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Internal server error"
        });
    }
});

userRouter.get("/metadata/bulk",async (req,res)=>{
    const userIdString = (req.query.ids ?? "[]") as string;
    const userIds = (userIdString).slice(1,userIdString?.length-1).split(",");
    try{
       const metadata = await prisma.user.findMany({
        where:{
            id:{
                in:userIds
            }
        },
        select:{
            avatar:true,
            id:true
        }
       });
       res.status(200).json({
        "avatars":metadata.map((m:any)=>({
            userId:m.id,
            imageUrl:m.avatar?.imageUrl
        }))
       });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            "message":"Internal server error"
        });
    }
});