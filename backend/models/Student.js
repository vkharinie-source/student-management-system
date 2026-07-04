const mongoose = require("mongoose");

const studentSchema = new mongoose.Schema({
  name: String,
  roll_no: String,
  dob: String,
  mobile_no: String,
  quota: String,
  community_no: String
});

module.exports = mongoose.model("Student", studentSchema);
