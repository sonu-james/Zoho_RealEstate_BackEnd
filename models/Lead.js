const mongoose =
require("mongoose");

const leadSchema =
new mongoose.Schema({

 name:{
   type:String,
   required:true
 },

 email:{
   type:String,
   required:true
 },

 phone:{
   type:String
 },

 property:{
   type:String
 },
  message: {
      type: String,
      trim: true,
    },

 status:{
   type:String,
   default:"new",
   enum: [
    "new",
    "contacted",
    "qualified",
    "site_visit",
    "closed",
    "lost"
  ]
 }


},
{
 timestamps:true
});

module.exports =
mongoose.model(
"Lead",
leadSchema
);