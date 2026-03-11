const mongoose = require("mongoose");
require("dotenv").config();

const dbConnect=()=>{
    try {
        const MONGO_URI = process.env.MONGO_URI;
        if(!MONGO_URI){
            throw new Error ("MONGO_URI is not defined");
        }
        mongoose.connect(MONGO_URI);

        console.log("Connected to the mongoose database");
    } catch (error) {
        console.log(error);
        throw new Error ("Error connecting to the mongoose database");
    }
}

module.exports = dbConnect;