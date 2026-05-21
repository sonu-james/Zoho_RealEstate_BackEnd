const express =
require("express");

const router =
express.Router();

const {

createLead

}=require(

"../controllers/leadController"

);


router.post(

"/create",

createLead

);


module.exports =
router;