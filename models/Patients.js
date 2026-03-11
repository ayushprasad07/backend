const mongoose = require("mongoose");

const patientsSchema = new  mongoose.Schema({
    fullName : {
        type : String,
        required : true
    },
    email:{
        type : String,
        required : true,
        unique : true
    },
    phoneNumber:{
        type : String,
        required : true,
        unique : true
    },
    age :{
        type : Number,
        required : true
    },
    disease:{
        type : String,
        required : true
    },
    doctorAsigned:{
        type : String,
        required : true
    },
    status:{
        type : String,
        required : true,
        enum: ["Active", "Discharged"],
        default : "Active"
    }
})

const Patients = mongoose.model("Patients", patientsSchema);
module.exports = Patients;