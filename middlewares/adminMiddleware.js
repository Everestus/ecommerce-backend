
//here we are checking if the user is an admin
export const adminOnly = (req, res, next)=>{
    if (req.user && req.user.role === "admin"){
        next(); //allow access
    }else {
        res.status(403).json({message:"Not authorized as admin"});
    }
};