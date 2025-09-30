const {mongoose} = require('../db'); //importing mongoose from db.js file
const {Schema} = mongoose; // importing schema from mongoose

const userSchema = new Schema({
    name: String,
    email: { type: String, required: true, unique: true},
    role: {type: String, default: "user"}
}, {timestamps: true});

const User = mongoose.model('User', userSchema); //creating model

module.exports = {User}; //exporting model
//user model file - this file will help us create user model