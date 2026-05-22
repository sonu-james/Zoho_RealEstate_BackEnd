const express =
require("express");

const router =
express.Router();


const {

createLead,

getLeads

}

=

require(

"../controllers/leadController"

);



// CREATE LEAD

router.post(

"/create",

createLead

);



// GET LEADS

router.get(

"/",

getLeads

);



module.exports =
router;