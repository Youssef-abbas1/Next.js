import mongoose from "mongoose";

export async function dbConnect() {
    try {
   await mongoose.connect(`${process.env.DB_URL}/NextApp`, {
     serverSelectionTimeoutMS: 5000, // Timeout after 5s instead of 30s
     socketTimeoutMS: 45000, // Close sockets after 45s of inactivity
     bufferCommands: false, // Disable mongoose buffering
     bufferMaxEntries: 0, // Disable mongoose buffering
   });
   console.log("DB Connected Successfully!");
 } catch (error) {
   console.log("DB Connected Failed",error);
   throw error; // Re-throw to handle in calling code
 }
}