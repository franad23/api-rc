import mongoose from "mongoose";
import { MONGO_URI } from "./envVariables.js";

function connectDB() {
    try {
        mongoose.connect(MONGO_URI);
        console.log('DB Conectada OK')
    } catch (error) {
        console.log(`Error al conectar DB ${error.message}`)
    }
}

export {
    connectDB,
}