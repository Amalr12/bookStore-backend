//import express
const express=require("express")

const userController = require("./Controller/userController")
// const jwtMiddleware=require("./middleware/jwtMiddleware")
const { patientBookingController, getPatientBookingController, approvePatientsController, getBookingStatusController } = require("./Controller/patientController")

//create router class - create instance
const routes=new express.Router()


//set path to user register
routes.post("/register",userController.registerController)

//set path to user login
routes.post("/login",userController.loginController)

//add patient
routes.post("/book-patient",patientBookingController)

//------------------user-------------------

//get booking patients
routes.get("/booking-patients",getPatientBookingController)

//approve patients by admin
routes.put("/approve-patients/:id",approvePatientsController)

//get bookingstatus
routes.get("/booking-status",getBookingStatusController)

//export
module.exports=routes