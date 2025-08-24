import jwt from "jsonwebtoken";
//import { useId } from "react";
const generateToken = (res,userId)=>{
    //jwt token that expires in 30days
    const token = jwt.sign({id:userId},process.env.JWT_SECRET,{
expiresIn: "30d",
    });
    res.cookie("token", token,{
        httpOnly:true,
        secure: process.env.NODE_ENV ==="production",
        sameSite: "strict",
        maxAge:30*24*60*1000

    });

};
export default generateToken;