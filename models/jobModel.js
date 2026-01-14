const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobId: {
      type: String,
      required: true,
      unique: true,
    },
    jobRole: {
      type: String,
      required: true,
    },
    jobDec: {
      type: String,
      required: true,
    },
    publishedDate: {
      type: String,
      required: true,
    },
    lastDate: {
      type: String,
      required: true,
    },
    salary: {
      type: String,
      required: true,
    },
    experience: {
      type: String,
      required: true,
    },
  }
 
);

module.exports = mongoose.model("Jobs", jobSchema);
