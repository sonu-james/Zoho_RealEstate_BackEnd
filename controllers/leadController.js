const Lead =
require("../models/Lead");


exports.createLead =
async(req,res)=>{

 try{

 const lead =
 await Lead.create(
   req.body
 );

 res.status(201)
 .json({

 success:true,

 lead

 });

 }
 catch(error){

 res.status(500)
 .json({

 message:
 error.message

 });

 }

};