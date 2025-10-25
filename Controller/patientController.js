const patients = require("../model/patientModel")
//  const jwt=require("jsonwebtoken")
exports.patientBookingController = async (req, res) => {
    console.log(`Inside controller`);
    //  res.status(200).json("request recieved")
    //  console.log("req body",req.body);


    const { fullName, email, phone, blood, age, sex, date, department, doctor, time,status } = req.body
    console.log(fullName, email, phone, blood, age, sex, date, department, doctor, time,status);

    //  console.log(req.file);

    //  console.log(req.payload);

    try {
        const newPatient = await patients({
            fullName, email, phone, blood, age, sex, date, department, doctor, time,status
        })
        await newPatient.save()
        res.status(200).json(newPatient)

    } catch (error) {
        res.status(500).json(error)
    }
}

//get all booking patients

exports.getPatientBookingController = async (req, res) => {
    try {
        const getAllBookings = await patients.find()
        res.status(200).json(getAllBookings)
    } catch (error) {
        res.status(500).json(error)
    }
}

//approve patients booking

exports.approvePatientsController=async(req,res)=>{
    const{id}=req.params
    try {
        const approvePatient=await patients.findByIdAndUpdate({_id:id},{status:"Approved"},{new:true})
        res.status(200).json(approvePatient)

    } catch (error) {
        res.status(500).json(error)
    }
}

exports.getBookingStatusController=async(req,res)=>{
   try {
     const getBookingUpdate=await patients.find()
     res.status(200).json(getBookingUpdate)
   } catch (error) {
    res.status(500).json(error)
   }
}