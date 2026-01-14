const multer = require("multer");

const storage = multer.diskStorage({
  destination: (req, file, call) => {
    call(null, "./uploads");
  },

  filename:(req,file,call)=>{
    let date= Date.now()
    call(null,`Bookstore-resume-${date}-${file.originalname}`)
  }
});

const fileFilter=(req,file,call)=>{
    if(file.mimetype== "application/pdf"){
        call(null,true)
    }else{
        call(null,false)
    }
}


const resumeMulterConfig= multer({storage,fileFilter})

module.exports= resumeMulterConfig