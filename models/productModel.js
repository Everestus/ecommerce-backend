
import mongoose from "mongoose";
const productSchema =new mongoose.Schema(
    {
        name: {type:String,required:true},
        description: {type: String, required:true},
        price: { type: Number, required: true},
        image: { type: String, default: ""}, //image will be stored in the muller
        brand: {type: String},
        category:{type:String},
        countInStock:{type: Number,default:0},
        rating: {type:Number, default:0},
        numReviews: {type: Number, default:0},
        reviews: [
            {
                name:{ type: String},
                rating:{type: Number},
                comment:{type: String},
                user:{type:mongoose.Schema.Types.ObjectId,ref:"User"}
            }
        ],
        user:{
            type:mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        }

    },
    { timestamps:true}

);

const Product= mongoose.model("product", productSchema);
export default Product;