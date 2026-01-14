const applicationModel = require("../models/applicationModel");

exports.ApplyJob = async (req, res) => {
  try {
    let { fullName, phoneNumber, email, jobId, jobTitle } = req.body;
    let resume = req.file.filename;
    let existingapplication = await applicationModel.findOne({ email, jobId });
    if (existingapplication) {
      res.status(409).json({ message: "Application already submitted" });
    } else {
      let newApplication = new applicationModel({
        fullName,
        email,
        phoneNumber,
        jobId,
        jobTitle,
        resume,
      });
      await newApplication.save()
      res.status(201).json({message:"Success fully added data",newApplication})
    }
  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Something went wrong" });
  }
};

exports.getAllApplications= async(req,res)=>{
    try {
        let allApplications= await applicationModel.find()
        res.status(200).json({message:"data fetched",allApplications})
    } catch (error) {
       console.log(error)
       res.status(500).json({message:"something went wrong"})
    }
}
