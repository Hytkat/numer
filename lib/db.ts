import mongoose, { mongo } from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!

if(!MONGODB_URI){
    throw new Error("MONGODB_URI is not defined in the environment variables");
}

let cached = global.mongoose

if(!cached){
    cached = global.mongoose = {connection: null, promise: null};
}

export async function connectToDB(){
    if(cached.connection){
        return cached.connection;
    }
    if(!cached.promise){
        // const opts = {
        //     bufferCommands: true,
        //     maxPoolSize: 
        // }

        cached.promise = mongoose
        .connect(MONGODB_URI,{})
        .then(() => mongoose.connection)
    }
   try {
    cached.connection = await cached.promise;
   } catch (error) {
     cached.promise = null
     throw error;
   }

   return cached.connection;
}

