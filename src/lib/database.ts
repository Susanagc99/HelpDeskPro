import mongoose from "mongoose";

const dbConnection = async () => {
    try {
        const mongodbAtlas = process.env.MONGODB_URI || "";
        
        if (!mongodbAtlas) {
            throw new Error("MONGODB_URI is not defined in environment variables");
        }

        // Avoid multiple connections
        if (mongoose.connection.readyState >= 1) {
            return;
        }

        await mongoose.connect(mongodbAtlas);
        console.log('✅ MongoDB connected successfully');

    } catch (error) {
        console.error('❌ Error connecting to MongoDB:', error);
        throw new Error("Database error - Contact administrator");
    }
};

export default dbConnection;

