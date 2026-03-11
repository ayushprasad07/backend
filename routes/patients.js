const express = require("express");
const router = express.Router();
const Patient = require("../models/Patients");

// Get all patients data

router.get("/", async (req, res) => {
    try {
        const patients = await Patient.find();

        if(!patients){
            return res.status(404).send({
                sussess : "false",
                message : "No patients found"
            });
        }

        if(patients.length === 0){
            return res.status(404).send({
                sussess : "false",
                message : "No patients found"
            });
        }

        return res.status(200).send({
            sussess : "true",
            message : "Patients found",
            data : patients
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
})

router.post("/", async(req, res)=>{
    try {

        const {
            fullName,
            email,
            phoneNumber,
            age,
            disease,
            doctorAsigned,
            status
        } = req.body;

        if(!fullName || !email || !phoneNumber || !age || !disease || !doctorAsigned || !status){
            return res.status(400).send({
                sussess : "false",
                message : "All fields are required"
            });
        }

        const patient = new Patient({
            fullName,
            email,
            phoneNumber,
            age,
            disease,
            doctorAsigned,
            status
        });

        await patient.save();
        return res.status(200).send({
            sussess : "true",
            message : "Patient added successfully",
            data : patient
        });
        
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
} )

// /search?name=xyz

router.get("/search", async (req, res) => {
    try {
        const {name} = req.query;

        if(!name){
            return res.status(400).send({
                sussess : "false",
                message : "Name is required"
            });
        }

        const patients = await Patient.find({
            fullName : {
                $regex : name,
                $options : "i"
            }
        });

        if(patients.length === 0){
            return res.status(404).send({
                sussess : "false",
                message : "No patients found"
            });
        }

        return res.status(200).send({
            sussess : "true",
            message : "Patients found",
            data : patients
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
})

// Get patients by :id

router.get("/:id", async (req, res) => {
    try {
        const id = req.params.id;

        if(!id){
            return res.status(400).send({
                sussess : "false",
                message : "Id is required"
            });
        }

        const patient = await Patient.findById(id);

        if(!patient){
            return res.status(404).send({
                sussess : "false",
                message : "Patient not found"
            });
        }

        return res.status(200).send({
            sussess : "true",
            message : "Patient found",
            data : patient
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
})

//update patients by details /:id

router.put("/:id", async (req, res) => {
    try {

        const id = req.params.id;

        if(!id){
            return res.status(400).send({
                sussess : "false",
                message : "Id is required"
            });
        }

        const patient = await Patient.findByIdAndUpdate({
            _id : id
        },{
            $set : req.body
        },{
            new : true
        });

        if(!patient){
            return res.status(404).send({
                sussess : "false",
                message : "Patient not found"
            });
        }

        
        return res.status(200).send({
            sussess : "true",
            message : "Patient updated successfully",
            data : patient
        });

    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
})

// delete patient by id

router.delete("/:id", async (req, res) => {
    try {
        const {id} = req.params;

        if(!id){
            return res.status(400).send({
                sussess : "false",
                message : "Id is required"
            });
        }

        const patient = await Patient.findByIdAndDelete(id);

        if(!patient){
            return res.status(404).send({
                sussess : "false",
                message : "Patient not found"
            });
        }

        return res.status(200).send({
            sussess : "true",
            message : "Patient deleted successfully",
            data : patient
        });
    } catch (error) {
        console.log(error);
        return res.status(500).send({
            sussess : "false",
            message : "Error in getting patients"
        });
    }
})


module.exports = router;