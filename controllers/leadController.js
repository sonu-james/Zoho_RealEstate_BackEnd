const Lead =require("../models/Lead");
const {createZohoLead,} = require("../services/zohoServices");

// CREATE LEAD

// exports.createLead = async (req, res) => {
//   try {
//     const lead = await Lead.create(req.body);
//     res.status(201).json({
//       success: true,
//       lead
//     });
//   }
//   catch (error) {
//     res.status(500).json({
//       message:
//         error.message
//     });
//   }
// };

//Create Zoho Lead
exports.createLead = async (req, res) => {

  try {

    // Save to MongoDB
    const lead = await Lead.create(req.body);

    // Create Lead in Zoho CRM
    await createZohoLead({
      name: req.body.name,
      email: req.body.email,
      phone: req.body.phone,
      message: req.body.message,
    });

    res.status(201).json({
      success: true,
      lead,
    });

  }

  catch (error) {

    console.error(error);

    res.status(500).json({
      message: error.message,
    });

  }

};


// GET ALL LEADS
exports.getLeads = async (req, res) => {
  try {
    const leads = await Lead.find().sort({
      createdAt: -1
    });

    res.json(
      leads
    );

  }

  catch (error) {

    res.status(500).json({
      message:
        error.message

    });

  }

};