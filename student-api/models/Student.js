const mongoose = require("mongoose");

const Student = mongoose.model("Student", {
    name: String,
    rollNo: Number,
    branch: String,
    age: Number
});

module.exports = Student;