import User from "../models/userModel.js";
//import user from "../models/userModel.js";
import generateToken from "../utils/generateToken.js";
import user from "../utils/generateToken.js";

//Registring a user

export const registerUser =async (req, res)=>{
    const {username, email, password}=req.body;
 // If any field is missing, return a 400 Bad Request response
    if (!username || !email||!password){
        return res.status(400).json({message:"please provide all field"});
    }

    //lets check if the email is already in use.
    //We prevent duplicate accounts by ensuring emails are unique.

    const userExist=await User.findOne({email});
    if (userExist){
        return res.status(400).json({message:"User already exist"});
    }

    //now proceed to create the user in DB with hash password

    const user = await User.create({username,email,password});
    /*Because we wrote the userSchema.pre("save") hook in userModel.js,
the password gets hashed before saving*/
if (user){
    generateToken(res,user._id);
//once done responde with the userdata excluding the password.
res.status(200).json({
    _id:user._id,
    username:user.username,
    email:user.email,
    role:user.role,
});
}else {
    res.status(400).json({message:"invalide user data"});
}
};

//login Users

export const loginUser =async(req,res)=>{
    const {email,password}=req.body;
    //here we find the user in the DB
    const user= await User.findOne({email});
    if (user && (await user.matchPassword(password))){ //this uses bcrypt to compare
        generateToken(res,user._id);
        //then proceed to return user info
        res.json({
            _id:user._id,
            username:user.username,
            email:user.email,
            role:user.role,
        });
    }else {
        res.status(404).json({message:"Invalid email or password"});
    }
};

//Logout Users
export const LogoutUser = (req,res)=>{
    //first lets overide the token cokie with an emty value
    res.cookie("token","",{httpOnly:true,expires:new Date(0)}); //httponly ensure that the browser dont read the cookie
    res.json({message:"logged out succesfully"});
};