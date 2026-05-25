const Lead =
  require("../models/Lead");

// CREATE LEAD

exports.createLead = async (req, res) => {
  try {
    const lead = await Lead.create(req.body);
    res.status(201).json({
      success: true,
      lead
    });
  }
  catch (error) {
    res.status(500).json({
      message:
        error.message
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