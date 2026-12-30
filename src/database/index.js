import mongoose from "mongoose";
import { DB_NAME } from "../constant.js";

const connectDB = async () => {
    try {
        const connectionInstance = await mongoose.connect(
            `${process.env.MONGODB_URL}/${DB_NAME}`,
            { serverSelectionTimeoutMS: 10000 }
        )
        console.log(`\n MONGODB Connected Successfully!! DB Host:${connectionInstance.connection.host}`);
    
    } catch (error) {
        console.error("MONGODB connection error", error)
        process.exit(1)
    }
}

export default connectDB