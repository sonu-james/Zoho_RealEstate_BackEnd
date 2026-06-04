const express = require("express");

const router = express.Router();

router.get("/callback", (req, res) => {

  const code = req.query.code;

  res.json({
    success: true,
    code,
  });

});

module.exports = router;