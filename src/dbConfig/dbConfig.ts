import mongoose from 'mongoose';

export const connectToDB = async () => {
    try {
        await mongoose.connect(process.env.MONGODB_URL!);
        const connection = mongoose.connection;
        connection.on("connected", () => {
            console.log("MongoDB connected");
        });
        connection.on("error", (error: any) => {
            console.log(error);
        });
    } catch (error: any) {
        console.log(error);
    }
};