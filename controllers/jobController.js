const jobModel = require("../models/jobModel");

exports.addJob = async (req, res) => {
  try {
    let {
      jobId,
      jobRole,
      jobDec,
      publishedDate,
      lastDate,
      salary,
      experience,
    } = req.body;

    let newJob = new jobModel({
      jobId,
      jobRole,
      jobDec,
      publishedDate,
      lastDate,
      salary,
      experience,
    });

    await newJob.save();

    res.status(201).json({ message: "Succesfully added", newJob });
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in server" });
  }
};

exports.getJobs = async (req, res) => {
  try {
    let allJobs = await jobModel.find();
    res.status(200).json(allJobs);
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong in th server" });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const { id } = req.params; // string

    const deletedJob = await jobModel.findByIdAndDelete(id);

    if (!deletedJob) {
      return res.status(404).json({ message: "Job not found" });
    }

    res.status(200).json({
      message: "Job deleted successfully",
      deletedJob,
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: "Server error" });
  }
};

