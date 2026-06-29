import mangoose from "mongoose";

const connectDB = async () =>{
    try{
        const conn =await mangoose.connect(process.env.MANGO_URL)
        console.log("MongoDB Connected");
    } catch (error){
        console.log(`Error: ${error.message}`);
        process.exit(1);
    }
    };
    
export default connectDB;