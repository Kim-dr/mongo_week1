const {mongoose} = require('../db'); //importing mongoose from db.js file
const {Schema} = mongoose; // importing schema from mongoose

const taskSchema = new Schema({
    title: String,
    status: {type: String, enum: ["todo", "in_progress", "done"], default: "todo"},
    owner: String
}, {timestamps: true});

const Task = mongoose.model('Task', taskSchema); //creating model

module.exports = {Task}; //exporting model
