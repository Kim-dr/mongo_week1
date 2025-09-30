//connection file - this file will help us connect with mongoDB database

const mongoose = require('mongoose') //Commonjs - Default one
 
// import mongoose from 'mongoose' //ES Module - modern and fun one - used with react since it comes with it 

require('dotenv').config(); //to use env variables

async function connectDB(){
    await mongoose.connect(process.env.MONGODBATLAS_URI)
    console.log("Connected to MongoDB");
}

module.exports = {connectDB, mongoose};