import { Router } from "express";
import { adminMiddleware } from "../../middleware/admin";
import { CreateAvatarSchema, CreateElementSchema, CreateMapSchema, UpdateElementSchema} from "../../types";
import { prisma } from "@repo/db";
export const adminRouter = Router();


adminRouter.post("/element",adminMiddleware, async (req,res)=>{
    const parsedData = CreateElementSchema.safeParse(req.body);
    if(!parsedData.success){
        res.status(400).json({
            message:"Invalid input"
        });
        return;
    }
    try{
        const element = await prisma.element.create({
           data:{
            imageUrl:parsedData.data?.imageUrl,
            height:parsedData.data?.height,
            width:parsedData.data?.width,
            static:parsedData.data?.static
           }
        });
        res.status(200).json({
            id:element.id
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"Internal Server Error"
        });
    }
});


adminRouter.put("/element/:elementId",adminMiddleware, async (req,res)=>{
    const parsedData = UpdateElementSchema.safeParse(req.body);

    if(!parsedData.success){
        res.status(400).json({
            message:"Invalid input"
        });
        return;
    }
    try{
        await prisma.element.update({
            where:{
                id:req.params.elementId
            },
            data:{
                imageUrl:parsedData.data?.imageUrl
            }
        });
        res.json({message: "Element updated"});
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"Internal Server Error"
        });
    }
});


adminRouter.post("/avatar",adminMiddleware, async (req,res)=>{
    const parsedData = CreateAvatarSchema.safeParse(req.body);
    if(!parsedData.success){
        res.status(400).json({
            message:"Invalid input"
        });
        return;
    }
    try{
        const avatar = await prisma.avatar.create({
            data:{
               name:parsedData.data.name,
               imageUrl:parsedData.data.imageUrl 
            }
        });
        res.status(200).json({
            avatarId: avatar.id
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"Internal Server Error"
        });
    }
});


adminRouter.post("/map",adminMiddleware, async (req,res)=>{
    const parsedData = CreateMapSchema.safeParse(req.body);
    if(!parsedData.success){
        res.status(400).json({
            message:"Invalid input"
        });
        return;
    }
    try{
        const map = await prisma.map.create({
           data:{
                name:parsedData.data.name,
                thumbnail:parsedData.data.thumbnail,
                height:parseInt(parsedData.data.dimensions.split("x")[0]),
                width:parseInt(parsedData.data.dimensions.split("x")[1]),
                mapElements:{
                    create: parsedData.data.defaultElements.map((e:any)=>({
                        elementId: e.elementId,
                        x: e.x,
                        y: e.y
                    }))
                }
           }
        });
        res.status(200).json({
            id:map.id
        });
    }
    catch(error){
        console.log(error);
        res.status(400).json({
            message:"Internal Server Error"
        });
    }
});