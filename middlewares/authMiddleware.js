import jwt from "jsonwebtoken";
import User from "../models/userModel.js";

export const protect = async (req , res, next)=>{
    let token;
    //lets read tokem from the cookie
    token = req.cookies.token;
    if (!token) {
        return res.status(401).json({message: "not authorized, no token"});
    }

    try {
        //lets first verify the token
        const decoded =jwt.verify(token,process.env.JWT_SECRET);
        // lest find user without password
        req.user = await User.findById(decoded.id).select("-password");

        if(!req.user){
            return res.status(401).json({message:"User not found"});
        }
        next();

    } catch(error){
        console.error(error);
        res.status(401).json({message:"Not authorized. Token dailed"});
    }
    
    
};

