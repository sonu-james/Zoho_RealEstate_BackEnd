const mongoose =
require("mongoose");

const schema =
new mongoose.Schema({

 name:String,

 email:String,

 phone:String,

 property:String,

 status:{

 type:String,

 default:"new"

 }

});

module.exports =
mongoose.model(
"Lead",
schema
);